import { STAGES } from "@/lib/stages";

export function MemberCard({
  firstName,
  memberNumber,
  joinedLabel,
  isExpert,
  profileType,
  currentStage,
  bio,
  sales,
  streak,
  rank,
  isCurrentUser = false,
  delay = 0,
}: {
  firstName: string;
  memberNumber: number;
  joinedLabel: string;
  isExpert: boolean;
  profileType: string;
  currentStage: number;
  bio: string;
  sales: number;
  streak: number;
  rank: string;
  isCurrentUser?: boolean;
  delay?: number;
}) {
  const initial = firstName.charAt(0).toUpperCase();
  const numberPadded = String(memberNumber).padStart(3, "0");
  const stage = STAGES.find((s) => s.number === currentStage);
  const stageLabel =
    currentStage === 0 ? "Enfer" : stage ? `Étage ${stage.numeral}` : "—";

  const cardClasses = [
    "relative p-4 md:p-5 border transition-all duration-300 hover:-translate-y-0.5 cursor-pointer",
    isExpert
      ? "border-[rgba(200,164,76,0.18)] bg-[linear-gradient(180deg,var(--color-surface),rgba(200,164,76,0.03))]"
      : "border-[var(--color-hairline)] bg-[var(--color-surface)] hover:border-[var(--color-hairline-strong)] hover:bg-[var(--color-surface-2)]",
    isCurrentUser ? "border-[var(--color-gold)] bg-[rgba(200,164,76,0.04)]" : "",
    "fade-up",
  ].join(" ");

  const animationStyle = { animationDelay: `${0.1 + delay * 0.05}s` };

  return (
    <div className={cardClasses} style={animationStyle}>
      {isExpert && (
        <span
          aria-hidden
          className="absolute top-0 left-0 right-0 h-px bg-[linear-gradient(90deg,transparent,var(--color-gold),transparent)]"
        />
      )}

      {/* Header: avatar + name + badge */}
      <div className="flex items-start gap-4 mb-4">
        <div
          className={`w-14 h-14 rounded-full grid place-items-center font-display text-2xl text-[var(--color-gold)] bg-[linear-gradient(135deg,var(--color-surface-2),var(--color-surface-3))] flex-shrink-0 ${
            isExpert || isCurrentUser
              ? "border border-[var(--color-gold)]"
              : "border border-[var(--color-hairline-strong)]"
          }`}
        >
          {initial}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-display text-xl tracking-[-0.01em] text-[var(--color-bone)] leading-tight">
            {firstName}
            {isCurrentUser && (
              <span className="ml-2 italic text-sm text-[var(--color-gold)]">
                — vous
              </span>
            )}
          </div>
          <div className="font-mono text-[0.6875rem] tracking-[0.1em] text-[var(--color-bone-mute)] mt-1">
            N° {numberPadded} · {joinedLabel}
          </div>
        </div>
        <span
          className={`font-mono text-[0.625rem] tracking-[0.12em] uppercase py-1 px-2 border whitespace-nowrap
            ${isExpert
              ? "border-[var(--color-gold)] text-[var(--color-gold)] bg-[rgba(200,164,76,0.05)]"
              : isCurrentUser
                ? "border-[var(--color-gold)] text-[var(--color-gold)]"
                : "border-[var(--color-hairline)] text-[var(--color-bone-mute)]"
            }`}
        >
          {isExpert
            ? "Expert"
            : isCurrentUser
              ? `Enfer · J1`
              : profileType.charAt(0).toUpperCase() + profileType.slice(1)}
        </span>
      </div>

      {/* Bio */}
      <p className="text-xs md:text-sm text-[var(--color-bone-dim)] leading-relaxed mb-4 min-h-[3.5rem] line-clamp-3">
        {bio}
      </p>

      {/* Stage progress bar */}
      <div className="flex items-center gap-2 mb-3">
        {[0, 1, 2, 3, 4, 5].map((s) => (
          <span
            key={s}
            className={`flex-1 h-0.5 ${
              s < currentStage
                ? "bg-[var(--color-gold)]"
                : s === currentStage
                  ? "bg-[var(--color-gold)] relative"
                  : "bg-[var(--color-hairline)]"
            }`}
          >
            {s === currentStage && (
              <span
                aria-hidden
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[var(--color-gold)]"
              />
            )}
          </span>
        ))}
        <span
          className={`font-mono text-[0.625rem] tracking-[0.1em] uppercase whitespace-nowrap ml-2 ${
            isCurrentUser ? "text-[var(--color-gold)]" : "text-[var(--color-bone-mute)]"
          }`}
        >
          {stageLabel}
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 pt-3 border-t border-[var(--color-hairline)]">
        <StatMini value={String(sales).padStart(2, "0")} label="Ventes" />
        <StatMini value={streak > 0 ? `${streak}j` : "—"} label="Streak" />
        <StatMini value={rank} label="Rang" />
      </div>
    </div>
  );
}

function StatMini({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-lg text-[var(--color-gold)] leading-none">
        {value}
      </div>
      <div className="font-mono text-[0.55rem] tracking-[0.1em] uppercase text-[var(--color-bone-mute)] mt-1">
        {label}
      </div>
    </div>
  );
}
