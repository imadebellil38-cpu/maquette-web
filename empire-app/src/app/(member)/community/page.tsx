import { createClient } from "@/lib/supabase/server";
import { MemberCard } from "@/components/MemberCard";

export const metadata = { title: "Les Bâtisseurs — L'Empire" };

// Fallback members when DB is empty or schema not yet run
const MOCK_MEMBERS = [
  {
    id: "m1",
    first_name: "Rémi",
    member_number: 3,
    joined_months_ago: 4,
    is_expert: true,
    profile_type: "ambitieux",
    current_stage: 5,
    bio: "SMMA spécialisé restauration. Closing à 2400€ il y a deux semaines après une étude de marché bien posée. Disponible pour mentorer.",
    stats: { sales: 12, streak: 87, rank: "EMP." },
  },
  {
    id: "m2",
    first_name: "Alex",
    member_number: 8,
    joined_months_ago: 3,
    is_expert: true,
    profile_type: "technicien",
    current_stage: 4,
    bio: "Création de SAS sur mesure pour PME. Premier client à 1500€ après 6 semaines. Construit en ce moment son outil n°2.",
    stats: { sales: 4, streak: 61, rank: "GÉN." },
  },
  {
    id: "m3",
    first_name: "Yanis",
    member_number: 14,
    joined_months_ago: 2,
    is_expert: false,
    profile_type: "ambitieux",
    current_stage: 3,
    bio: "Cible le marché du divertissement japonais (anime, manga). Travaille sur une offre de gestion de réseaux sociaux.",
    stats: { sales: 1, streak: 22, rank: "GUE." },
  },
  {
    id: "m4",
    first_name: "Marc",
    member_number: 19,
    joined_months_ago: 2,
    is_expert: false,
    profile_type: "technicien",
    current_stage: 3,
    bio: "Pubs Meta pour boutiques e-commerce. Sait déjà coder. Premier rendez-vous client la semaine prochaine.",
    stats: { sales: 0, streak: 15, rank: "SOL." },
  },
  {
    id: "m5",
    first_name: "Léo",
    member_number: 23,
    joined_months_ago: 1,
    is_expert: false,
    profile_type: "ambitieux",
    current_stage: 2,
    bio: "Consulting business pour artisans locaux. WHY validé. Construit son offre signature en ce moment.",
    stats: { sales: 0, streak: 19, rank: "SOL." },
  },
  {
    id: "m6",
    first_name: "Eddem",
    member_number: 27,
    joined_months_ago: 1,
    is_expert: false,
    profile_type: "flou",
    current_stage: 1,
    bio: "Désco. Cherche encore son why mais y travaille à fond. La routine commence à être en place.",
    stats: { sales: 0, streak: 11, rank: "REC." },
  },
];

type MemberRow = {
  id: string;
  first_name: string | null;
  member_number: number | null;
  is_expert: boolean | null;
  profile_type: string | null;
  current_stage: number | null;
  bio: string | null;
  joined_at: string | null;
};

export default async function CommunityPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Try to fetch real members from DB — fallback to mock if schema not yet loaded
  let members: MemberRow[] = [];
  let usingMock = false;

  try {
    const { data, error } = await supabase
      .from("profiles")
      .select(
        "id, first_name, member_number, is_expert, profile_type, current_stage, bio, joined_at"
      )
      .order("current_stage", { ascending: false });

    if (error || !data || data.length === 0) {
      usingMock = true;
    } else {
      members = data;
    }
  } catch {
    usingMock = true;
  }

  // Stats
  const totalMembers = usingMock ? 42 : members.length;
  const expertCount = usingMock
    ? 7
    : members.filter((m) => m.is_expert).length;

  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="border-b border-[var(--color-hairline)] py-8 md:py-12 px-4 md:px-8">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-[1fr_auto] gap-6 md:gap-8 items-end">
          <div>
            <div className="font-mono text-[0.6875rem] tracking-[0.22em] uppercase text-[var(--color-gold)] flex items-center gap-3 mb-4 fade-up">
              <span className="w-7 h-px bg-[var(--color-gold)]" />
              Le réseau
            </div>
            <h1 className="font-display text-4xl md:text-6xl leading-[1] tracking-[-0.025em] text-[var(--color-bone)] mb-4 fade-up delay-1">
              Les <span className="italic text-[var(--color-gold)]">Bâtisseurs</span>
              <br />de l&apos;Empire.
            </h1>
            <p className="font-display italic text-base md:text-lg text-[var(--color-bone-dim)] max-w-lg fade-up delay-2">
              Vous n&apos;êtes pas seul à monter les étages. Voici ceux qui marchent à côté de vous, ou quelques pas devant.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-6 md:gap-8 text-right">
            <Stat value={totalMembers.toString()} label="Membres actifs" delay={2} />
            <Stat value={expertCount.toString()} label="Experts" delay={3} />
            <Stat value="€81k" label="Vendus en 2026" delay={3} />
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="border-b border-[var(--color-hairline)] px-4 md:px-8">
        <div className="max-w-[1400px] mx-auto flex items-center gap-2 md:gap-3 py-4 overflow-x-auto">
          {["Tous", "Enfer", "Étage I", "Étage II", "Étage III", "Étage IV", "Experts", "Ambitieux", "Technicien", "Flou"].map(
            (f, i) => (
              <button
                key={f}
                className={`font-mono text-[0.6875rem] tracking-[0.12em] uppercase py-2 px-3 md:px-4 border whitespace-nowrap transition-all
                  ${i === 0
                    ? "border-[var(--color-gold)] text-[var(--color-gold)] bg-[rgba(200,164,76,0.05)]"
                    : "border-[var(--color-hairline)] text-[var(--color-bone-mute)] hover:text-[var(--color-bone)] hover:border-[var(--color-hairline-strong)]"
                  }`}
              >
                {f}
              </button>
            )
          )}
        </div>
      </div>

      {/* Members grid */}
      <section className="px-4 md:px-8 py-8 md:py-12">
        <div className="max-w-[1400px] mx-auto">
          {usingMock && (
            <div className="mb-6 p-4 border border-[rgba(200,164,76,0.2)] bg-[rgba(200,164,76,0.04)] text-xs text-[var(--color-bone-dim)] font-mono tracking-wide">
              ⓘ Données de démo — la table <code className="text-[var(--color-gold)]">profiles</code> n&apos;est pas encore créée dans Supabase. Lance le fichier <code className="text-[var(--color-gold)]">supabase/schema.sql</code> pour voir les vrais membres.
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {usingMock
              ? MOCK_MEMBERS.map((m, i) => (
                  <MemberCard
                    key={m.id}
                    firstName={m.first_name}
                    memberNumber={m.member_number}
                    joinedLabel={`entré il y a ${m.joined_months_ago} mois`}
                    isExpert={m.is_expert}
                    profileType={m.profile_type}
                    currentStage={m.current_stage}
                    bio={m.bio}
                    sales={m.stats.sales}
                    streak={m.stats.streak}
                    rank={m.stats.rank}
                    delay={i}
                  />
                ))
              : members.map((m, i) => (
                  <MemberCard
                    key={m.id}
                    firstName={m.first_name ?? "Membre"}
                    memberNumber={m.member_number ?? 0}
                    joinedLabel={formatJoined(m.joined_at)}
                    isExpert={m.is_expert ?? false}
                    profileType={m.profile_type ?? "flou"}
                    currentStage={m.current_stage ?? 0}
                    bio={m.bio ?? ""}
                    sales={0}
                    streak={0}
                    rank="REC."
                    isCurrentUser={m.id === user?.id}
                    delay={i}
                  />
                ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function Stat({ value, label, delay }: { value: string; label: string; delay: number }) {
  return (
    <div className={`fade-up delay-${delay}`}>
      <div className="font-display text-2xl md:text-[2.75rem] leading-none text-[var(--color-gold)]">
        {value}
      </div>
      <div className="font-mono text-[0.5625rem] md:text-[0.6875rem] tracking-[0.12em] uppercase text-[var(--color-bone-mute)] mt-2">
        {label}
      </div>
    </div>
  );
}

function formatJoined(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  const days = Math.floor((Date.now() - d.getTime()) / 86400000);
  if (days === 0) return "aujourd'hui";
  if (days === 1) return "hier";
  if (days < 7) return `il y a ${days} jours`;
  if (days < 30) return `il y a ${Math.floor(days / 7)} sem.`;
  return `il y a ${Math.floor(days / 30)} mois`;
}
