import Link from "next/link";
import { Brand } from "@/components/Brand";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen grid lg:grid-cols-2">
      {/* LEFT — form */}
      <section className="flex flex-col px-6 py-8 lg:px-16 lg:py-12">
        <header className="flex items-center justify-between">
          <Link href="/" aria-label="Retour à l'accueil">
            <Brand />
          </Link>
          <span className="font-mono text-[0.6875rem] tracking-[0.15em] uppercase text-[var(--color-bone-mute)]">
            Accès membres
          </span>
        </header>

        <div className="flex-1 grid place-items-center">
          <div className="w-full max-w-md py-12">{children}</div>
        </div>

        <footer className="text-[0.6875rem] tracking-[0.1em] uppercase text-[var(--color-bone-faint)] font-mono">
          © {new Date().getFullYear()} L&apos;Empire — Mathéo
        </footer>
      </section>

      {/* RIGHT — visual */}
      <aside className="hidden lg:flex relative bg-[var(--color-ink-2)] overflow-hidden border-l border-[var(--color-hairline)]">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 30% 20%, rgba(200, 164, 76, 0.15), transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(139, 111, 47, 0.18), transparent 60%)",
          }}
        />
        <div className="relative z-10 flex flex-col justify-between p-16 w-full">
          <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)] flex items-center gap-3">
            <span className="w-12 h-px bg-[var(--color-gold)]" />
            Plan de l&apos;hôtel
          </div>

          <svg
            viewBox="0 0 200 320"
            className="mx-auto w-full max-w-[420px]"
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
              {/* Floors */}
              {[34, 80, 126, 172, 218].map((y, i) => (
                <g key={i}>
                  <rect x="60" y={y} width="80" height="44" fill="var(--color-gold)" fillOpacity="0.04" />
                  <line x1="60" y1={y + 44} x2="140" y2={y + 44} />
                </g>
              ))}
              <line x1="60" y1="34" x2="60" y2="262" />
              <line x1="140" y1="34" x2="140" y2="262" />
              {/* Sas — highlighted */}
              <rect x="60" y="264" width="80" height="44" fill="var(--color-gold)" fillOpacity="0.12" stroke="var(--color-gold)" strokeWidth="1" />
              <line x1="40" y1="312" x2="160" y2="312" strokeWidth="0.5" opacity="0.4" />
            </g>
            <g fontFamily="Bodoni Moda, serif" fill="var(--color-gold)" textAnchor="middle">
              <text x="100" y="58" fontSize="14">V</text>
              <text x="100" y="104" fontSize="14">IV</text>
              <text x="100" y="150" fontSize="14">III</text>
              <text x="100" y="196" fontSize="14">II</text>
              <text x="100" y="242" fontSize="14">I</text>
              <text x="100" y="290" fontSize="18">0</text>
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

          <p className="font-display italic text-[var(--color-bone-dim)] text-base max-w-sm">
            « Personne ne te demande d&apos;être brillant. On te demande
            d&apos;être là, et de cocher les trois trucs. »
            <span className="block mt-2 text-xs not-italic font-mono uppercase tracking-[0.15em] text-[var(--color-gold)]">
              — Mathéo
            </span>
          </p>
        </div>
      </aside>
    </main>
  );
}
