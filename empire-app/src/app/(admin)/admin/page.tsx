import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { STAGES } from "@/lib/stages";

export const metadata = { title: "Console Admin — L'Empire" };

type MemberRow = {
  id: string;
  first_name: string | null;
  profile_type: string | null;
  current_stage: number | null;
  is_expert: boolean | null;
  joined_at: string | null;
  updated_at: string | null;
  member_number: number | null;
};

const MOCK_ROWS: MemberRow[] = [
  { id: "m1", first_name: "Eddem", profile_type: "flou", current_stage: 1, is_expert: false, joined_at: null, updated_at: null, member_number: 27 },
  { id: "m2", first_name: "Imade", profile_type: "ambitieux", current_stage: 0, is_expert: false, joined_at: null, updated_at: null, member_number: 42 },
  { id: "m3", first_name: "Rémi", profile_type: "ambitieux", current_stage: 5, is_expert: true, joined_at: null, updated_at: null, member_number: 3 },
  { id: "m4", first_name: "Yanis", profile_type: "ambitieux", current_stage: 3, is_expert: false, joined_at: null, updated_at: null, member_number: 14 },
  { id: "m5", first_name: "Alex", profile_type: "technicien", current_stage: 4, is_expert: true, joined_at: null, updated_at: null, member_number: 8 },
  { id: "m6", first_name: "Marc", profile_type: "technicien", current_stage: 3, is_expert: false, joined_at: null, updated_at: null, member_number: 19 },
  { id: "m7", first_name: "Léo", profile_type: "ambitieux", current_stage: 2, is_expert: false, joined_at: null, updated_at: null, member_number: 23 },
  { id: "m8", first_name: "Amine", profile_type: "branleur", current_stage: 1, is_expert: false, joined_at: null, updated_at: null, member_number: 35 },
  { id: "m9", first_name: "Lucas", profile_type: "technicien", current_stage: 0, is_expert: false, joined_at: null, updated_at: null, member_number: 41 },
];

const MOCK_ALERTS = [
  { type: "warn", icon: "!", title: "Eddem est bloqué à l'Étage I depuis 11 jours", desc: "Aucune connexion depuis 4 jours. Le module mindset est terminé mais l'exercice WHY n'a jamais été soumis.", cta: "Le contacter" },
  { type: "gold", icon: "★", title: "2 appels de sortie dimanche", desc: "Imade (042) et Lucas (041) terminent leur Semaine de l'Enfer. Tu dois bloquer 2 créneaux de 30 min.", cta: "Réserver les créneaux" },
  { type: "warn", icon: "!", title: "Yanis n'a pas fait d'appel depuis 6 jours", desc: "Étage III, déjà 1 vente, mais routine de prospection arrêtée depuis lundi dernier.", cta: "Lui pousser un msg" },
  { type: "gold", icon: "●", title: "Nouveau membre — Imade (042)", desc: "Profil : Ambitieux. A complété le formulaire ce matin. Semaine de l'Enfer — Jour 1.", cta: "Voir le profil" },
];

export default async function AdminDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const firstName = (user?.user_metadata?.first_name as string) ?? "Mathéo";

  let members: MemberRow[] = MOCK_ROWS;
  let usingMock = true;

  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, first_name, profile_type, current_stage, is_expert, joined_at, updated_at, member_number")
      .order("updated_at", { ascending: false });
    if (!error && data && data.length > 0) {
      members = data as MemberRow[];
      usingMock = false;
    }
  } catch {}

  const totalMembers = members.length;
  const inHellWeek = members.filter((m) => m.current_stage === 0).length;
  const experts = members.filter((m) => m.is_expert).length;

  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="border-b border-[var(--color-hairline)] py-7 md:py-10 px-4 md:px-8">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-[1fr_auto] gap-6 items-end">
          <div>
            <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)] flex items-center gap-3 mb-3 fade-up">
              <span className="w-6 h-px bg-[var(--color-gold)]" />
              Console de pilotage
            </div>
            <h1 className="font-display text-4xl md:text-6xl leading-[1] tracking-[-0.02em] text-[var(--color-bone)] mb-2 fade-up delay-1">
              Bonjour <span className="italic text-[var(--color-gold)]">{firstName}</span>.
            </h1>
            <p className="font-display italic text-[var(--color-bone-mute)] text-base fade-up delay-2">
              Voici l&apos;état de L&apos;Empire ce matin. Trois choses méritent ton attention.
            </p>
          </div>
          <div className="font-mono text-xs tracking-[0.1em] text-[var(--color-bone-mute)] text-right fade-in delay-2">
            {new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            <br />
            <strong className="font-display text-xl text-[var(--color-gold)] not-italic tracking-normal">
              {new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
            </strong>
          </div>
        </div>
      </section>

      {/* KPIs */}
      <section className="grid grid-cols-2 md:grid-cols-4 border-b border-[var(--color-hairline)]">
        <KPI label="Membres actifs" value={totalMembers.toString()} trend="↑ 03 cette semaine" />
        <KPI label="En Semaine de l'Enfer" value={String(inHellWeek).padStart(2, "0")} trend="2 sortent dimanche" trendType="neutral" />
        <KPI label="Experts" value={String(experts).padStart(2, "0")} trend="↑ 1 ce mois" />
        <KPI label="Ventes des membres" value="€81k" trendSub="/ 2026" trend="↑ €12k ce mois" />
      </section>

      {/* Alerts */}
      <section className="py-7 md:py-10 px-4 md:px-8">
        <div className="max-w-[1400px] mx-auto">
          <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)] flex items-center gap-3 mb-4 fade-up">
            <span className="w-6 h-px bg-[var(--color-gold)]" />
            Trois choses qui méritent ton attention
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {MOCK_ALERTS.map((a, i) => (
              <div
                key={i}
                className={`flex items-start gap-4 p-5 bg-[var(--color-surface)] border border-[var(--color-hairline)] border-l-[3px] fade-up
                  ${a.type === "warn" ? "border-l-[var(--color-rust)]" : "border-l-[var(--color-gold)]"}`}
                style={{ animationDelay: `${0.2 + i * 0.05}s` }}
              >
                <div className={`w-8 h-8 rounded-full bg-[var(--color-surface-2)] grid place-items-center flex-shrink-0 font-display text-base
                  ${a.type === "warn" ? "text-[var(--color-rust)]" : "text-[var(--color-gold)]"}`}
                >
                  {a.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-[var(--color-bone)] mb-1.5">{a.title}</div>
                  <p className="text-xs text-[var(--color-bone-mute)] leading-relaxed">{a.desc}</p>
                </div>
                <button className="font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-[var(--color-gold)] border border-[var(--color-gold)] py-2 px-3 whitespace-nowrap hover:bg-[var(--color-gold)] hover:text-[var(--color-ink)] transition-all">
                  {a.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Members table */}
      <section className="py-7 md:py-10 px-4 md:px-8 border-t border-[var(--color-hairline)]">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div>
              <div className="font-mono text-[0.6875rem] tracking-[0.2em] uppercase text-[var(--color-gold)]">
                Tous les membres
              </div>
              <h2 className="font-display text-2xl md:text-3xl text-[var(--color-bone)] mt-2">
                Vue d&apos;ensemble — {totalMembers} personne{totalMembers > 1 ? "s" : ""}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Tous", "Actifs", "Enfer", "Bloqués", "Experts"].map((f, i) => (
                <button
                  key={f}
                  className={`font-mono text-[0.6875rem] tracking-[0.1em] uppercase py-2 px-3 border transition-all
                    ${i === 0
                      ? "border-[var(--color-gold)] text-[var(--color-gold)] bg-[rgba(200,164,76,0.05)]"
                      : "border-[var(--color-hairline)] text-[var(--color-bone-mute)] hover:text-[var(--color-bone)]"
                    }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {usingMock && (
            <div className="mb-5 p-4 border border-[rgba(200,164,76,0.2)] bg-[rgba(200,164,76,0.04)] text-xs text-[var(--color-bone-dim)] font-mono tracking-wide">
              ⓘ Données de démo — lance <code className="text-[var(--color-gold)]">supabase/schema.sql</code> pour les vraies données.
            </div>
          )}

          <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)]">
            <div className="hidden md:grid grid-cols-[50px_1.6fr_1.2fr_1.2fr_0.8fr_100px_80px] px-5 py-3 border-b border-[var(--color-hairline-strong)] bg-[var(--color-ink-2)] font-mono text-[0.625rem] tracking-[0.15em] uppercase text-[var(--color-bone-mute)]">
              <div>N°</div>
              <div>Membre</div>
              <div>Étage</div>
              <div>Profil</div>
              <div>Dern. activité</div>
              <div className="text-center">Statut</div>
              <div></div>
            </div>

            {members.map((m) => {
              const stage = STAGES.find((s) => s.number === m.current_stage);
              const stageLabel =
                m.current_stage === 0 ? "Enfer" : stage ? `Étage ${stage.numeral}` : "—";
              const progress = m.current_stage === 0 ? 14 : 50;

              return (
                <div
                  key={m.id}
                  className="grid md:grid-cols-[50px_1.6fr_1.2fr_1.2fr_0.8fr_100px_80px] grid-cols-[1fr_auto] gap-3 md:gap-0 px-4 md:px-5 py-4 border-b border-[var(--color-hairline)] last:border-b-0 hover:bg-[var(--color-surface-2)] cursor-pointer transition-colors"
                >
                  <div className="font-mono text-xs text-[var(--color-bone-mute)] hidden md:block">
                    {String(m.member_number ?? 0).padStart(3, "0")}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[var(--color-surface-3)] border border-[var(--color-hairline-strong)] grid place-items-center font-display text-sm text-[var(--color-gold)] flex-shrink-0">
                      {m.first_name?.charAt(0).toUpperCase() ?? "?"}
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-[var(--color-bone)]">
                        {m.first_name ?? "Sans nom"}
                      </div>
                      <div className="font-mono text-[0.625rem] text-[var(--color-bone-mute)]">
                        N° {String(m.member_number ?? 0).padStart(3, "0")}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="font-display text-base text-[var(--color-bone)]">{stageLabel}</span>
                    <span className="h-[2px] bg-[var(--color-hairline)] w-24 relative">
                      <span className="absolute inset-y-0 left-0 bg-[var(--color-gold)]" style={{ width: `${progress}%` }} />
                    </span>
                  </div>
                  <div>
                    <span className={`font-mono text-[0.625rem] tracking-[0.1em] uppercase py-1 px-2 border inline-block ${
                      m.is_expert
                        ? "border-[var(--color-gold)] text-[var(--color-gold)]"
                        : "border-[var(--color-hairline)] text-[var(--color-bone-dim)]"
                    }`}>
                      {m.is_expert ? "Expert" : (m.profile_type ?? "flou")}
                    </span>
                  </div>
                  <div className="font-mono text-xs text-[var(--color-bone-mute)] hidden md:block">
                    il y a 2h
                  </div>
                  <div className="hidden md:flex justify-center">
                    <span className="font-mono text-[0.625rem] tracking-[0.1em] uppercase py-1 px-2 border border-[var(--color-sage-dim)] text-[var(--color-sage)]">
                      Actif
                    </span>
                  </div>
                  <div className="text-right">
                    <Link href={`/admin/members/${m.id}`} className="font-mono text-[0.6875rem] text-[var(--color-gold)] hover:underline">
                      Ouvrir →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

function KPI({
  label,
  value,
  trend,
  trendType = "good",
  trendSub,
}: {
  label: string;
  value: string;
  trend: string;
  trendType?: "good" | "neutral" | "warn";
  trendSub?: string;
}) {
  const trendColor =
    trendType === "warn"
      ? "text-[var(--color-rust)]"
      : trendType === "neutral"
        ? "text-[var(--color-bone-mute)]"
        : "text-[var(--color-sage)]";

  return (
    <div className="p-5 md:p-6 border-r border-[var(--color-hairline)] last:border-r-0 fade-up">
      <div className="font-mono text-[0.625rem] tracking-[0.15em] uppercase text-[var(--color-bone-mute)] mb-3">
        {label}
      </div>
      <div className="font-display text-3xl md:text-[2.75rem] leading-none text-[var(--color-bone)] mb-2">
        {value}
        {trendSub && <span className="text-[0.5em] text-[var(--color-bone-mute)]"> {trendSub}</span>}
      </div>
      <div className={`font-mono text-[0.6875rem] tracking-[0.05em] ${trendColor}`}>
        {trend}
      </div>
    </div>
  );
}
