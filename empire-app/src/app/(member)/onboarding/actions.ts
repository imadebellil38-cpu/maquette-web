"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  calculateProfile,
  ONBOARDING_THEMES,
} from "@/lib/onboarding/questions";

export async function saveOnboarding(
  answers: Record<string, unknown>
): Promise<{ ok: boolean; error?: string }> {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return { ok: false, error: "Non connecté." };
  }

  const result = calculateProfile(answers);

  const { error: profileError } = await supabase
    .from("profiles")
    .update({
      profile_type: result.profile,
      score_clarity: result.normalized.clarity,
      score_competence: result.normalized.competence,
      score_action: result.normalized.action,
      score_method: result.normalized.method,
      hell_week_variant: result.hellWeekVariant,
      onboarding_completed: true,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (profileError) {
    return { ok: false, error: profileError.message };
  }

  const responseRows: Array<Record<string, unknown>> = [];
  for (const theme of ONBOARDING_THEMES) {
    for (const page of theme.pages) {
      for (const field of page.fields) {
        const answer = answers[field.key];
        if (answer === undefined || answer === null || answer === "") continue;

        let answerText = "";
        let answerKey = "";
        let points: Record<string, number> = {};

        if (field.type === "radio" && typeof answer === "string") {
          const opt = field.options.find((o) => o.key === answer);
          answerKey = answer;
          answerText = opt?.text ?? "";
          if (opt?.scores) {
            points = {
              points_clarity: opt.scores.clarity ?? 0,
              points_competence: opt.scores.competence ?? 0,
              points_action: opt.scores.action ?? 0,
              points_method: opt.scores.method ?? 0,
            };
          }
        } else if (field.type === "checkbox" && Array.isArray(answer)) {
          answerKey = answer.join(",");
          answerText = answer.join(", ");
        } else if (typeof answer === "string") {
          answerText = answer;
        } else if (typeof answer === "number") {
          answerText = String(answer);
          answerKey = String(answer);
        }

        responseRows.push({
          user_id: user.id,
          question_key: field.key,
          question_text: field.label,
          answer_key: answerKey || answerText.slice(0, 100),
          answer_text: answerText,
          ...points,
        });
      }
    }
  }

  if (responseRows.length > 0) {
    await supabase
      .from("onboarding_responses")
      .upsert(responseRows, { onConflict: "user_id,question_key" });
  }

  revalidatePath("/", "layout");
  return { ok: true };
}
