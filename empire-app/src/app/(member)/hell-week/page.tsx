import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  HELL_WEEK_DAYS,
  HELL_WEEK_PILLARS,
  getMissionIcon,
  type HellWeekDay,
} from "@/lib/hell-week";

export const metadata = { title: "Semaine de l'Enfer — L'Empire" };

type DayStatusData = {
  status: "locked" | "active" | "completed";
  missionsDone: number;
  missionsTotal: number;
};

export default async function HellWeekPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const firstName = (user?.user_metadata?.first_name as string) ?? "membre";

  // Day status — J1 is active by default for testing, will come from DB later
  const activeDayNumber = 1;
  const dayStatus = (day: HellWeekDay): DayStatusData => {
    const status =
      day.day < activeDayNumber
        ? "completed"
        : day.day === activeDayNumber
          ? "active"
          : "locked";
    return {
      status,
      missionsDone: status === "completed" ? day.missions.length : status === "active" ? 1 : 0,
      missionsTotal: day.missions.length,
    };
  };

  const activeDay = HELL_WEEK_DAYS.find((d) => d.day === activeDayNumber)!;
  const activeStatus = dayStatus(activeDay);

  // Overall progress
  const completedDays = HELL_WEEK_DAYS.filter((d) => dayStatus(d).status === "completed").length;
  const activeMissionsRatio =
    activeStatus.missionsDone / activeStatus.missionsTotal;
  const progressPercent = Math.round(
    ((completedDays + activeMissionsRatio) / 8) * 100
  );

  return (
    <main className="flex-1">
      {/* HERO */}
      <section className="border-b border-[var(--color-hairline)] py-8 md:py-12 px-4 md:px-8 relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 80% 20%, rgba(200, 164, 76, 0.12), transparent 50%), radial-gradient(ellipse at 20% 80%, rgba(181, 97, 74, 0.08), transparent 40%)",
          }}
        />
        <div className="max-w-5xl mx-auto relative z-10">
          <nav className="font-mono text-[0.6875rem] tracking-[0.15em] uppercase text-[var(--color-bone-mute)] mb-5 flex items-center gap-3 fade-in">
            <Link href="/dashboard" className="hover:text-[var(--color-gold)] transition-colors">
              L&apos;Hôtel
            </Link>
            <span className="text-[var(--color-bone-faint)]">/</span>
            <span className="text-[var(--color-gold)]">Semaine de l&apos;Enfer</span>
          </nav>

          <div className="grid md:grid-cols-[1fr_auto] gap-8 items-end">
            <div>
              <div className="font-display text-6xl md:text-[5rem] leading-[0.8] text-[var(--color-gold)] mb-3 flex items-baseline gap-4 fade-up">
                <span>0</span>
                <span className="font-mono text-[0.6875rem] tracking-[0.18em] uppercase text-[var(--color-bone-mute)]">
                  Étage zéro
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-6xl leading-[1] tracking-[-0.02em] text-[var(--color-bone)] mb-4 fade-up delay-1">
                La <span className="italic text-[var(--color-gold)]">Semaine</span>
                <br />de l&apos;Enfer.
              </h1>
              <p className="font-display italic text-lg text-[var(--color-bone-dim)] max-w-lg fade-up delay-2">
                Sept jours pour comprendre pourquoi tu es là, et avant tout,
                si tu veux vraiment y être, {firstName}.
              </p>
            </div>

            {/* Circular progress */}
            <div className="flex flex-col items-center gap-2 fade-in delay-3">
              <div className="relative w-[140px] h-[140px]">
                <svg width="140" height="140" viewBox="0 0 100 100" className="-rotate-90">
                  <circle cx="50" cy="50" r="44" fill="none" stroke="var(--color-hairline-strong)" strokeWidth="1.5" />
                  <circle
                    cx="50" cy="50" r="44"
                    fill="none"
                    stroke="var(--color-gold)"
                    strokeWidth="1.5"
                    strokeDasharray="276.46"
                    strokeDashoffset={276.46 - (276.46 * progressPercent) / 100}
                    style={{ transition: "stroke-dashoffset 1s ease" }}
                  />
                </svg>
                <div className="absolute inset-0 grid place-items-center text-center">
                  <div>
                    <div className="font-display text-4xl text-[var(--color-gold)] leading-none">{progressPercent}%</div>
                    <div className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-[var(--color-bone-mute)] mt-1">
                      {activeDay.label} / J7
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DAYS LIST */}
      <section className="px-4 md:px-8 py-8 md:py-12 border-b border-[var(--color-hairline)]">
        <div className="max-w-5xl mx-auto">
          <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)] flex items-center gap-3 mb-3 fade-up">
            <span className="w-6 h-px bg-[var(--color-gold)]" />
            Programme · Semaine Type v2
          </div>
          <h2 className="font-display text-2xl md:text-3xl text-[var(--color-bone)] mb-8 fade-up delay-1">
            Sept jours, sept missions.
          </h2>

          <div className="flex flex-col gap-3">
            {HELL_WEEK_DAYS.map((day, idx) => {
              const s = dayStatus(day);
              return (
                <DayCard
                  key={day.day}
                  day={day}
                  status={s}
                  idx={idx}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* PILLARS + EXIT CALL */}
      <section className="px-4 md:px-8 py-8 md:py-12">
        <div className="max-w-5xl mx-auto grid md:grid-cols-[1fr_320px] gap-8">
          {/* 4 piliers */}
          <div>
            <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)] flex items-center gap-3 mb-3 fade-up">
              <span className="w-6 h-px bg-[var(--color-gold)]" />
              Les 4 piliers de la semaine
            </div>
            <h3 className="font-display text-2xl text-[var(--color-bone)] mb-6 fade-up delay-1">
              Pourquoi cette semaine est conçue comme ça.
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {HELL_WEEK_PILLARS.map((p, i) => (
                <div
                  key={p.key}
                  className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-5 fade-up"
                  style={{ animationDelay: `${0.2 + i * 0.08}s` }}
                >
                  <div className="font-display text-lg text-[var(--color-gold)] mb-2">
                    {String(i + 1).padStart(2, "0")} &mdash; {p.title}
                  </div>
                  <p className="text-sm text-[var(--color-bone-mute)] leading-relaxed">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Exit call card */}
          <aside className="flex flex-col gap-5">
            <div className="bg-[linear-gradient(180deg,var(--color-surface),var(--color-surface-2))] border border-[rgba(200,164,76,0.25)] p-6 text-center fade-up delay-3 sticky top-24">
              <div className="w-14 h-14 mx-auto mb-4 border border-[var(--color-gold)] rounded-full grid place-items-center text-[var(--color-gold)] font-display text-2xl">
                ★
              </div>
              <div className="font-display text-xl text-[var(--color-bone)] mb-2">
                L&apos;appel de sortie
              </div>
              <p className="text-sm text-[var(--color-bone-mute)] leading-relaxed mb-4">
                30 min en visio avec Mathéo. WHY validé + programme 30 jours révélé → l&apos;Étage I s&apos;ouvre.
              </p>
              <div className="font-mono text-[0.625rem] tracking-[0.15em] uppercase text-[var(--color-gold)] mb-4">
                Disponible — Dimanche (J7)
              </div>
              <div className="pt-4 border-t border-[var(--color-hairline)]">
                <p className="font-display italic text-sm text-[var(--color-bone-dim)] leading-relaxed">
                  « Sinon : une semaine de plus en Enfer. C&apos;est pas une menace, c&apos;est une promesse. »
                </p>
                <div className="font-mono text-[0.5625rem] tracking-[0.15em] uppercase text-[var(--color-gold)] mt-2">
                  — Mathéo
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

// ============================================================
// DAY CARD
// ============================================================

function DayCard({
  day,
  status,
  idx,
}: {
  day: HellWeekDay;
  status: DayStatusData;
  idx: number;
}) {
  const isLocked = status.status === "locked";
  const isActive = status.status === "active";
  const isCompleted = status.status === "completed";

  const Wrapper = isLocked ? "div" : Link;
  const wrapperProps = isLocked
    ? {}
    : { href: `/hell-week/day/${day.day}` };

  return (
    <Wrapper
      {...(wrapperProps as { href: string })}
      className={`block fade-up relative ${isLocked ? "" : "cursor-pointer"}`}
      style={{ animationDelay: `${0.1 + idx * 0.05}s`, textDecoration: "none", color: "inherit" }}
    >
      <div
        className={`grid grid-cols-[80px_1fr_auto] md:grid-cols-[100px_1fr_220px] gap-4 md:gap-5 items-start p-4 md:p-5 border transition-all relative overflow-hidden
          ${isLocked ? "opacity-50" : ""}
          ${isActive
            ? "border-[var(--color-gold)] bg-[linear-gradient(90deg,rgba(200,164,76,0.06),transparent)]"
            : isCompleted
              ? "border-[var(--color-sage-dim)] bg-[var(--color-surface)]"
              : "border-[var(--color-hairline)] bg-[var(--color-surface)] hover:border-[var(--color-hairline-strong)]"
          }`}
      >
        {isActive && (
          <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--color-gold)]" />
        )}
        {isCompleted && (
          <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--color-sage)]" />
        )}

        {/* Day marker */}
        <div>
          <div
            className={`font-display text-3xl md:text-4xl leading-none ${
              isActive
                ? "text-[var(--color-gold)]"
                : isCompleted
                  ? "text-[var(--color-sage)]"
                  : "text-[var(--color-bone-mute)]"
            }`}
          >
            {day.label}
          </div>
          <div className="font-mono text-[0.5625rem] tracking-[0.1em] uppercase text-[var(--color-bone-faint)] mt-2">
            {day.weekday}
          </div>
        </div>

        {/* Content */}
        <div className="min-w-0">
          <div
            className={`font-display text-lg md:text-xl mb-1 tracking-[-0.01em] ${
              isLocked ? "text-[var(--color-bone-mute)]" : "text-[var(--color-bone)]"
            }`}
          >
            {day.title}
          </div>
          <p className="font-display italic text-sm text-[var(--color-bone-mute)] mb-3 leading-snug">
            {day.tagline}
          </p>

          {/* Mission icons */}
          <div className="flex flex-wrap gap-2">
            {day.missions.map((m) => (
              <span
                key={m.key}
                className={`inline-flex items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.05em] uppercase py-1 px-2 border
                  ${isCompleted
                    ? "border-[var(--color-sage-dim)] text-[var(--color-sage)]"
                    : "border-[var(--color-hairline)] text-[var(--color-bone-mute)]"
                  }`}
              >
                <span className="text-[0.875rem]">{getMissionIcon(m.type)}</span>
                <span className="hidden sm:inline">{m.duration}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Status / Carotte */}
        <div className="flex flex-col items-end gap-2">
          <div
            className={`font-mono text-[0.5625rem] md:text-[0.6875rem] tracking-[0.12em] uppercase py-1 px-2 md:px-3 border whitespace-nowrap
              ${isActive
                ? "bg-[var(--color-gold)] text-[var(--color-ink)] border-[var(--color-gold)]"
                : isCompleted
                  ? "border-[var(--color-sage)] text-[var(--color-sage)]"
                  : "border-[var(--color-hairline-strong)] text-[var(--color-bone-mute)]"
              }`}
          >
            {isActive ? "En cours" : isCompleted ? "Validé" : "Verrouillé"}
          </div>
          <div className="hidden md:flex flex-col items-end text-right">
            <div className={`font-mono text-[0.625rem] tracking-[0.1em] uppercase ${day.carotte.isGold ? "text-[var(--color-gold-bright)]" : "text-[var(--color-bone-mute)]"}`}>
              🎁 {day.carotte.isGold ? "CAROTTE DORÉE" : "Carotte du jour"}
            </div>
            <div className="font-mono text-[0.625rem] text-[var(--color-bone-dim)] mt-1 max-w-[200px] line-clamp-2">
              {day.carotte.title}
            </div>
          </div>
        </div>

        {/* Tease banner */}
        {day.tease && !isLocked && (
          <div className="col-span-3 mt-3 pt-3 border-t border-[var(--color-hairline)] font-mono text-[0.625rem] tracking-[0.05em] text-[var(--color-gold)] italic">
            → {day.tease}
          </div>
        )}
      </div>
    </Wrapper>
  );
}
