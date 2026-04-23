"use client";

import { useState, useTransition, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  ONBOARDING_THEMES,
  calculateProfile,
  type Field,
  type Theme,
  type TextField,
} from "@/lib/onboarding/questions";
import { saveOnboarding } from "./actions";

const FIELDS_PER_PAGE = 3;

type Screen =
  | { kind: "welcome" }
  | { kind: "theme-intro"; themeIdx: number }
  | { kind: "page"; themeIdx: number; pageIdx: number }
  | { kind: "theme-transition"; themeIdx: number };

// Compute chunks of 3 fields for each theme (flatten all pages, then chunk)
function getThemePageChunks(theme: Theme): Field[][] {
  const allFields = theme.pages.flatMap((p) => p.fields);
  const chunks: Field[][] = [];
  for (let i = 0; i < allFields.length; i += FIELDS_PER_PAGE) {
    chunks.push(allFields.slice(i, i + FIELDS_PER_PAGE));
  }
  return chunks;
}

export function OnboardingForm() {
  const router = useRouter();
  const [screen, setScreen] = useState<Screen>({ kind: "welcome" });
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [isPending, startTransition] = useTransition();

  const totalThemes = ONBOARDING_THEMES.length;

  // Memoize chunks per theme
  const themeChunks = useMemo(
    () => ONBOARDING_THEMES.map((t) => getThemePageChunks(t)),
    []
  );

  function goNext() {
    if (screen.kind === "welcome") {
      goToTheme(0);
      return;
    }

    if (screen.kind === "theme-intro") {
      setScreen({ kind: "page", themeIdx: screen.themeIdx, pageIdx: 0 });
      return;
    }

    if (screen.kind === "page") {
      const pages = themeChunks[screen.themeIdx];
      const nextPageIdx = screen.pageIdx + 1;
      if (nextPageIdx < pages.length) {
        setScreen({ kind: "page", themeIdx: screen.themeIdx, pageIdx: nextPageIdx });
      } else {
        const theme = ONBOARDING_THEMES[screen.themeIdx];
        if (theme.transition) {
          setScreen({ kind: "theme-transition", themeIdx: screen.themeIdx });
        } else {
          advanceAfterTheme(screen.themeIdx);
        }
      }
      return;
    }

    if (screen.kind === "theme-transition") {
      advanceAfterTheme(screen.themeIdx);
      return;
    }
  }

  function advanceAfterTheme(currentIdx: number) {
    const nextThemeIdx = currentIdx + 1;
    if (nextThemeIdx < totalThemes) {
      goToTheme(nextThemeIdx);
    } else {
      submit();
    }
  }

  function goToTheme(idx: number) {
    const theme = ONBOARDING_THEMES[idx];
    if (theme.intro) {
      setScreen({ kind: "theme-intro", themeIdx: idx });
    } else {
      setScreen({ kind: "page", themeIdx: idx, pageIdx: 0 });
    }
  }

  function goBack() {
    if (screen.kind === "welcome") return;

    if (screen.kind === "theme-intro") {
      if (screen.themeIdx === 0) {
        setScreen({ kind: "welcome" });
      } else {
        const prevChunks = themeChunks[screen.themeIdx - 1];
        setScreen({
          kind: "page",
          themeIdx: screen.themeIdx - 1,
          pageIdx: prevChunks.length - 1,
        });
      }
      return;
    }

    if (screen.kind === "page") {
      if (screen.pageIdx > 0) {
        setScreen({ kind: "page", themeIdx: screen.themeIdx, pageIdx: screen.pageIdx - 1 });
      } else {
        const theme = ONBOARDING_THEMES[screen.themeIdx];
        if (theme.intro) {
          setScreen({ kind: "theme-intro", themeIdx: screen.themeIdx });
        } else if (screen.themeIdx > 0) {
          const prevChunks = themeChunks[screen.themeIdx - 1];
          setScreen({
            kind: "page",
            themeIdx: screen.themeIdx - 1,
            pageIdx: prevChunks.length - 1,
          });
        } else {
          setScreen({ kind: "welcome" });
        }
      }
      return;
    }

    if (screen.kind === "theme-transition") {
      const pages = themeChunks[screen.themeIdx];
      setScreen({ kind: "page", themeIdx: screen.themeIdx, pageIdx: pages.length - 1 });
      return;
    }
  }

  function setAnswer(key: string, value: unknown) {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  }

  function submit() {
    const result = calculateProfile(answers);
    sessionStorage.setItem("empire_onboarding_result", JSON.stringify(result));
    sessionStorage.setItem("empire_onboarding_answers", JSON.stringify(answers));
    startTransition(async () => {
      try {
        await saveOnboarding(answers);
      } catch (e) {
        console.warn("Save error:", e);
      }
      router.push("/onboarding/result");
    });
  }

  // ------- Progression ----------
  const themeIdx =
    screen.kind === "welcome" ? -1 : (screen as { themeIdx: number }).themeIdx;
  const pageIdx = screen.kind === "page" ? screen.pageIdx : -1;
  const theme = themeIdx >= 0 ? ONBOARDING_THEMES[themeIdx] : null;
  const chunks = themeIdx >= 0 ? themeChunks[themeIdx] : [];

  const themeProgress = theme
    ? screen.kind === "page"
      ? (pageIdx + 1) / chunks.length
      : screen.kind === "theme-transition"
        ? 1
        : 0
    : 0;
  const totalProgress =
    screen.kind === "welcome" ? 0 : (themeIdx + themeProgress) / totalThemes;

  // ------- Advance state ----------
  let canAdvance = true;
  let advanceLabel = "Continuer";

  if (screen.kind === "page" && theme) {
    const pageFields = chunks[pageIdx];
    canAdvance = pageFields.every((f) => isFieldAnswered(f, answers[f.key]));
    const isLastPageOfLastTheme =
      themeIdx === totalThemes - 1 &&
      pageIdx === chunks.length - 1 &&
      !theme.transition;
    if (isLastPageOfLastTheme) advanceLabel = "Voir mon profil";
  } else if (screen.kind === "theme-transition") {
    advanceLabel = themeIdx === totalThemes - 1 ? "Voir mon profil" : "Continuer";
  } else if (screen.kind === "welcome") {
    advanceLabel = "Commencer";
  }

  // ------- Render ----------
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-ink)]">
      {screen.kind !== "welcome" && theme && (
        <header className="border-b border-[var(--color-hairline)] py-4 px-4 md:px-8 sticky top-0 z-50 bg-[rgba(8,7,10,0.92)] backdrop-blur-xl">
          <div className="max-w-3xl mx-auto flex flex-col gap-2">
            <div className="flex items-center gap-4">
              <button
                onClick={goBack}
                className="font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-[var(--color-bone-mute)] hover:text-[var(--color-bone)] transition-colors"
              >
                ← Retour
              </button>
              <div className="flex-1 flex items-center gap-3">
                <span className="font-mono text-[0.625rem] tracking-[0.15em] text-[var(--color-bone-mute)] whitespace-nowrap">
                  Thème {String(themeIdx + 1).padStart(2, "0")} / {String(totalThemes).padStart(2, "0")}
                </span>
                <div className="flex-1 h-px bg-[var(--color-hairline-strong)] relative overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-[var(--color-gold)] transition-all duration-700 ease-out"
                    style={{ width: `${totalProgress * 100}%` }}
                  />
                </div>
                <span className="font-mono text-[0.625rem] tracking-[0.15em] text-[var(--color-gold)] whitespace-nowrap">
                  {Math.round(totalProgress * 100)}%
                </span>
              </div>
            </div>
            {screen.kind === "page" && theme && (
              <div className="flex items-center gap-3 pl-20">
                <span className="font-mono text-[0.5625rem] tracking-[0.12em] uppercase text-[var(--color-bone-faint)]">
                  {theme.title}
                </span>
                <span className="font-mono text-[0.5625rem] tracking-[0.12em] uppercase text-[var(--color-bone-faint)]">
                  · page {pageIdx + 1}/{chunks.length}
                </span>
              </div>
            )}
          </div>
        </header>
      )}

      <main className="flex-1 flex items-start md:items-center px-4 py-8 md:py-12">
        <div className="max-w-2xl mx-auto w-full">
          {screen.kind === "welcome" && <WelcomeScreen />}
          {screen.kind === "theme-intro" && theme && (
            <ThemeIntroScreen theme={theme} themeIdx={themeIdx} total={totalThemes} />
          )}
          {screen.kind === "page" && theme && (
            <PageScreen
              key={`${themeIdx}-${pageIdx}`}
              fields={chunks[pageIdx]}
              answers={answers}
              onChange={setAnswer}
            />
          )}
          {screen.kind === "theme-transition" && theme && (
            <TransitionScreen theme={theme} themeIdx={themeIdx} total={totalThemes} />
          )}
        </div>
      </main>

      <footer className="border-t border-[var(--color-hairline)] py-4 px-4 md:px-8 sticky bottom-0 bg-[rgba(8,7,10,0.92)] backdrop-blur-xl">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <span className="font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-[var(--color-bone-mute)] hidden sm:inline">
            {screen.kind === "welcome" ? "Prends ton temps" : "3 questions par page"}
          </span>
          <button
            onClick={goNext}
            disabled={!canAdvance || isPending}
            className="inline-flex items-center gap-3 bg-[var(--color-gold)] text-[var(--color-ink)] font-semibold tracking-[0.12em] uppercase text-[0.8125rem] py-3 px-5 md:px-6 hover:bg-[var(--color-gold-bright)] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 group ml-auto"
          >
            {isPending ? "Calcul..." : advanceLabel}
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>
      </footer>
    </div>
  );
}

// ============================================================
// SCREENS
// ============================================================

function WelcomeScreen() {
  return (
    <div className="text-center fade-up">
      <div className="font-mono text-[0.6875rem] tracking-[0.22em] uppercase text-[var(--color-gold)] flex items-center justify-center gap-3 mb-5">
        <span className="w-10 h-px bg-[var(--color-gold)]" />
        Questionnaire d&apos;entrée
        <span className="w-10 h-px bg-[var(--color-gold)]" />
      </div>
      <h1 className="font-display text-4xl md:text-[4rem] leading-[0.95] tracking-[-0.025em] text-[var(--color-bone)] mb-6">
        Première<br />
        <span className="italic text-[var(--color-gold)]">pierre.</span>
      </h1>
      <p className="text-[1.0625rem] text-[var(--color-bone-dim)] leading-relaxed max-w-lg mx-auto mb-4">
        Ce que tu écris ici, <strong className="text-[var(--color-bone)]">Mathéo le relit personnellement</strong>.
      </p>
      <p className="text-[var(--color-bone-mute)] text-sm mb-10">
        15 thèmes · 3 questions par page · Tu peux faire pause à tout moment.
      </p>
      <div className="inline-block border-t border-[var(--color-hairline)] pt-6">
        <p className="font-display italic text-lg text-[var(--color-bone-dim)] max-w-md mx-auto">
          « Il n&apos;y a pas de bonnes ou mauvaises réponses. Il y a les tiennes,
          vraies, ou celles que tu crois qu&apos;on attend. Je veux les vraies. »
        </p>
        <div className="font-mono text-[0.625rem] tracking-[0.15em] uppercase text-[var(--color-gold)] mt-3">
          — Mathéo
        </div>
      </div>
    </div>
  );
}

function ThemeIntroScreen({
  theme,
  themeIdx,
  total,
}: {
  theme: Theme;
  themeIdx: number;
  total: number;
}) {
  return (
    <div className="text-center fade-up py-8">
      <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)] mb-5">
        Thème {String(themeIdx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
      <h1 className="font-display text-4xl md:text-[3.5rem] leading-[0.95] tracking-[-0.02em] text-[var(--color-bone)] mb-6">
        {theme.title}.
      </h1>
      {theme.intro && (
        <p className="font-display italic text-lg md:text-xl text-[var(--color-bone-dim)] max-w-xl mx-auto leading-relaxed">
          {theme.intro}
        </p>
      )}
    </div>
  );
}

function TransitionScreen({
  theme,
  themeIdx,
  total,
}: {
  theme: Theme;
  themeIdx: number;
  total: number;
}) {
  const isLast = themeIdx === total - 1;
  return (
    <div className="text-center fade-up py-8">
      <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)] mb-5 flex items-center justify-center gap-3">
        <span className="w-5 h-px bg-[var(--color-gold)]" />
        {isLast ? "Dernière étape" : `${themeIdx + 1} / ${total} validé`}
        <span className="w-5 h-px bg-[var(--color-gold)]" />
      </div>
      <p className="font-display italic text-2xl md:text-3xl text-[var(--color-bone-dim)] max-w-xl mx-auto leading-relaxed mb-6">
        « {theme.transition} »
      </p>
      <div className="font-mono text-[0.625rem] tracking-[0.15em] uppercase text-[var(--color-gold)]">
        — Mathéo
      </div>
    </div>
  );
}

// ============================================================
// PAGE SCREEN — renders 1 to 3 fields together
// ============================================================

function PageScreen({
  fields,
  answers,
  onChange,
}: {
  fields: Field[];
  answers: Record<string, unknown>;
  onChange: (key: string, v: unknown) => void;
}) {
  return (
    <div className="fade-up flex flex-col gap-8 md:gap-10 py-4">
      {fields.map((field, i) => (
        <FieldBlock
          key={field.key}
          field={field}
          value={answers[field.key]}
          onChange={(v) => onChange(field.key, v)}
          autoFocus={i === 0}
          index={i}
        />
      ))}
    </div>
  );
}

function FieldBlock({
  field,
  value,
  onChange,
  autoFocus,
  index,
}: {
  field: Field;
  value: unknown;
  onChange: (v: unknown) => void;
  autoFocus?: boolean;
  index: number;
}) {
  return (
    <div>
      <div className="font-mono text-[0.625rem] tracking-[0.2em] uppercase text-[var(--color-gold)] flex items-center gap-2 mb-3">
        <span className="w-4 h-px bg-[var(--color-gold)]" />
        {String(index + 1).padStart(2, "0")}
        {field.required && <span className="text-[var(--color-bone-mute)]">· Obligatoire</span>}
        {!field.required && <span className="text-[var(--color-bone-mute)]">· Optionnel</span>}
      </div>

      <h2 className="font-display text-xl md:text-[1.75rem] leading-[1.15] tracking-[-0.01em] text-[var(--color-bone)] mb-2">
        {field.label}
      </h2>

      {field.helper && (
        <p className="text-sm text-[var(--color-bone-mute)] mb-4 max-w-xl leading-relaxed">
          {field.helper}
        </p>
      )}

      <div className="mt-4">
        {field.type === "text" && (
          <TextInput
            value={typeof value === "string" ? value : ""}
            onChange={(v) => onChange(v)}
            placeholder={(field as TextField).placeholder}
            autoFocus={autoFocus}
          />
        )}
        {field.type === "textarea" && (
          <TextareaInput
            value={typeof value === "string" ? value : ""}
            onChange={(v) => onChange(v)}
            placeholder={(field as TextField).placeholder}
            minLength={(field as TextField).minLength}
            autoFocus={autoFocus}
          />
        )}
        {field.type === "radio" && (
          <RadioInput
            options={field.options}
            value={typeof value === "string" ? value : ""}
            onChange={(v) => onChange(v)}
          />
        )}
        {field.type === "checkbox" && (
          <CheckboxInput
            options={field.options}
            value={Array.isArray(value) ? (value as string[]) : []}
            onChange={(v) => onChange(v)}
          />
        )}
        {field.type === "scale" && (
          <ScaleInput
            min={field.min}
            max={field.max}
            minLabel={field.minLabel}
            maxLabel={field.maxLabel}
            value={typeof value === "number" ? value : null}
            onChange={(v) => onChange(v)}
          />
        )}
      </div>
    </div>
  );
}

// ============================================================
// INPUTS
// ============================================================

function TextInput({
  value,
  onChange,
  placeholder,
  autoFocus,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (autoFocus) ref.current?.focus();
  }, [autoFocus]);
  return (
    <input
      ref={ref}
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-transparent border-b-2 border-[var(--color-hairline-strong)] focus:border-[var(--color-gold)] outline-none font-display text-lg md:text-xl py-3 text-[var(--color-bone)] placeholder:text-[var(--color-bone-faint)] transition-colors"
    />
  );
}

function TextareaInput({
  value,
  onChange,
  placeholder,
  minLength,
  autoFocus,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  minLength?: number;
  autoFocus?: boolean;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (autoFocus) ref.current?.focus();
  }, [autoFocus]);
  const chars = value.length;
  const min = minLength ?? 0;
  return (
    <div className="flex flex-col gap-2">
      <textarea
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className="w-full bg-[var(--color-surface)] border border-[var(--color-hairline)] focus:border-[var(--color-gold)] outline-none p-4 text-[var(--color-bone)] placeholder:text-[var(--color-bone-faint)] leading-relaxed resize-none transition-colors"
      />
      {min > 0 && (
        <div className="flex justify-between font-mono text-[0.625rem] text-[var(--color-bone-mute)]">
          <span>{chars < min ? `Minimum ${min} caractères` : "✓ Assez long"}</span>
          <span className={chars >= min ? "text-[var(--color-sage)]" : ""}>
            {chars} / {min}
          </span>
        </div>
      )}
    </div>
  );
}

function RadioInput({
  options,
  value,
  onChange,
}: {
  options: { key: string; text: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      {options.map((opt) => {
        const selected = value === opt.key;
        return (
          <button
            key={opt.key}
            onClick={() => onChange(opt.key)}
            className={`flex items-center gap-3 md:gap-4 p-3 md:p-4 text-left w-full transition-all duration-200
              ${selected
                ? "bg-[rgba(200,164,76,0.06)] border border-[var(--color-gold)]"
                : "bg-[var(--color-surface)] border border-[var(--color-hairline)] hover:border-[var(--color-hairline-strong)] hover:bg-[var(--color-surface-2)]"
              }
            `}
          >
            <span
              className={`w-5 h-5 rounded-full border-2 flex-shrink-0 grid place-items-center transition-all
                ${selected
                  ? "border-[var(--color-gold)]"
                  : "border-[var(--color-hairline-strong)]"
                }
              `}
            >
              {selected && <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-gold)]" />}
            </span>
            <span
              className={`flex-1 text-sm md:text-[0.9375rem] leading-snug ${
                selected ? "text-[var(--color-bone)]" : "text-[var(--color-bone-dim)]"
              }`}
            >
              {opt.text}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function CheckboxInput({
  options,
  value,
  onChange,
}: {
  options: { key: string; text: string }[];
  value: string[];
  onChange: (v: string[]) => void;
}) {
  function toggle(k: string) {
    if (value.includes(k)) onChange(value.filter((x) => x !== k));
    else onChange([...value, k]);
  }
  return (
    <div className="flex flex-col gap-2">
      {options.map((opt) => {
        const selected = value.includes(opt.key);
        return (
          <button
            key={opt.key}
            onClick={() => toggle(opt.key)}
            className={`flex items-center gap-3 md:gap-4 p-3 md:p-4 text-left w-full transition-all duration-200
              ${selected
                ? "bg-[rgba(200,164,76,0.06)] border border-[var(--color-gold)]"
                : "bg-[var(--color-surface)] border border-[var(--color-hairline)] hover:border-[var(--color-hairline-strong)] hover:bg-[var(--color-surface-2)]"
              }
            `}
          >
            <span
              className={`w-5 h-5 border-2 flex-shrink-0 grid place-items-center transition-all
                ${selected
                  ? "bg-[var(--color-gold)] border-[var(--color-gold)]"
                  : "border-[var(--color-hairline-strong)]"
                }
              `}
            >
              {selected && (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </span>
            <span
              className={`flex-1 text-sm md:text-[0.9375rem] leading-snug ${
                selected ? "text-[var(--color-bone)]" : "text-[var(--color-bone-dim)]"
              }`}
            >
              {opt.text}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ScaleInput({
  min,
  max,
  minLabel,
  maxLabel,
  value,
  onChange,
}: {
  min: number;
  max: number;
  minLabel?: string;
  maxLabel?: string;
  value: number | null;
  onChange: (v: number) => void;
}) {
  const values = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-11 gap-1 md:gap-1.5">
        {values.map((v) => (
          <button
            key={v}
            onClick={() => onChange(v)}
            className={`aspect-square grid place-items-center font-display text-sm md:text-base border-2 transition-all
              ${value === v
                ? "bg-[var(--color-gold)] border-[var(--color-gold)] text-[var(--color-ink)]"
                : "bg-[var(--color-surface)] border-[var(--color-hairline)] text-[var(--color-bone-dim)] hover:border-[var(--color-gold)] hover:text-[var(--color-bone)]"
              }
            `}
          >
            {v}
          </button>
        ))}
      </div>
      {(minLabel || maxLabel) && (
        <div className="flex justify-between font-mono text-[0.5625rem] tracking-[0.1em] uppercase text-[var(--color-bone-mute)]">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      )}
    </div>
  );
}

// ============================================================
// VALIDATION
// ============================================================

function isFieldAnswered(field: Field, value: unknown): boolean {
  if (!field.required) return true;

  if (field.type === "radio") return typeof value === "string" && value.length > 0;
  if (field.type === "checkbox") {
    if (!Array.isArray(value)) return false;
    const min = field.min ?? 1;
    return value.length >= min;
  }
  if (field.type === "scale") return typeof value === "number";
  if (field.type === "text" || field.type === "textarea") {
    if (typeof value !== "string" || value.length === 0) return false;
    const minLen = (field as TextField).minLength;
    if (minLen && value.length < minLen) return false;
    return true;
  }
  return false;
}
