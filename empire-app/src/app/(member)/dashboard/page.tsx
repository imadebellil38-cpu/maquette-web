import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/(auth)/actions";
import { STAGES, type StageStatus } from "@/lib/stages";
import { HotelFloor } from "@/components/HotelFloor";
import { TodayTasks } from "@/components/TodayTasks";

export const metadata = {
  title: "L'Hôtel — L'Empire",
};

type StageProgressRow = {
  stage_number: number;
  status: StageStatus;
  progress_percent: number | null;
};

const DEFAULT_PROGRESS: Record<number, { status: StageStatus; progress: number }> = {
  0: { status: "active", progress: 14 },
  1: { status: "locked", progress: 0 },
  2: { status: "locked", progress: 0 },
  3: { status: "locked", progress: 0 },
  4: { status: "locked", progress: 0 },
  5: { status: "locked", progress: 0 },
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const firstName = (user?.user_metadata?.first_name as string) ?? "membre";

  // Load stage progress from DB, fallback to defaults
  const stageProgress: Record<number, { status: StageStatus; progress: number }> = {
    ...DEFAULT_PROGRESS,
  };
  let currentStage = 0;
  let profileType = "flou";
  let onboardingCompleted = false;

  if (user) {
    try {
      const { data: profile } = await supabase
        .from("profiles")
        .select("current_stage, profile_type, onboarding_completed")
        .eq("id", user.id)
        .single();

      if (profile) {
        currentStage = profile.current_stage ?? 0;
        profileType = profile.profile_type ?? "flou";
        onboardingCompleted = profile.onboarding_completed === true;
      }

      const { data: rows } = await supabase
        .from("stage_progress")
        .select("stage_number, status, progress_percent")
        .eq("user_id", user.id);

      if (rows && rows.length > 0) {
        for (const row of rows as StageProgressRow[]) {
          stageProgress[row.stage_number] = {
            status: row.status,
            progress: row.progress_percent ?? 0,
          };
        }
      }
    } catch {
      // schema not loaded — use defaults
    }
  }

  const currentProgress = stageProgress[currentStage]?.progress ?? 14;
  const stageName =
    currentStage === 0
      ? "Semaine de l'Enfer"
      : `Étage ${STAGES.find((s) => s.number === currentStage)?.numeral ?? "?"}`;

  return (
    <main className="flex-1">
      {/* Onboarding banner — visible if questionnaire not completed */}
      {!onboardingCompleted && (
        <Link
          href="/onboarding"
          className="block group fade-in"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <div className="border-b border-[var(--color-gold)] bg-[linear-gradient(90deg,rgba(200,164,76,0.15),rgba(200,164,76,0.04))] hover:bg-[linear-gradient(90deg,rgba(200,164,76,0.22),rgba(200,164,76,0.06))] transition-all">
            <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-4 md:py-5 flex items-center gap-4">
              <div className="hidden sm:flex w-10 h-10 rounded-full border border-[var(--color-gold)] bg-[var(--color-surface-3)] grid place-items-center font-display text-lg text-[var(--color-gold)] flex-shrink-0">
                01
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-mono text-[0.625rem] tracking-[0.18em] uppercase text-[var(--color-gold)] mb-1">
                  Première mission
                </div>
                <div className="font-display text-base md:text-lg text-[var(--color-bone)] leading-tight">
                  Ton questionnaire d&apos;entrée n&apos;est pas encore rempli.
                </div>
                <div className="text-xs text-[var(--color-bone-mute)] mt-0.5 hidden md:block">
                  Mathéo en a besoin pour calibrer ta semaine. 12 minutes, 15 thèmes, tout est dedans.
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-[var(--color-gold)] text-[var(--color-ink)] font-semibold tracking-[0.12em] uppercase text-xs py-2.5 px-4 md:px-5 group-hover:bg-[var(--color-gold-bright)] transition-all flex-shrink-0">
                <span className="hidden sm:inline">Remplir maintenant</span>
                <span className="sm:hidden">Remplir</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* Mobile member strip */}
      <div className="md:hidden flex items-center gap-3 px-4 py-3 border-b border-[var(--color-hairline)] bg-[var(--color-ink-2)]">
        <div className="w-8 h-8 rounded-full grid place-items-center font-display text-sm text-[var(--color-gold)] border border-[var(--color-gold)] bg-[var(--color-surface-3)]">
          {firstName.charAt(0).toUpperCase()}
        </div>
        <div className="font-display text-base text-[var(--color-bone)]">{firstName}</div>
        <div className="font-mono text-[0.625rem] tracking-[0.1em] uppercase text-[var(--color-bone-mute)]">
          {stageName} · J1
        </div>
        <div className="ml-auto font-display text-xl text-[var(--color-gold)]">
          {currentProgress}%
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_320px]">
        {/* CENTER — THE HOTEL */}
        <section className="px-4 md:px-8 py-8 md:py-12">
          <div className="max-w-2xl mx-auto">
            <div className="font-mono text-[0.6875rem] tracking-[0.22em] uppercase text-[var(--color-gold)] flex items-center justify-center gap-3 mb-3 fade-up">
              <span className="w-12 md:w-20 h-px bg-[var(--color-gold)]" />
              L&apos;HÔTEL — VUE EN COUPE
              <span className="w-12 md:w-20 h-px bg-[var(--color-gold)]" />
            </div>
            <h1 className="font-display text-3xl md:text-5xl text-center text-[var(--color-bone)] mb-2 fade-up delay-1">
              Bienvenue, {firstName}.
            </h1>
            <p className="text-center font-display italic text-[var(--color-bone-mute)] mb-8 md:mb-12 fade-up delay-1">
              — cinq étages, une semaine de l&apos;enfer. Aucun ascenseur.
            </p>

            {/* Crown decoration */}
            <div className="flex justify-center mb-3 fade-in delay-2">
              <svg width="140" height="28" viewBox="0 0 180 32" fill="none" aria-hidden>
                <path d="M10 28 L40 8 L70 28 L90 4 L110 28 L140 8 L170 28" stroke="var(--color-gold)" strokeWidth="0.8" opacity="0.6" />
                <line x1="0" y1="30" x2="180" y2="30" stroke="var(--color-gold)" strokeWidth="0.5" />
              </svg>
            </div>

            {/* Hotel floors — from top (V) to bottom (0) */}
            <div className="fade-up delay-2">
              {[...STAGES].reverse().map((stage) => {
                const data = stageProgress[stage.number];
                return (
                  <HotelFloor
                    key={stage.number}
                    stage={stage}
                    status={data.status}
                    progress={data.progress}
                  />
                );
              })}
            </div>

            {/* Ground line */}
            <div className="flex items-center gap-3 mt-4 fade-in delay-3">
              <span className="font-mono text-[0.6875rem] tracking-[0.18em] uppercase text-[var(--color-bone-mute)]">
                Entrée
              </span>
              <span className="flex-1 h-px bg-[var(--color-hairline-strong)]" />
              <span className="font-mono text-[0.6875rem] tracking-[0.18em] uppercase text-[var(--color-bone-mute)]">
                Mathéo
              </span>
            </div>
          </div>
        </section>

        {/* RIGHT PANEL — Today */}
        <aside className="border-l border-[var(--color-hairline)] px-5 py-8 hidden lg:flex flex-col gap-6">
          <div className="fade-up delay-2">
            <div className="font-mono text-[0.625rem] tracking-[0.18em] uppercase text-[var(--color-gold)] mb-3">
              Aujourd&apos;hui — {new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}
            </div>
            <TodayTasks />
          </div>

          {/* Habit mini tracker */}
          <div className="border-t border-[var(--color-hairline)] pt-6 fade-up delay-3">
            <div className="font-mono text-[0.625rem] tracking-[0.18em] uppercase text-[var(--color-gold)] mb-3">
              Routine — Présence
            </div>
            <div className="grid grid-cols-7 gap-2">
              {["L", "M", "M", "J", "V", "S", "D"].map((day, i) => (
                <div
                  key={`${day}-${i}`}
                  className={`aspect-square grid place-items-center font-mono text-[0.625rem] border
                    ${i < 3
                      ? "bg-[var(--color-gold)] border-[var(--color-gold)] text-[var(--color-ink)]"
                      : i === 3
                        ? "border-[var(--color-gold)] text-[var(--color-gold)]"
                        : "border-[var(--color-hairline)] text-[var(--color-bone-mute)] opacity-40"
                    }
                  `}
                >
                  {day}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-3">
              <div>
                <div className="font-display text-xl text-[var(--color-gold)]">3</div>
                <div className="font-mono text-[0.5625rem] tracking-[0.1em] uppercase text-[var(--color-bone-mute)]">Jours</div>
              </div>
              <div className="text-right">
                <div className="font-display text-xl text-[var(--color-gold)]">RECRUE</div>
                <div className="font-mono text-[0.5625rem] tracking-[0.1em] uppercase text-[var(--color-bone-mute)]">Rang</div>
              </div>
            </div>
          </div>

          {/* Profile badge */}
          {profileType !== "flou" && (
            <div className="border-t border-[var(--color-hairline)] pt-6 fade-up delay-4">
              <div className="font-mono text-[0.625rem] tracking-[0.18em] uppercase text-[var(--color-bone-mute)] mb-2">
                Ton profil
              </div>
              <div className="font-display text-2xl italic text-[var(--color-gold)]">
                {profileType.charAt(0).toUpperCase() + profileType.slice(1)}
              </div>
            </div>
          )}

          {/* Mathéo message */}
          <div className="bg-[var(--color-surface)] border border-[rgba(200,164,76,0.18)] p-4 fade-up delay-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full grid place-items-center font-display text-sm text-[var(--color-gold)] border border-[var(--color-gold)] bg-[var(--color-surface-3)]">
                M
              </div>
              <div className="font-mono text-[0.6875rem] tracking-[0.12em] uppercase text-[var(--color-gold)]">
                Mathéo · Aujourd&apos;hui
              </div>
            </div>
            <p className="font-display italic text-sm text-[var(--color-bone-dim)] leading-relaxed">
              Première journée. Personne ne te demande d&apos;être brillant. On te demande juste d&apos;être là. Et de cocher les 3 trucs.
            </p>
          </div>

          {/* Sign out */}
          <form action={signOut} className="mt-auto pt-6 border-t border-[var(--color-hairline)]">
            <button
              type="submit"
              className="text-xs font-mono uppercase tracking-[0.15em] text-[var(--color-bone-mute)] hover:text-[var(--color-gold)] transition-colors"
            >
              Se déconnecter
            </button>
          </form>
        </aside>
      </div>
    </main>
  );
}
