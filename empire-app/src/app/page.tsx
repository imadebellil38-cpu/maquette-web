import Link from "next/link";
import { Brand } from "@/components/Brand";

export default function Landing() {
  return (
    <main className="min-h-screen grid lg:grid-cols-2">
      {/* LEFT — TEXT */}
      <section className="flex flex-col justify-between p-8 lg:p-16 border-r border-[var(--color-hairline)] relative z-10">
        <header className="flex items-center justify-between fade-in delay-1">
          <Brand />
          <span className="font-mono text-[0.6875rem] tracking-[0.15em] uppercase text-[var(--color-bone-mute)]">
            EST. MMXXVI
          </span>
        </header>

        <div className="max-w-[540px] py-16">
          <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)] mb-5 fade-up delay-2 flex items-center gap-3">
            <span className="w-6 h-px bg-[var(--color-gold)]" />
            L&apos;Empire de Mathéo
          </div>

          <h1 className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[-0.025em] text-[var(--color-bone)] mb-6 fade-up delay-3">
            L&apos;hôtel<br />
            <span className="italic text-[var(--color-gold)]">à 5 étages.</span>
            <span className="block mt-3 text-[0.42em] not-italic font-display italic font-normal text-[var(--color-bone-dim)] tracking-[0.02em]">
              — Une seule entrée. Aucun ascenseur.
            </span>
          </h1>

          <p className="text-[1.0625rem] text-[var(--color-bone-dim)] leading-[1.6] max-w-[460px] mb-10 fade-up delay-4">
            Vous n&apos;allez pas suivre une formation de plus.
            Vous allez{" "}
            <strong className="text-[var(--color-bone)] font-medium">
              monter les cinq étages
            </strong>{" "}
            d&apos;un parcours construit pour une seule chose&nbsp;: vous transformer.
            <em> Méthodiquement. Sans raccourci. Sans pitié.</em>
          </p>

          <div className="flex flex-wrap gap-5 items-center fade-up delay-5">
            <Link
              href="/login"
              className="inline-flex items-center gap-3 bg-[var(--color-gold)] text-[var(--color-ink)] font-semibold tracking-[0.12em] uppercase text-[0.8125rem] py-4 px-6 hover:bg-[var(--color-gold-bright)] transition-all duration-300 group"
            >
              Entrer dans l&apos;hôtel
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <Link
              href="/signup"
              className="text-[var(--color-gold)] text-xs font-semibold tracking-[0.12em] uppercase relative py-3 group"
            >
              Créer un accès
              <span className="absolute left-0 bottom-0 w-full h-px bg-[var(--color-gold)] origin-left group-hover:scale-x-110 transition-transform" />
            </Link>
          </div>
        </div>

        <footer className="flex items-end justify-between gap-6 fade-in delay-6">
          <div className="text-xs text-[var(--color-bone-mute)] leading-[1.5] max-w-[200px]">
            <span className="block font-mono text-[0.625rem] tracking-[0.18em] uppercase mb-2">
              Votre guide
            </span>
            <strong className="text-[var(--color-bone)] font-medium">Mathéo</strong>
            {" "}— fondateur, et accessoirement quelqu&apos;un qui ne lâche personne en chemin.
          </div>
          <div className="text-xs text-[var(--color-bone-mute)] leading-[1.5] max-w-[200px] text-right">
            <span className="block font-mono text-[0.625rem] tracking-[0.18em] uppercase mb-2">
              Étape suivante
            </span>
            <strong className="text-[var(--color-bone)] font-medium">
              Le formulaire d&apos;orientation
            </strong>
            <br />
            12 questions · 8 minutes
          </div>
        </footer>
      </section>

      {/* RIGHT — VISUAL HOTEL ELEVATION */}
      <aside className="hidden lg:flex relative bg-[var(--color-ink-2)] overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 30% 20%, rgba(200, 164, 76, 0.15), transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(139, 111, 47, 0.18), transparent 60%), linear-gradient(180deg, var(--color-ink-2) 0%, var(--color-ink) 100%)",
          }}
        />

        <div className="absolute top-16 right-16 flex items-center gap-3 font-mono text-[0.625rem] tracking-[0.15em] uppercase text-[var(--color-bone-mute)] fade-in delay-6 z-10">
          <span>Plan de l&apos;hôtel</span>
          <span className="w-10 h-px bg-[var(--color-gold)]" />
        </div>

        <div className="absolute inset-0 flex items-center justify-center p-16 fade-in delay-5">
          <svg
            viewBox="0 0 200 320"
            className="w-full max-w-[480px]"
            aria-hidden
            style={{
              filter: "drop-shadow(0 0 60px rgba(228, 201, 122, 0.12))",
            }}
          >
            <g
              stroke="var(--color-gold)"
              strokeWidth="0.5"
              fill="none"
              opacity="0.6"
            >
              <path d="M70 30 L100 10 L130 30" stroke="var(--color-gold-bright)" strokeWidth="1" />
              <line x1="60" y1="32" x2="140" y2="32" />
              {[34, 80, 126, 172, 218].map((y, i) => (
                <g key={i}>
                  <rect x="60" y={y} width="80" height="44" fill="var(--color-gold)" fillOpacity="0.04" />
                  <line x1="60" y1={y + 44} x2="140" y2={y + 44} />
                </g>
              ))}
              <line x1="60" y1="34" x2="60" y2="262" />
              <line x1="140" y1="34" x2="140" y2="262" />
              <rect
                x="60"
                y="264"
                width="80"
                height="44"
                fill="var(--color-gold)"
                fillOpacity="0.12"
                stroke="var(--color-gold)"
                strokeWidth="1"
              />
              <line x1="40" y1="312" x2="160" y2="312" strokeWidth="0.5" opacity="0.4" />
              <line x1="58" y1="32" x2="58" y2="312" strokeWidth="0.3" opacity="0.4" />
              <line x1="142" y1="32" x2="142" y2="312" strokeWidth="0.3" opacity="0.4" />
            </g>
            <g
              fontFamily="Bodoni Moda, serif"
              fill="var(--color-gold)"
              textAnchor="middle"
              opacity="0.7"
            >
              <text x="100" y="58" fontSize="14">V</text>
              <text x="100" y="104" fontSize="14">IV</text>
              <text x="100" y="150" fontSize="14">III</text>
              <text x="100" y="196" fontSize="14">II</text>
              <text x="100" y="242" fontSize="14">I</text>
              <text x="100" y="290" fontSize="18" opacity="1">0</text>
            </g>
            <g
              fontFamily="Manrope, sans-serif"
              fill="var(--color-bone-mute)"
              fontSize="6"
              textAnchor="middle"
              letterSpacing="1.5"
            >
              <text x="100" y="70">FINALITÉ</text>
              <text x="100" y="116">OPTIMISATION</text>
              <text x="100" y="162">COMPÉTENCES</text>
              <text x="100" y="208">OFFRE</text>
              <text x="100" y="254">LE WHY</text>
              <text x="100" y="302" fill="var(--color-gold)">LE SAS</text>
            </g>
          </svg>
        </div>
      </aside>
    </main>
  );
}
