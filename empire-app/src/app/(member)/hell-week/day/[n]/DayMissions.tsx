"use client";

import { useState } from "react";
import { getMissionIcon, getMissionLabel, type Mission } from "@/lib/hell-week";

export function DayMissions({
  dayNumber,
  missions,
}: {
  dayNumber: number;
  missions: Mission[];
}) {
  const storageKey = `empire_missions_day_${dayNumber}`;
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [flashingId, setFlashingId] = useState<string | null>(null);

  // Load from localStorage on mount
  useState(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setDone(JSON.parse(raw));
    } catch {}
  });

  function toggle(key: string) {
    const wasDone = !!done[key];
    const next = { ...done, [key]: !wasDone };
    setDone(next);

    if (!wasDone) {
      setFlashingId(key);
      setTimeout(() => setFlashingId(null), 700);
    }

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {}
    }
  }

  const completedCount = missions.filter((m) => done[m.key]).length;
  const allDone = completedCount === missions.length;

  return (
    <div>
      <div className="flex items-baseline justify-between mb-4">
        <span className="font-mono text-xs text-[var(--color-bone-mute)] tracking-[0.05em]">
          Progression du jour
        </span>
        <span className="font-display text-xl text-[var(--color-gold)]">
          {completedCount}/{missions.length}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {missions.map((mission) => {
          const isDone = !!done[mission.key];
          const isFlashing = flashingId === mission.key;
          const isAction = mission.type === "action";

          return (
            <button
              key={mission.key}
              onClick={() => toggle(mission.key)}
              className={`text-left p-4 md:p-5 border transition-all duration-300 relative overflow-hidden group
                ${isDone
                  ? "border-[var(--color-sage-dim)] bg-[rgba(122,143,101,0.04)]"
                  : isAction
                    ? "border-[rgba(200,164,76,0.3)] bg-[rgba(200,164,76,0.03)] hover:bg-[rgba(200,164,76,0.06)]"
                    : "border-[var(--color-hairline)] bg-[var(--color-surface)] hover:border-[var(--color-hairline-strong)] hover:bg-[var(--color-surface-2)]"
                }
              `}
            >
              {isFlashing && (
                <span
                  aria-hidden
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(228, 201, 122, 0.25), transparent)",
                    animation: "flash 0.7s ease-out",
                  }}
                />
              )}

              <div className="flex items-start gap-4">
                {/* Checkbox */}
                <div
                  className={`w-6 h-6 border-2 flex-shrink-0 mt-0.5 grid place-items-center transition-all duration-300
                    ${isDone
                      ? "bg-[var(--color-sage)] border-[var(--color-sage)]"
                      : "border-[var(--color-hairline-strong)] group-hover:border-[var(--color-gold)]"
                    }
                  `}
                >
                  {isDone && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span className={`inline-flex items-center gap-1.5 font-mono text-[0.6rem] tracking-[0.12em] uppercase py-0.5 px-2 border ${
                      isAction
                        ? "border-[var(--color-gold)] text-[var(--color-gold)] bg-[rgba(200,164,76,0.06)]"
                        : "border-[var(--color-hairline)] text-[var(--color-bone-mute)]"
                    }`}>
                      <span className="text-[0.875rem]">{getMissionIcon(mission.type)}</span>
                      {getMissionLabel(mission.type)}
                    </span>
                    <span className="font-mono text-[0.6875rem] text-[var(--color-bone-mute)]">
                      {mission.duration}
                    </span>
                    {mission.optional && (
                      <span className="font-mono text-[0.6rem] tracking-[0.12em] uppercase text-[var(--color-bone-mute)] italic">
                        Optionnel
                      </span>
                    )}
                  </div>
                  <div
                    className={`font-semibold text-base mb-1.5 leading-tight ${
                      isDone
                        ? "text-[var(--color-bone-faint)] line-through decoration-[var(--color-bone-faint)]"
                        : "text-[var(--color-bone)]"
                    }`}
                  >
                    {mission.title}
                  </div>
                  <p className={`text-sm leading-relaxed whitespace-pre-line ${
                    isDone ? "text-[var(--color-bone-faint)]" : "text-[var(--color-bone-mute)]"
                  }`}>
                    {mission.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {allDone && (
        <div className="mt-4 p-4 border border-[var(--color-gold)] bg-[rgba(200,164,76,0.06)] text-center fade-up">
          <div className="font-display italic text-[var(--color-gold)] text-base">
            ★ Toutes tes missions du jour sont validées. Respire.
          </div>
        </div>
      )}

      <style>{`
        @keyframes flash {
          0% { opacity: 0; transform: translateX(-100%); }
          50% { opacity: 1; }
          100% { opacity: 0; transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
