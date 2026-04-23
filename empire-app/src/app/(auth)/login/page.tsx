import { LoginForm } from "./LoginForm";

export const metadata = {
  title: "Connexion — L'Empire",
};

export default function LoginPage() {
  return (
    <div className="space-y-8 fade-up">
      <div>
        <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)] flex items-center gap-3 mb-5">
          <span className="w-6 h-px bg-[var(--color-gold)]" />
          Accès membre
        </div>
        <h1 className="font-display text-5xl leading-[0.95] tracking-[-0.02em] text-[var(--color-bone)]">
          Bon retour<br />
          <span className="italic text-[var(--color-gold)]">parmi nous.</span>
        </h1>
      </div>
      <LoginForm />
    </div>
  );
}
