"use client";

import { useEffect, useState } from "react";

const MOODS = [
  { key: "fire", emoji: "🔥", label: "À fond" },
  { key: "focused", emoji: "🎯", label: "Focus" },
  { key: "tough", emoji: "😤", label: "Dur" },
  { key: "doubt", emoji: "😕", label: "Doute" },
  { key: "tired", emoji: "😴", label: "Lessivé" },
];

export function DailyJournal({ dayNumber }: { dayNumber: number }) {
  const storageKey = `empire_journal_day_${dayNumber}`;
  const [mood, setMood] = useState<string>("");
  const [motivation, setMotivation] = useState("");
  const [friction, setFriction] = useState("");
  const [saved, setSaved] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Load
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const data = JSON.parse(raw);
        setMood(data.mood ?? "");
        setMotivation(data.motivation ?? "");
        setFriction(data.friction ?? "");
      }
    } catch {}
    setLoaded(true);
  }, [storageKey]);

  // Auto-save
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ mood, motivation, friction, savedAt: new Date().toISOString() })
      );
      setSaved(true);
      const t = setTimeout(() => setSaved(false), 2000);
      return () => clearTimeout(t);
    } catch {}
  }, [mood, motivation, friction, loaded, storageKey]);

  return (
    <div>
      <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)] flex items-center gap-3 mb-3">
        <span className="w-6 h-px bg-[var(--color-gold)]" />
        Journal du soir
        {saved && (
          <span className="ml-auto font-mono text-[0.625rem] tracking-[0.1em] text-[var(--color-sage)]">
            ✓ Sauvegardé
          </span>
        )}
      </div>
      <h2 className="font-display text-xl md:text-2xl text-[var(--color-bone)] mb-2">
        5 minutes pour consolider ta journée.
      </h2>
      <p className="text-sm text-[var(--color-bone-mute)] leading-relaxed mb-6">
        Pas un exercice obligatoire : un miroir quotidien. Mathéo le relit en début de semaine 2 pour voir ton évolution.
      </p>

      {/* Mood */}
      <div className="mb-6">
        <label className="block font-mono text-[0.625rem] tracking-[0.15em] uppercase text-[var(--color-bone-mute)] mb-3">
          Ton énergie aujourd&apos;hui
        </label>
        <div className="flex flex-wrap gap-2">
          {MOODS.map((m) => {
            const selected = mood === m.key;
            return (
              <button
                key={m.key}
                onClick={() => setMood(m.key)}
                className={`flex items-center gap-2 py-2 px-3 md:px-4 border transition-all
                  ${selected
                    ? "border-[var(--color-gold)] bg-[rgba(200,164,76,0.06)]"
                    : "border-[var(--color-hairline)] bg-[var(--color-surface)] hover:border-[var(--color-hairline-strong)]"
                  }
                `}
              >
                <span className="text-xl">{m.emoji}</span>
                <span
                  className={`font-mono text-[0.6875rem] tracking-[0.08em] uppercase ${
                    selected ? "text-[var(--color-gold)]" : "text-[var(--color-bone-mute)]"
                  }`}
                >
                  {m.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Motivation */}
      <div className="mb-5">
        <label className="block font-mono text-[0.625rem] tracking-[0.15em] uppercase text-[var(--color-bone-mute)] mb-2">
          Ce qui t&apos;a motivé aujourd&apos;hui
        </label>
        <textarea
          value={motivation}
          onChange={(e) => setMotivation(e.target.value)}
          placeholder="Une victoire, une conversation, un déclic…"
          rows={3}
          className="w-full bg-[var(--color-surface)] border border-[var(--color-hairline)] focus:border-[var(--color-gold)] outline-none p-3 text-sm text-[var(--color-bone)] placeholder:text-[var(--color-bone-faint)] leading-relaxed resize-none transition-colors"
        />
      </div>

      {/* Friction */}
      <div>
        <label className="block font-mono text-[0.625rem] tracking-[0.15em] uppercase text-[var(--color-bone-mute)] mb-2">
          Ce qui t&apos;a freiné
        </label>
        <textarea
          value={friction}
          onChange={(e) => setFriction(e.target.value)}
          placeholder="Un blocage, une peur qui est revenue, un truc que tu n'as pas fait…"
          rows={3}
          className="w-full bg-[var(--color-surface)] border border-[var(--color-hairline)] focus:border-[var(--color-gold)] outline-none p-3 text-sm text-[var(--color-bone)] placeholder:text-[var(--color-bone-faint)] leading-relaxed resize-none transition-colors"
        />
      </div>

      <p className="mt-4 font-mono text-[0.625rem] tracking-[0.05em] text-[var(--color-bone-faint)] italic">
        Stocké localement pour l&apos;instant. Sera synchronisé avec ton compte une fois le schéma Supabase exécuté.
      </p>
    </div>
  );
}
