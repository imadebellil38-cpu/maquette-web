import { SignupForm } from "./SignupForm";

export const metadata = {
  title: "Créer un accès — L'Empire",
};

export default function SignupPage() {
  return (
    <div className="space-y-8 fade-up">
      <div>
        <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)] flex items-center gap-3 mb-5">
          <span className="w-6 h-px bg-[var(--color-gold)]" />
          Création d&apos;accès
        </div>
        <h1 className="font-display text-5xl leading-[0.95] tracking-[-0.02em] text-[var(--color-bone)]">
          Bienvenue<br />
          <span className="italic text-[var(--color-gold)]">parmi nous.</span>
        </h1>
        <p className="text-[var(--color-bone-dim)] mt-4 leading-relaxed">
          Vous venez de prendre la décision qui change tout. Encore quelques
          informations, et l&apos;hôtel s&apos;ouvre.
        </p>
      </div>
      <SignupForm />
    </div>
  );
}
