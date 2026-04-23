"use client";

import Link from "next/link";
import type { StageDefinition, StageStatus } from "@/lib/stages";

export function HotelFloor({
  stage,
  status,
  progress,
}: {
  stage: StageDefinition;
  status: StageStatus;
  progress: number;
}) {
  const isLocked = status === "locked";
  const isActive = status === "active";
  const isCompleted = status === "completed";

  const href = stage.number === 0 ? "/hell-week" : `/stage/${stage.number}`;

  const content = (
    <div
      className={`
        grid grid-cols-[48px_1fr_auto] md:grid-cols-[80px_1fr_auto] gap-3 md:gap-5
        p-4 md:p-5 border relative transition-all duration-300
        ${isLocked ? "opacity-50 cursor-default" : "cursor-pointer"}
        ${isActive
          ? "border-[var(--color-gold)] bg-[linear-gradient(90deg,rgba(200,164,76,0.08),rgba(200,164,76,0.02))]"
          : isCompleted
            ? "border-[var(--color-sage-dim)] bg-[var(--color-surface)]"
            : "border-[var(--color-hairline)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-2)] hover:border-[var(--color-hairline-strong)]"
        }
        -mb-px
      `}
    >
      {/* Active left bar */}
      {isActive && (
        <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--color-gold)]" />
      )}
      {isCompleted && (
        <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--color-sage)]" />
      )}

      {/* Floor number */}
      <div
        className={`font-display text-[2rem] md:text-[3rem] leading-none text-center
          ${isActive ? "text-[var(--color-gold)]" : isCompleted ? "text-[var(--color-sage)]" : "text-[var(--color-bone-faint)]"}
        `}
      >
        {stage.numeral}
      </div>

      {/* Content */}
      <div className="min-w-0">
        <div
          className={`font-display text-lg md:text-2xl mb-1 tracking-[-0.01em]
            ${isLocked ? "text-[var(--color-bone-mute)]" : "text-[var(--color-bone)]"}
          `}
        >
          {stage.name}
        </div>
        <p className="text-xs md:text-sm text-[var(--color-bone-mute)] leading-relaxed line-clamp-2">
          {stage.description}
        </p>
        {/* Meta info — hidden on mobile for compact view */}
        <div className="hidden md:flex items-center gap-4 mt-2 font-mono text-[0.625rem] tracking-[0.12em] uppercase text-[var(--color-bone-faint)]">
          {isActive ? (
            <>
              <span className="text-[var(--color-gold)]">
                EN COURS{stage.number === 0 ? " — JOUR 1 / 7" : ""}
              </span>
              <span>·</span>
              <span className="text-[var(--color-gold)]">
                DÉBLOQUE : {stage.unlocks}
              </span>
            </>
          ) : isCompleted ? (
            <span className="text-[var(--color-sage)]">VALIDÉ ✓</span>
          ) : (
            <>
              <span>{stage.duration}</span>
              <span>·</span>
              <span>DÉBLOQUE : {stage.unlocks}</span>
            </>
          )}
        </div>
      </div>

      {/* Status */}
      <div className="flex flex-col items-end gap-2 min-w-[60px] md:min-w-[100px]">
        <div
          className={`font-mono text-[0.5625rem] md:text-[0.625rem] tracking-[0.12em] uppercase py-1 px-2 md:px-3 border flex items-center gap-1.5
            ${isActive
              ? "border-[var(--color-gold)] text-[var(--color-gold)] bg-[rgba(200,164,76,0.06)]"
              : isCompleted
                ? "border-[var(--color-sage)] text-[var(--color-sage)]"
                : "border-[var(--color-hairline-strong)] text-[var(--color-bone-mute)]"
            }
          `}
        >
          {isLocked && (
            <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 14 14">
              <rect x="3" y="6" width="8" height="6" />
              <path d="M5 6V4a2 2 0 014 0v2" />
            </svg>
          )}
          {isActive ? "● En cours" : isCompleted ? "Validé" : "Verrouillé"}
        </div>
        <div
          className={`font-display text-lg md:text-2xl leading-none
            ${isActive ? "text-[var(--color-gold)]" : isCompleted ? "text-[var(--color-sage)]" : "text-[var(--color-bone-mute)]"}
          `}
        >
          {progress}%
        </div>
      </div>
    </div>
  );

  if (isLocked) return content;
  return (
    <Link href={href} style={{ textDecoration: "none", color: "inherit" }}>
      {content}
    </Link>
  );
}
