"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signup, type AuthState } from "../actions";

const initial: AuthState = {};

export function SignupForm() {
  const [state, formAction, pending] = useActionState(signup, initial);

  return (
    <form action={formAction} className="space-y-5">
      <Field
        label="Prénom"
        name="firstName"
        type="text"
        autoComplete="given-name"
        required
        placeholder="Imade"
      />
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        placeholder="vous@exemple.com"
      />
      <Field
        label="Mot de passe"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        placeholder="Au moins 8 caractères"
        minLength={8}
      />

      {state.error && (
        <p className="text-[var(--color-rust)] text-sm border border-[var(--color-rust-dim)] bg-[rgba(181,97,74,0.05)] px-4 py-3">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full bg-[var(--color-gold)] text-[var(--color-ink)] font-semibold tracking-[0.12em] uppercase text-[0.8125rem] py-4 px-6 hover:bg-[var(--color-gold-bright)] disabled:opacity-50 transition-all duration-300 flex items-center justify-center gap-3 group"
      >
        {pending ? "Création..." : "Créer mon accès"}
        <span className="group-hover:translate-x-1 transition-transform">→</span>
      </button>

      <p className="text-center text-[0.8125rem] text-[var(--color-bone-mute)] pt-4 border-t border-[var(--color-hairline)]">
        Déjà membre ?{" "}
        <Link
          href="/login"
          className="text-[var(--color-gold)] hover:text-[var(--color-gold-bright)] underline-offset-4 hover:underline"
        >
          Se connecter
        </Link>
      </p>
    </form>
  );
}

function Field({
  label,
  ...props
}: {
  label: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="block font-mono text-[0.625rem] tracking-[0.18em] uppercase text-[var(--color-bone-mute)] mb-2">
        {label}
      </span>
      <input
        {...props}
        className="w-full bg-[var(--color-surface)] border border-[var(--color-hairline)] px-4 py-3 text-[var(--color-bone)] placeholder:text-[var(--color-bone-faint)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
      />
    </label>
  );
}
