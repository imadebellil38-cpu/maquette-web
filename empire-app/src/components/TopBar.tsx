import Link from "next/link";
import { Brand } from "./Brand";

type NavItem = { href: string; label: string };

export function TopBar({
  nav,
  activeHref,
  userInitial,
  userBadge,
}: {
  nav: NavItem[];
  activeHref?: string;
  userInitial: string;
  userBadge?: string;
}) {
  return (
    <header className="border-b border-[var(--color-hairline)] py-5 sticky top-0 z-50 bg-[rgba(8,7,10,0.92)] backdrop-blur-xl">
      <div className="w-full max-w-[1400px] mx-auto px-6 flex items-center justify-between gap-6">
        <Brand />
        <nav className="hidden md:flex gap-12 text-xs tracking-[0.18em] uppercase font-medium">
          {nav.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 transition-colors ${
                  isActive
                    ? "text-[var(--color-gold)]"
                    : "text-[var(--color-bone-mute)] hover:text-[var(--color-bone)]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-px left-0 right-0 h-px bg-[var(--color-gold)]" />
                )}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-4">
          {userBadge && (
            <span className="font-mono text-[0.6875rem] tracking-[0.15em] uppercase text-[var(--color-bone-dim)]">
              {userBadge}
            </span>
          )}
          <div className="w-9 h-9 rounded-full grid place-items-center font-display text-sm text-[var(--color-gold)] border border-[var(--color-hairline-strong)] bg-gradient-to-br from-[var(--color-surface-2)] to-[var(--color-surface-3)]">
            {userInitial}
          </div>
        </div>
      </div>
    </header>
  );
}
