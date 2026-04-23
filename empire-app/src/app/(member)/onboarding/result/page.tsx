"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  PROFILE_DATA,
  type ProfileType,
  type AxisScores,
} from "@/lib/onboarding/questions";

type OnboardingResult = {
  profile: ProfileType;
  profileMix: Record<ProfileType, number>;
  scores: AxisScores;
  normalized: AxisScores;
  hellWeekVariant: "flou" | "avec_projet";
};

const HELL_WEEK_DAYS = [
  { day: "J1", title: "Module Mindset + premier exercice WHY", meta: "2h · Vidéo + journal écrit" },
  { day: "J2", title: "Technique des 5 pourquoi", meta: "1h30 · Exercice guidé" },
  { day: "J3", title: "Étude de marché — posture médecin", meta: "2h · Théorie + script" },
  { day: "J4–5", title: "10 appels d'étude (objectif réaliste)", meta: "3h sur 2 jours · Terrain" },
  { day: "J6", title: "Mise en place de la routine de travail", meta: "1h · Setup app routines" },
  { day: "J7", title: "Appel de validation avec Mathéo", meta: "30 min · Visio · Sortie de l'Enfer" },
];

export default function OnboardingResultPage() {
  const [result, setResult] = useState<OnboardingResult | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("empire_onboarding_result");
    if (stored) {
      setResult(JSON.parse(stored));
    }
  }, []);

  if (!result) {
    return (
      <div className="min-h-screen grid place-items-center">
        <div className="text-center fade-up">
          <p className="text-[var(--color-bone-mute)] mb-4">Chargement du profil...</p>
          <Link href="/onboarding" className="text-[var(--color-gold)] text-sm underline">
            Refaire le questionnaire
          </Link>
        </div>
      </div>
    );
  }

  const data = PROFILE_DATA[result.profile];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-[var(--color-hairline)] py-4 px-4 md:px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="font-display text-lg tracking-[0.18em] uppercase text-[var(--color-bone)]">
            L&apos;Empire
          </div>
          <span className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)]">
            Questionnaire validé
          </span>
        </div>
      </header>

      <main className="grid lg:grid-cols-2">
        {/* LEFT — Profile reveal */}
        <section className="p-6 md:p-12 lg:p-16 flex flex-col justify-center border-r border-[var(--color-hairline)]">
          <div className="font-mono text-[0.6875rem] tracking-[0.22em] uppercase text-[var(--color-gold)] flex items-center gap-3 mb-5 fade-up">
            <span className="w-7 h-px bg-[var(--color-gold)]" />
            Profil identifié
          </div>

          <div className="font-display italic text-xl text-[var(--color-bone-dim)] mb-3 fade-up delay-1">
            Tu es un
          </div>
          <h1 className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] tracking-[-0.03em] text-[var(--color-bone)] mb-6 fade-up delay-2">
            <span className="italic text-[var(--color-gold)]">{data.title}</span>
            <br />
            {data.subtitle}
          </h1>

          <p className="text-[1.0625rem] text-[var(--color-bone-dim)] leading-[1.7] max-w-xl mb-8 fade-up delay-3">
            {data.description}
          </p>

          {/* Profile mix — les 4 profils avec %s */}
          <div className="mb-8 fade-up delay-3">
            <div className="font-mono text-[0.625rem] tracking-[0.15em] uppercase text-[var(--color-bone-mute)] mb-3">
              Ton mix profil
            </div>
            <div className="flex flex-col gap-2">
              {(Object.entries(result.profileMix) as [ProfileType, number][])
                .sort((a, b) => b[1] - a[1])
                .map(([profile, pct]) => {
                  const isDom = profile === result.profile;
                  return (
                    <div key={profile} className="flex items-center gap-4 text-sm">
                      <span
                        className={`w-24 font-mono text-xs uppercase tracking-[0.1em] ${
                          isDom ? "text-[var(--color-gold)]" : "text-[var(--color-bone-mute)]"
                        }`}
                      >
                        {PROFILE_DATA[profile].title}
                      </span>
                      <div className="flex-1 h-1.5 bg-[var(--color-hairline)] relative overflow-hidden">
                        <div
                          className={`absolute inset-y-0 left-0 transition-all duration-1000 ${
                            isDom ? "bg-[var(--color-gold)]" : "bg-[var(--color-bone-faint)]"
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span
                        className={`w-10 text-right font-display text-base ${
                          isDom ? "text-[var(--color-gold)]" : "text-[var(--color-bone-mute)]"
                        }`}
                      >
                        {pct}%
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Scores axes */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-5 border-y border-[var(--color-hairline)] mb-8 fade-up delay-4">
            {(["clarity", "competence", "action", "method"] as const).map((axis) => {
              const labels = {
                clarity: "Clarté",
                competence: "Compétence",
                action: "Action",
                method: "Méthode",
              };
              const pct = result.normalized[axis];
              return (
                <div key={axis}>
                  <div className="font-display text-2xl text-[var(--color-gold)]">{pct}%</div>
                  <div className="font-mono text-[0.6rem] tracking-[0.12em] uppercase text-[var(--color-bone-mute)] mt-1">
                    {labels[axis]}
                  </div>
                  <div className="h-px bg-[var(--color-hairline)] mt-2 relative overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 bg-[var(--color-gold)]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="fade-up delay-5">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-3 bg-[var(--color-gold)] text-[var(--color-ink)] font-semibold tracking-[0.12em] uppercase text-[0.8125rem] py-4 px-6 hover:bg-[var(--color-gold-bright)] transition-all duration-300 group"
            >
              Entrer dans l&apos;hôtel
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </section>

        {/* RIGHT — Personalized path + Mathéo */}
        <section className="p-6 md:p-12 lg:p-16 bg-[var(--color-ink-2)] flex flex-col justify-center relative">
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 70% 30%, rgba(200, 164, 76, 0.08), transparent 60%)",
            }}
          />
          <div className="relative z-10">
            <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-bone-mute)] mb-4 fade-up delay-2">
              Ton parcours personnalisé
            </div>
            <h2 className="font-display text-2xl text-[var(--color-bone)] mb-3 fade-up delay-3">
              Voici les 7 prochains jours.
            </h2>
            <p className="text-[0.9375rem] text-[var(--color-bone-mute)] mb-8 max-w-md fade-up delay-3">
              Pas question de rejoindre les autres membres tout de suite. D&apos;abord, tu
              survives à la Semaine de l&apos;Enfer.
            </p>

            <div className="flex flex-col gap-2">
              {HELL_WEEK_DAYS.map((item, i) => (
                <div
                  key={item.day}
                  className={`flex items-start gap-4 p-4 border transition-all fade-up
                    ${i === 0
                      ? "border-[var(--color-gold)] bg-[rgba(200,164,76,0.04)] relative"
                      : "border-[var(--color-hairline)] bg-[var(--color-surface)]"
                    }`}
                  style={{ animationDelay: `${0.4 + i * 0.08}s` }}
                >
                  {i === 0 && (
                    <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--color-gold)]" />
                  )}
                  <span
                    className={`font-display text-xl w-10 flex-shrink-0 ${
                      i === 0 ? "text-[var(--color-gold)]" : "text-[var(--color-bone-mute)]"
                    }`}
                  >
                    {item.day}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-[0.9375rem] text-[var(--color-bone)] mb-1">
                      {item.title}
                    </div>
                    <div className="font-mono text-[0.6875rem] text-[var(--color-bone-mute)] tracking-[0.05em]">
                      {item.meta}
                    </div>
                  </div>
                  <span
                    className={`font-mono text-[0.625rem] tracking-[0.12em] uppercase py-1 px-2 border whitespace-nowrap ${
                      i === 0
                        ? "border-[var(--color-gold)] text-[var(--color-gold)]"
                        : "border-[var(--color-hairline)] text-[var(--color-bone-faint)]"
                    }`}
                  >
                    {i === 0 ? "Aujourd'hui" : "Verrouillé"}
                  </span>
                </div>
              ))}
            </div>

            {/* Mathéo note */}
            <div className="flex gap-4 items-start mt-8 pt-6 border-t border-[var(--color-hairline)] fade-up delay-6">
              <div className="w-12 h-12 rounded-full grid place-items-center font-display text-lg text-[var(--color-gold)] border border-[var(--color-gold)] bg-[var(--color-surface-3)] flex-shrink-0">
                M
              </div>
              <div>
                <div className="font-mono text-[0.6875rem] tracking-[0.12em] uppercase text-[var(--color-gold)] mb-2">
                  Mathéo · Fondateur
                </div>
                <p className="font-display italic text-[var(--color-bone-dim)] leading-relaxed">
                  « {data.matheoQuote} »
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
