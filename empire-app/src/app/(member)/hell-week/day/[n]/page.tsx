import Link from "next/link";
import { notFound } from "next/navigation";
import {
  HELL_WEEK_DAYS,
  getDayByNumber,
  getMissionIcon,
  getMissionLabel,
} from "@/lib/hell-week";
import { DayMissions } from "./DayMissions";
import { DailyJournal } from "./DailyJournal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ n: string }>;
}) {
  const { n } = await params;
  const day = getDayByNumber(parseInt(n, 10));
  return { title: day ? `${day.label} — ${day.title}` : "Jour" };
}

export default async function HellWeekDayPage({
  params,
}: {
  params: Promise<{ n: string }>;
}) {
  const { n } = await params;
  const num = parseInt(n, 10);
  const day = getDayByNumber(num);
  if (!day) notFound();

  const prevDay = num > 0 ? getDayByNumber(num - 1) : null;
  const nextDay = num < 7 ? getDayByNumber(num + 1) : null;

  return (
    <main className="flex-1">
      {/* HERO */}
      <section className="border-b border-[var(--color-hairline)] py-8 md:py-12 px-4 md:px-8 relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 80% 20%, rgba(200, 164, 76, 0.1), transparent 50%)",
          }}
        />
        <div className="max-w-4xl mx-auto relative z-10">
          <nav className="font-mono text-[0.6875rem] tracking-[0.15em] uppercase text-[var(--color-bone-mute)] mb-5 flex items-center gap-3 fade-in">
            <Link href="/dashboard" className="hover:text-[var(--color-gold)] transition-colors">
              L&apos;Hôtel
            </Link>
            <span className="text-[var(--color-bone-faint)]">/</span>
            <Link href="/hell-week" className="hover:text-[var(--color-gold)] transition-colors">
              Semaine de l&apos;Enfer
            </Link>
            <span className="text-[var(--color-bone-faint)]">/</span>
            <span className="text-[var(--color-gold)]">{day.label}</span>
          </nav>

          <div className="font-display text-6xl md:text-[5rem] leading-[0.8] text-[var(--color-gold)] mb-3 flex items-baseline gap-4 fade-up">
            <span>{day.label}</span>
            <span className="font-mono text-[0.6875rem] tracking-[0.18em] uppercase text-[var(--color-bone-mute)]">
              {day.weekday}
            </span>
          </div>
          <h1 className="font-display text-3xl md:text-5xl leading-[1] tracking-[-0.02em] text-[var(--color-bone)] mb-3 fade-up delay-1">
            {day.title}.
          </h1>
          <p className="font-display italic text-lg md:text-xl text-[var(--color-bone-dim)] max-w-2xl fade-up delay-2">
            {day.tagline}
          </p>
        </div>
      </section>

      {/* NARRATIVE */}
      <section className="px-4 md:px-8 py-8 md:py-10 border-b border-[var(--color-hairline)]">
        <div className="max-w-4xl mx-auto fade-up delay-2">
          <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)] flex items-center gap-3 mb-3">
            <span className="w-6 h-px bg-[var(--color-gold)]" />
            Mot de Mathéo
          </div>
          <p className="font-display text-base md:text-lg text-[var(--color-bone-dim)] leading-relaxed max-w-3xl">
            {day.narrative}
          </p>
        </div>
      </section>

      {/* MISSIONS + SIDEBAR */}
      <section className="px-4 md:px-8 py-8 md:py-10">
        <div className="max-w-4xl mx-auto grid lg:grid-cols-[1fr_300px] gap-8">
          <div>
            <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)] flex items-center gap-3 mb-3 fade-up">
              <span className="w-6 h-px bg-[var(--color-gold)]" />
              Focus du jour
            </div>
            <h2 className="font-display text-xl md:text-2xl text-[var(--color-bone)] mb-6 fade-up delay-1">
              {day.focus}
            </h2>

            <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-bone-mute)] flex items-center gap-3 mb-4 fade-up delay-1">
              <span className="w-6 h-px bg-[var(--color-bone-mute)]" />
              {day.missions.length} missions
            </div>

            <DayMissions dayNumber={day.day} missions={day.missions} />

            {/* Daily journal */}
            <div className="mt-10 pt-8 border-t border-[var(--color-hairline)]">
              <DailyJournal dayNumber={day.day} />
            </div>

            {/* Tease de la suite */}
            {day.tease && (
              <div className="mt-8 p-5 border border-[rgba(200,164,76,0.2)] bg-[rgba(200,164,76,0.04)] fade-up delay-4">
                <div className="font-mono text-[0.625rem] tracking-[0.15em] uppercase text-[var(--color-gold)] mb-2">
                  Teaser suite
                </div>
                <p className="font-display italic text-[var(--color-bone-dim)] leading-relaxed">
                  « {day.tease} »
                </p>
              </div>
            )}

            {/* Nav between days */}
            <div className="mt-8 pt-6 border-t border-[var(--color-hairline)] flex items-center justify-between gap-4">
              {prevDay ? (
                <Link
                  href={`/hell-week/day/${prevDay.day}`}
                  className="flex items-center gap-2 font-mono text-xs tracking-[0.1em] uppercase text-[var(--color-bone-mute)] hover:text-[var(--color-gold)]"
                >
                  ← {prevDay.label} · {prevDay.title}
                </Link>
              ) : (
                <span />
              )}
              {nextDay ? (
                <Link
                  href={`/hell-week/day/${nextDay.day}`}
                  className="flex items-center gap-2 font-mono text-xs tracking-[0.1em] uppercase text-[var(--color-bone-mute)] hover:text-[var(--color-gold)] text-right"
                >
                  {nextDay.label} · {nextDay.title} →
                </Link>
              ) : (
                <Link
                  href="/hell-week"
                  className="flex items-center gap-2 font-mono text-xs tracking-[0.1em] uppercase text-[var(--color-gold)]"
                >
                  Retour à la vue semaine →
                </Link>
              )}
            </div>
          </div>

          {/* SIDEBAR — Carotte + durée */}
          <aside className="flex flex-col gap-5">
            {/* Carotte du jour */}
            <div
              className={`p-5 border fade-up delay-2 ${
                day.carotte.isGold
                  ? "border-[var(--color-gold)] bg-[linear-gradient(180deg,var(--color-surface),rgba(200,164,76,0.08))]"
                  : "border-[rgba(200,164,76,0.18)] bg-[var(--color-surface)]"
              }`}
            >
              <div className="font-mono text-[0.625rem] tracking-[0.15em] uppercase text-[var(--color-gold)] mb-3">
                🎁 {day.carotte.isGold ? "Carotte dorée finale" : "Carotte du jour"}
              </div>
              <div className="font-display text-lg text-[var(--color-bone)] mb-2 leading-tight">
                {day.carotte.title}
              </div>
              <p className="text-sm text-[var(--color-bone-mute)] leading-relaxed">
                {day.carotte.description}
              </p>
            </div>

            {/* Mission legend */}
            <div className="p-5 border border-[var(--color-hairline)] bg-[var(--color-surface)] fade-up delay-3">
              <div className="font-mono text-[0.625rem] tracking-[0.15em] uppercase text-[var(--color-bone-mute)] mb-3">
                Types de missions
              </div>
              <div className="flex flex-col gap-2.5 text-xs">
                {(["video", "exercise", "action", "call", "journal"] as const).map((t) => (
                  <div key={t} className="flex items-center gap-3">
                    <span className="font-display text-base text-[var(--color-gold)] w-5 text-center">
                      {getMissionIcon(t)}
                    </span>
                    <span className="text-[var(--color-bone-dim)]">{getMissionLabel(t)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Progress summary */}
            <div className="p-5 border border-[var(--color-hairline)] bg-[var(--color-surface)] fade-up delay-4">
              <div className="font-mono text-[0.625rem] tracking-[0.15em] uppercase text-[var(--color-bone-mute)] mb-3">
                Vue semaine
              </div>
              <div className="flex items-center gap-1.5 mb-3">
                {HELL_WEEK_DAYS.map((d) => (
                  <div
                    key={d.day}
                    className={`flex-1 h-2 ${
                      d.day < day.day
                        ? "bg-[var(--color-sage)]"
                        : d.day === day.day
                          ? "bg-[var(--color-gold)]"
                          : "bg-[var(--color-hairline)]"
                    }`}
                  />
                ))}
              </div>
              <div className="font-mono text-[0.625rem] text-[var(--color-bone-mute)]">
                {day.day} / 7 — {day.label}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
