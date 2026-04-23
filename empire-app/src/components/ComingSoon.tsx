import Link from "next/link";

export function ComingSoon({
  title,
  eyebrow,
  description,
}: {
  title: string;
  eyebrow: string;
  description: string;
}) {
  return (
    <main className="flex-1 grid place-items-center px-4 py-16">
      <div className="max-w-xl text-center fade-up">
        <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)] flex items-center justify-center gap-3 mb-5">
          <span className="w-10 h-px bg-[var(--color-gold)]" />
          {eyebrow}
          <span className="w-10 h-px bg-[var(--color-gold)]" />
        </div>
        <h1 className="font-display text-4xl md:text-5xl text-[var(--color-bone)] mb-6 leading-[0.95]">
          {title}
        </h1>
        <p className="text-[var(--color-bone-dim)] leading-relaxed mb-8">
          {description}
        </p>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-3 text-[var(--color-gold)] text-xs font-semibold tracking-[0.12em] uppercase border border-[var(--color-gold)] py-3 px-5 hover:bg-[var(--color-gold)] hover:text-[var(--color-ink)] transition-all"
        >
          ← Retour à l&apos;hôtel
        </Link>
      </div>
    </main>
  );
}
