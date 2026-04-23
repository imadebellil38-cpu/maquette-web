/**
 * Empire wordmark — used in topbars, login pages, etc.
 */
export function Brand({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dimensions = {
    sm: { mark: "w-6 h-6 text-xs", text: "text-sm" },
    md: { mark: "w-7 h-7 text-sm", text: "text-lg" },
    lg: { mark: "w-9 h-9 text-base", text: "text-2xl" },
  }[size];

  return (
    <div className="flex items-center gap-3">
      <div
        className={`${dimensions.mark} grid place-items-center border border-[var(--color-gold)] text-[var(--color-gold)] font-display relative`}
      >
        E
        <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-px h-1 bg-[var(--color-gold)]" />
        <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-px h-1 bg-[var(--color-gold)]" />
      </div>
      <div
        className={`${dimensions.text} font-display tracking-[0.18em] uppercase text-[var(--color-bone)]`}
      >
        L&apos;Empire
      </div>
    </div>
  );
}
