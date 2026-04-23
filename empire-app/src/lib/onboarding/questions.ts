/**
 * L'Empire — Questionnaire d'entrée
 * Fidèle au questionnaire-entree-accompagnement-V2.pdf de Mathéo.
 *
 * Structure : 15 parties × N pages × 1-N champs par page.
 * UX : on regroupe les questions proches sur une même page pour
 * éviter de fragmenter 80 questions en 80 écrans.
 */

export type ProfileType = "flou" | "ambitieux" | "technicien" | "branleur";

export type AxisScores = {
  clarity: number;
  competence: number;
  action: number;
  method: number;
};

type BaseField = {
  key: string;
  label: string;
  helper?: string;
  required?: boolean;
};

export type RadioField = BaseField & {
  type: "radio";
  options: { key: string; text: string; scores?: Partial<AxisScores> }[];
};

export type CheckboxField = BaseField & {
  type: "checkbox";
  options: { key: string; text: string }[];
  min?: number;
  max?: number;
};

export type TextField = BaseField & {
  type: "text" | "textarea";
  placeholder?: string;
  maxLength?: number;
  minLength?: number;
};

export type ScaleField = BaseField & {
  type: "scale";
  min: number;
  max: number;
  minLabel?: string;
  maxLabel?: string;
};

export type Field = RadioField | CheckboxField | TextField | ScaleField;

export type Page = {
  heading?: string;    // optional heading for the page (when grouping)
  fields: Field[];
};

export type Theme = {
  number: number;
  slug: string;
  title: string;
  intro?: string;
  transition?: string;
  pages: Page[];
};

// ============================================================
// LES 15 PARTIES
// ============================================================

export const ONBOARDING_THEMES: Theme[] = [
  // --- PARTIE 1 — QUI ES-TU ? ---
  {
    number: 1,
    slug: "who",
    title: "Qui es-tu ?",
    pages: [
      {
        heading: "Infos de base",
        fields: [
          { key: "full_name_age", type: "text", label: "Prénom, nom, âge", required: true, placeholder: "Ex : Imade Bellil, 24" },
          { key: "city_country", type: "text", label: "Ville / pays de résidence", required: true },
        ],
      },
      {
        heading: "Ta situation",
        fields: [
          {
            key: "situation",
            type: "radio",
            label: "Quelle est ta situation actuelle ?",
            required: true,
            options: [
              { key: "lycee", text: "Lycéen", scores: { action: 2 } },
              { key: "etudiant", text: "Étudiant", scores: { action: 1 } },
              { key: "alternant", text: "Alternant", scores: { clarity: 1, action: 1, method: 1 } },
              { key: "salarie", text: "Salarié", scores: { clarity: 1, method: 1 } },
              { key: "freelance", text: "Auto-entrepreneur / freelance", scores: { clarity: 2, competence: 2, action: 1 } },
              { key: "sans", text: "Sans activité professionnelle", scores: { action: 2 } },
              { key: "autre", text: "Autre" },
            ],
          },
          { key: "situation_detail", type: "text", label: "Précise (filière + année, domaine, poste, etc.)", helper: "Optionnel." },
          { key: "logement", type: "text", label: "Ta situation de logement", helper: "Seul, en coloc, chez tes parents, en couple…", required: true },
        ],
      },
      {
        heading: "Comment te joindre",
        fields: [
          { key: "contact", type: "text", label: "Contact principal (numéro + plateforme)", helper: "WhatsApp, Telegram, autre.", required: true },
          { key: "discord", type: "text", label: "Ton pseudo Discord", required: true },
          { key: "instagram", type: "text", label: "Lien vers ton Instagram ou réseau principal", required: true },
        ],
      },
    ],
  },

  // --- PARTIE 2 — SITUATION FINANCIÈRE ---
  {
    number: 2,
    slug: "money",
    title: "Ta situation financière actuelle",
    pages: [
      {
        fields: [
          {
            key: "current_income",
            type: "radio",
            label: "Quel est ton niveau de revenus actuel (toutes sources confondues) ?",
            required: true,
            options: [
              { key: "0", text: "0 €/mois" },
              { key: "1-500", text: "1 – 500 €/mois" },
              { key: "500-1000", text: "500 – 1 000 €/mois", scores: { action: 1 } },
              { key: "1000-2000", text: "1 000 – 2 000 €/mois", scores: { action: 2, competence: 1 } },
              { key: "2000+", text: "+ de 2 000 €/mois", scores: { action: 3, competence: 2 } },
            ],
          },
        ],
      },
      {
        heading: "Tes sources de revenus",
        fields: [
          { key: "income_sources", type: "textarea", label: "Quelles sont tes sources de revenus actuelles ?", helper: "Job étudiant, alternance, freelance, business existant, aides, famille…", required: true },
          { key: "business_income", type: "textarea", label: "Si tu génères déjà des revenus avec un business — combien par mois en moyenne et depuis combien de temps ?" },
        ],
      },
      {
        heading: "Les 3 000 €",
        fields: [
          { key: "financing", type: "textarea", label: "Comment as-tu financé cet accompagnement ?", helper: "Économies, aide familiale, crédit, revenus personnels, paiement en plusieurs fois.", required: true },
          { key: "money_meaning", type: "textarea", label: "Qu'est-ce que ces 3 000 € représentent pour toi ?", helper: "Beaucoup, un investissement réfléchi, un pari, rien de spécial…", required: true, minLength: 20 },
        ],
      },
    ],
  },

  // --- PARTIE 3 — TON PROJET ---
  {
    number: 3,
    slug: "project",
    title: "Ton projet",
    pages: [
      {
        fields: [
          {
            key: "project_level",
            type: "radio",
            label: "Où en es-tu aujourd'hui ?",
            required: true,
            options: [
              { key: "N0", text: "Niveau 0 — Je n'ai aucune idée de business, je pars de zéro" },
              { key: "N1", text: "Niveau 1 — J'ai une idée mais je n'ai encore rien lancé", scores: { clarity: 1 } },
              { key: "N2", text: "Niveau 2 — J'ai commencé à bosser dessus mais pas encore de revenus", scores: { clarity: 2, action: 1 } },
              { key: "N3", text: "Niveau 3 — J'ai déjà un business / une activité qui génère des revenus", scores: { clarity: 3, action: 2, competence: 2 } },
            ],
          },
        ],
      },
      {
        heading: "Décris ton projet (ou ton attirance)",
        fields: [
          { key: "project_description", type: "textarea", label: "Si tu as déjà une idée ou un business — décris-le en quelques lignes", helper: "Offre, cible, canal de vente, etc." },
          { key: "project_attraction", type: "textarea", label: "Si tu n'as PAS encore d'idée — vers quoi tu te sens attiré ?", helper: "Un domaine, un type de business, un modèle que tu admires…" },
        ],
      },
      {
        fields: [
          { key: "passion", type: "textarea", label: "Qu'est-ce qui te passionne profondément ? Qu'est-ce que tu pourrais faire pendant des heures sans voir le temps passer ?", required: true, minLength: 30 },
        ],
      },
      {
        heading: "Ton passé entrepreneurial",
        fields: [
          {
            key: "past_attempts",
            type: "radio",
            label: "As-tu déjà essayé de lancer un projet ou un business par le passé ?",
            required: true,
            options: [
              { key: "no", text: "Non, c'est ma première fois" },
              { key: "yes", text: "Oui" },
            ],
          },
          { key: "past_attempts_detail", type: "textarea", label: "Si oui, décris brièvement (quoi + pourquoi arrêté)" },
          { key: "legal_status", type: "text", label: "As-tu un statut juridique ?", helper: "Auto-entrepreneur, société, rien pour l'instant.", required: true },
        ],
      },
    ],
  },

  // --- PARTIE 4 — TON TEMPS & TA CHARGE ---
  {
    number: 4,
    slug: "time",
    title: "Ton temps & ta charge réelle",
    intro: "Sois honnête ici. Si tu te surestimes, c'est toi qui en payes le prix.",
    pages: [
      {
        fields: [
          { key: "week_schedule", type: "textarea", label: "Décris une semaine type pour toi — jour par jour si possible", helper: "Cours, boulot, trajets, obligations fixes.", required: true, minLength: 50 },
        ],
      },
      {
        heading: "Ton temps disponible",
        fields: [
          {
            key: "weekly_hours",
            type: "radio",
            label: "Combien d'heures par semaine peux-tu réellement consacrer à ton side business ?",
            required: true,
            options: [
              { key: "-5", text: "Moins de 5h", scores: { action: 0 } },
              { key: "5-10", text: "5 – 10h", scores: { action: 1 } },
              { key: "10-15", text: "10 – 15h", scores: { action: 2, method: 1 } },
              { key: "15-20", text: "15 – 20h", scores: { action: 3, method: 2 } },
              { key: "20+", text: "+ de 20h", scores: { action: 3, method: 2 } },
            ],
          },
          { key: "available_slots", type: "textarea", label: "Quels sont tes créneaux disponibles dans la semaine ?", helper: "Ex : lundi et mercredi soir, samedi matin…", required: true },
          { key: "availability_changes", type: "textarea", label: "As-tu des périodes dans les 6 prochains mois où ta disponibilité va changer ?", helper: "Examens, stage, vacances, déménagement, job saisonnier…" },
        ],
      },
      {
        fields: [
          {
            key: "absorb",
            type: "radio",
            label: "Quelle charge de travail supplémentaire es-tu prêt à absorber ?",
            required: true,
            options: [
              { key: "light", text: "Légère — je veux avancer mais sans me cramer", scores: { action: 1 } },
              { key: "medium", text: "Modérée — je suis prêt à bosser sérieusement", scores: { action: 2 } },
              { key: "intense", text: "Intense — je veux tout donner pendant 6 mois", scores: { action: 3, method: 1 } },
              { key: "all-in", text: "All-in — je suis prêt à sacrifier du confort et du social", scores: { action: 3, method: 2 } },
            ],
          },
        ],
      },
    ],
  },

  // --- PARTIE 5 — OBJECTIFS ---
  {
    number: 5,
    slug: "objectives",
    title: "Tes objectifs concrets (6 mois)",
    pages: [
      {
        fields: [
          { key: "objective_1", type: "textarea", label: "Quel est TON objectif n°1 à la fin de ces 6 mois ?", helper: "Une phrase, le plus précis possible.", required: true, minLength: 20 },
        ],
      },
      {
        heading: "Tes objectifs de revenus",
        fields: [
          { key: "revenue_6m", type: "text", label: "Revenu mensuel visé à 6 mois", placeholder: "Ex : 2000€/mois", required: true },
          { key: "revenue_12m", type: "text", label: "Revenu mensuel visé à 12 mois", placeholder: "Ex : 5000€/mois", required: true },
        ],
      },
      {
        heading: "Au-delà de l'argent",
        fields: [
          { key: "non_money_goal", type: "textarea", label: "En dehors de l'argent — quel résultat te rendrait fier de toi ?", required: true, minLength: 20 },
          { key: "in_6m_i_want", type: "textarea", label: "Complète cette phrase : « Dans 6 mois, je veux pouvoir dire que… »", required: true, minLength: 20 },
        ],
      },
      {
        fields: [
          { key: "loss_if_nothing", type: "textarea", label: "Qu'est-ce que tu perds si dans 6 mois rien n'a changé ?", helper: "Qu'est-ce qui est en jeu pour toi ?", required: true, minLength: 30 },
        ],
      },
    ],
  },

  // --- PARTIE 6 — MENTAL ---
  {
    number: 6,
    slug: "mindset",
    title: "Ton mental & ton état d'esprit",
    pages: [
      {
        heading: "Tes freins internes",
        fields: [
          { key: "weakness", type: "textarea", label: "Ton plus gros point faible actuel qui pourrait freiner ta progression", required: true, minLength: 20 },
          { key: "fear", type: "textarea", label: "Ta plus grande peur par rapport à ce projet", required: true, minLength: 20 },
        ],
      },
      {
        fields: [
          {
            key: "obstacle_reaction",
            type: "radio",
            label: "Quand tu fais face à un obstacle ou un échec, quelle est ta réaction habituelle ?",
            required: true,
            options: [
              { key: "quit", text: "J'abandonne assez vite", scores: { action: 0 } },
              { key: "pause", text: "Je me décourage puis je reprends après un temps", scores: { action: 1, method: 1 } },
              { key: "solve", text: "Je cherche une solution et je continue", scores: { action: 2, method: 2 } },
              { key: "push", text: "Je fonce encore plus fort", scores: { action: 3, method: 1 } },
            ],
          },
        ],
      },
      {
        heading: "Procrastination & entourage",
        fields: [
          { key: "procrastination", type: "textarea", label: "Qu'est-ce qui te fait le plus procrastiner en général ?", required: true, minLength: 20 },
          { key: "doubters", type: "textarea", label: "Y a-t-il des personnes dans ton entourage qui doutent de ton projet ? Comment tu gères ça ?", required: true },
        ],
      },
      {
        fields: [
          {
            key: "confidence",
            type: "scale",
            label: "Sur une échelle de 1 à 10, à quel point tu crois en ta capacité à réussir ce projet ?",
            min: 1,
            max: 10,
            minLabel: "Aucune confiance",
            maxLabel: "Totale",
            required: true,
          },
        ],
      },
      {
        fields: [
          {
            key: "real_why",
            type: "textarea",
            label: "Qu'est-ce qui te motive VRAIMENT au fond ?",
            helper: "Pas la réponse propre — la vraie raison. Prouver quelque chose, liberté, quitter un mode de vie, aider ta famille, ne plus dépendre de personne…",
            required: true,
            minLength: 50,
          },
        ],
      },
    ],
  },

  // --- PARTIE 7 — ÉNERGIE ---
  {
    number: 7,
    slug: "energy",
    title: "Ton énergie & ton hygiène de vie",
    intro: "Le business, c'est un sport d'endurance. Si ta base physique ne suit pas, ton mental lâchera.",
    pages: [
      {
        heading: "Sommeil, sport, alimentation",
        fields: [
          { key: "sleep", type: "text", label: "En moyenne, combien d'heures tu dors par nuit ?", placeholder: "Ex : 7h", required: true },
          { key: "sport", type: "textarea", label: "Est-ce que tu fais du sport ou une activité physique régulière ?", helper: "Quoi et à quelle fréquence.", required: true },
          { key: "diet", type: "textarea", label: "Comment tu évalues ton alimentation actuelle ?", helper: "Équilibrée, chaotique, fast-food régulier, je mange quand j'y pense…", required: true },
        ],
      },
      {
        fields: [
          { key: "substances", type: "textarea", label: "Consommes-tu régulièrement des substances qui impactent ton énergie ?", helper: "Alcool, cannabis, tabac, écrans excessifs, autre — pas de jugement, état des lieux honnête.", required: true },
        ],
      },
      {
        fields: [
          {
            key: "energy_level",
            type: "radio",
            label: "En ce moment, comment tu évalues ton niveau d'énergie au quotidien ?",
            required: true,
            options: [
              { key: "low", text: "Très bas — je suis souvent épuisé", scores: { action: 0 } },
              { key: "var", text: "Variable — ça dépend des jours", scores: { action: 1 } },
              { key: "ok", text: "Correct — j'ai l'énergie pour fonctionner", scores: { action: 2, method: 1 } },
              { key: "high", text: "Élevé — je me sens en forme et motivé", scores: { action: 3, method: 2 } },
            ],
          },
        ],
      },
    ],
  },

  // --- PARTIE 8 — COMPÉTENCES ---
  {
    number: 8,
    slug: "skills",
    title: "Tes compétences & ressources",
    pages: [
      {
        heading: "Tes compétences",
        fields: [
          { key: "current_skills", type: "textarea", label: "Quelles compétences as-tu déjà qui pourraient servir ton business ?", helper: "Création de contenu, vente, communication, technique, design, montage vidéo, rédaction…", required: true, minLength: 30 },
          { key: "missing_skills", type: "textarea", label: "Quelles compétences te manquent le plus aujourd'hui selon toi ?", required: true, minLength: 20 },
        ],
      },
      {
        heading: "Outils & audience",
        fields: [
          { key: "tools_mastered", type: "textarea", label: "Quels outils ou plateformes tu maîtrises déjà ?", helper: "Canva, Notion, Stripe, Shopify, réseaux sociaux spécifiques, montage…", required: true },
          { key: "audience", type: "textarea", label: "As-tu déjà une audience en ligne ? Si oui, sur quelle(s) plateforme(s) et combien de followers ?", required: true },
        ],
      },
      {
        fields: [
          {
            key: "public_comfort",
            type: "radio",
            label: "Es-tu à l'aise avec l'idée de te montrer publiquement ?",
            helper: "Créer du contenu, parler en caméra, publier sur les réseaux.",
            required: true,
            options: [
              { key: "block", text: "Pas du tout — ça me bloque complètement", scores: { competence: 0 } },
              { key: "willing", text: "Pas encore — mais je suis prêt à m'y mettre", scores: { competence: 1, action: 2 } },
              { key: "doing", text: "Moyennement — je le fais mais c'est pas naturel", scores: { competence: 2, action: 2 } },
              { key: "comfortable", text: "Oui — je suis à l'aise avec ça", scores: { competence: 3, action: 2 } },
            ],
          },
        ],
      },
    ],
  },

  // --- PARTIE 9 — APPRENTISSAGE ---
  {
    number: 9,
    slug: "learning",
    title: "Comment tu apprends & ce qui t'inspire",
    pages: [
      {
        fields: [
          {
            key: "learning_style",
            type: "radio",
            label: "Comment tu apprends le mieux ?",
            required: true,
            options: [
              { key: "video", text: "En regardant des vidéos / contenus", scores: { method: 1 } },
              { key: "read", text: "En lisant", scores: { method: 1 } },
              { key: "talk", text: "En échangeant avec quelqu'un", scores: { method: 2, action: 1 } },
              { key: "do", text: "En faisant directement (apprendre par l'action)", scores: { action: 3, method: 2 } },
              { key: "mix", text: "Un mix" },
            ],
          },
        ],
      },
      {
        heading: "Tes inspirations",
        fields: [
          { key: "inspirations", type: "textarea", label: "Quels créateurs, entrepreneurs ou personnalités tu suis et qui t'inspirent ?", helper: "YouTube, Instagram, podcasts, livres… cite 3 à 5 noms.", required: true, minLength: 20 },
          { key: "last_content", type: "textarea", label: "Quel est le dernier livre, podcast ou formation que tu as consommé sur le business ou le développement personnel ?", required: true },
        ],
      },
      {
        heading: "Ton historique formation",
        fields: [
          {
            key: "past_coaching",
            type: "radio",
            label: "As-tu déjà investi dans une formation, un coaching ou un accompagnement avant celui-ci ?",
            required: true,
            options: [
              { key: "first", text: "Non, c'est la première fois" },
              { key: "yes", text: "Oui" },
            ],
          },
          { key: "past_coaching_detail", type: "textarea", label: "Si oui, lequel, combien payé, et ce que tu en as retiré" },
        ],
      },
      {
        fields: [
          {
            key: "finished_formations",
            type: "radio",
            label: "Si tu as déjà acheté des formations — est-ce que tu les as terminées et appliquées ?",
            required: true,
            options: [
              { key: "all", text: "Oui, toutes", scores: { action: 3, method: 3 } },
              { key: "some", text: "Certaines oui, d'autres non", scores: { action: 2, method: 1 } },
              { key: "none", text: "Non, j'ai tendance à acheter sans finir" },
              { key: "na", text: "Non applicable" },
            ],
          },
        ],
      },
    ],
  },

  // --- PARTIE 10 — ATTENTES ---
  {
    number: 10,
    slug: "expectations",
    title: "Tes attentes vis-à-vis de l'accompagnement",
    pages: [
      {
        heading: "Ce que tu attends",
        fields: [
          { key: "expectations", type: "textarea", label: "Qu'est-ce que tu attends concrètement de cet accompagnement ?", helper: "Tes 3 attentes principales.", required: true, minLength: 50 },
          { key: "not_for_you", type: "textarea", label: "Qu'est-ce que tu sais que cet accompagnement ne fera PAS à ta place ?", helper: "Je veux voir que tu as compris le principe.", required: true, minLength: 30 },
        ],
      },
      {
        heading: "Type de soutien",
        fields: [
          {
            key: "support_type",
            type: "radio",
            label: "Quel type de soutien est le plus important pour toi ?",
            required: true,
            options: [
              { key: "frame", text: "Un cadre et une structure claire", scores: { method: 2 } },
              { key: "push", text: "Quelqu'un qui me pousse et me challenge", scores: { action: 2 } },
              { key: "technical", text: "Des réponses techniques et stratégiques", scores: { competence: 2 } },
              { key: "moral", text: "Un soutien moral et mental" },
              { key: "autre", text: "Autre" },
            ],
          },
          { key: "tone_preference", type: "text", label: "Préfères-tu qu'on soit direct et cash avec toi, ou plutôt doux et progressif ?", required: true },
        ],
      },
      {
        fields: [
          { key: "priority_block", type: "textarea", label: "Y a-t-il un sujet ou un blocage spécifique sur lequel tu as besoin d'aide EN PRIORITÉ dès le premier mois ?", required: true, minLength: 20 },
        ],
      },
    ],
  },

  // --- PARTIE 11 — ENGAGEMENT ---
  {
    number: 11,
    slug: "engagement",
    title: "Ton engagement",
    intro: "La partie la plus importante. Ce que tu écris ici, c'est un contrat avec toi-même. Je te le ressortirai le jour où tu voudras lâcher.",
    pages: [
      {
        fields: [
          { key: "engagement_reason", type: "textarea", label: "Pourquoi tu fais ça ? Pourquoi maintenant ? Qu'est-ce qui s'est passé pour que tu décides d'agir ?", required: true, minLength: 50 },
        ],
      },
      {
        heading: "Ton sacrifice",
        fields: [
          { key: "engagement_sacrifice", type: "textarea", label: "Qu'est-ce que tu es prêt à sacrifier pendant les 6 prochains mois ?", helper: "Soirées, scroll, confort, certaines relations, sommeil, excuses…", required: true, minLength: 30 },
          { key: "engagement_fallback", type: "textarea", label: "Si dans 3 semaines tu n'as plus la motivation — qu'est-ce qui doit te faire continuer ?", helper: "Écris ce que tu veux te relire dans les moments difficiles.", required: true, minLength: 30 },
        ],
      },
      {
        fields: [
          { key: "engagement_commit_to_self", type: "textarea", label: "Complète cette phrase : « Je m'engage envers moi-même à… »", required: true, minLength: 20 },
        ],
      },
      {
        fields: [
          {
            key: "engagement_pact",
            type: "checkbox",
            label: "Je m'engage à respecter les points suivants pendant 6 mois :",
            required: true,
            min: 7,
            options: [
              { key: "attend_calls", text: "Être présent à chaque appel (groupe et individuel), ou prévenir à l'avance" },
              { key: "do_exercises", text: "Faire les exercices et missions demandés chaque semaine" },
              { key: "communicate", text: "Communiquer honnêtement quand je bloque, plutôt que disparaître en silence" },
              { key: "apply_first", text: "Appliquer avant de juger, même si ça sort de ma zone de confort" },
              { key: "give_best", text: "Donner le meilleur de moi-même, pas le minimum" },
              { key: "ask_questions", text: "Poser mes questions sur le Discord ou en appel, pas les garder pour moi" },
              { key: "no_excuses", text: "Ne pas chercher d'excuses mais des solutions" },
            ],
          },
        ],
      },
      {
        fields: [
          { key: "engagement_signature", type: "textarea", label: "Signe symbolique — écris une phrase qui résume ton engagement", required: true, minLength: 10 },
        ],
      },
    ],
  },

  // --- PARTIE 12 — AUTO-ÉVALUATION (toutes les échelles sur une seule page) ---
  {
    number: 12,
    slug: "self-eval",
    title: "Auto-évaluation — Point de départ",
    intro: "Évalue-toi honnêtement sur 10 pour chaque critère. On refera cet exercice à mi-parcours (3 mois) et à la fin (6 mois).",
    pages: [
      {
        heading: "10 critères, note de 0 à 10",
        fields: [
          { key: "eval_confidence", type: "scale", label: "Confiance en moi", min: 0, max: 10, required: true },
          { key: "eval_clarity", type: "scale", label: "Clarté sur mon projet business", min: 0, max: 10, required: true },
          { key: "eval_discipline", type: "scale", label: "Discipline au quotidien", min: 0, max: 10, required: true },
          { key: "eval_business_skills", type: "scale", label: "Compétences business (vente, marketing, stratégie)", min: 0, max: 10, required: true },
          { key: "eval_tech_skills", type: "scale", label: "Compétences techniques (outils, création de contenu)", min: 0, max: 10, required: true },
          { key: "eval_mindset", type: "scale", label: "Mindset / force mentale", min: 0, max: 10, required: true },
          { key: "eval_time", type: "scale", label: "Gestion de mon temps", min: 0, max: 10, required: true },
          { key: "eval_revenue", type: "scale", label: "Niveau de revenus actuel (satisfaction)", min: 0, max: 10, required: true },
          { key: "eval_action", type: "scale", label: "Capacité à passer à l'action", min: 0, max: 10, required: true },
          { key: "eval_energy", type: "scale", label: "Niveau d'énergie et hygiène de vie", min: 0, max: 10, required: true },
        ],
      },
    ],
  },

  // --- PARTIE 13 — RECOMMANDATION ---
  {
    number: 13,
    slug: "social",
    title: "Recommandation & preuve sociale",
    pages: [
      {
        heading: "Comment tu as atterri ici",
        fields: [
          {
            key: "heard_from",
            type: "radio",
            label: "Comment as-tu entendu parler de cet accompagnement ?",
            required: true,
            options: [
              { key: "social", text: "Réseaux sociaux" },
              { key: "referral", text: "Quelqu'un m'en a parlé" },
              { key: "ads", text: "Publicité" },
              { key: "other", text: "Autre" },
            ],
          },
          { key: "heard_from_detail", type: "text", label: "Précise (lequel / qui / autre)" },
        ],
      },
      {
        heading: "Ta décision d'achat",
        fields: [
          { key: "trigger", type: "textarea", label: "Quel a été L'ÉLÉMENT DÉCLENCHEUR qui t'a fait passer de « intéressé » à « j'achète » ?", required: true, minLength: 30 },
          { key: "almost_didnt", type: "textarea", label: "Qu'est-ce qui a FAILLI te faire ne PAS rejoindre ?", helper: "Prix, doute, peur, entourage, timing…", required: true, minLength: 20 },
        ],
      },
      {
        heading: "Bouche-à-oreille",
        fields: [
          { key: "recommend_reason", type: "textarea", label: "Qu'est-ce qui ferait que tu me recommanderais à quelqu'un à la fin des 6 mois ?", required: true, minLength: 20 },
          { key: "network", type: "textarea", label: "Connais-tu 1 à 3 personnes dans ton entourage qui pourraient être intéressées ?", helper: "Pas besoin d'agir — juste les avoir en tête." },
        ],
      },
    ],
  },

  // --- PARTIE 14 — CONSENTEMENT (tout en une page) ---
  {
    number: 14,
    slug: "consent",
    title: "Consentement & autorisation",
    intro: "Les cases légales. On passe vite, mais c'est important.",
    pages: [
      {
        heading: "Utilisation de tes résultats",
        fields: [
          {
            key: "testimonial_use",
            type: "radio",
            label: "J'autorise l'utilisation de mes résultats (chiffres, captures, avant/après) dans la communication",
            required: true,
            options: [
              { key: "yes_name", text: "Oui, avec mon prénom" },
              { key: "yes_anon", text: "Oui, de manière anonyme" },
              { key: "no", text: "Non" },
            ],
          },
          {
            key: "exceeds_expectations",
            type: "checkbox",
            label: "Si l'accompagnement dépasse mes attentes, je suis ouvert à :",
            options: [
              { key: "review", text: "Laisser un avis / témoignage écrit" },
              { key: "video", text: "Faire une courte vidéo témoignage" },
              { key: "share", text: "Partager mon expérience sur mes réseaux" },
              { key: "refer", text: "Recommander l'accompagnement à des proches" },
              { key: "all", text: "Tout ce qui est au-dessus" },
            ],
          },
          {
            key: "data_consent",
            type: "checkbox",
            label: "J'accepte que les informations fournies soient utilisées uniquement dans le cadre de mon accompagnement",
            required: true,
            min: 1,
            options: [{ key: "yes", text: "Oui, j'accepte" }],
          },
        ],
      },
    ],
  },

  // --- PARTIE 15 — MOT LIBRE ---
  {
    number: 15,
    slug: "free",
    title: "Mot libre",
    pages: [
      {
        fields: [
          { key: "free_word", type: "textarea", label: "Y a-t-il quelque chose que tu voudrais me dire et que ce questionnaire ne t'a pas demandé ?" },
          { key: "start_energy", type: "text", label: "Un mot, une phrase, une énergie avec laquelle tu veux démarrer ces 6 mois", required: true },
        ],
      },
    ],
    transition: "Tu viens de poser la première pierre. Ce questionnaire, c'est ta ligne de départ.",
  },
];

// ============================================================
// SCORING
// ============================================================

function iterateAllFields(): Field[] {
  const out: Field[] = [];
  for (const t of ONBOARDING_THEMES) {
    for (const p of t.pages) {
      for (const f of p.fields) out.push(f);
    }
  }
  return out;
}

export function calculateProfile(answers: Record<string, unknown>): {
  profile: ProfileType;
  profileMix: Record<ProfileType, number>;
  scores: AxisScores;
  normalized: AxisScores;
  hellWeekVariant: "flou" | "avec_projet";
} {
  const scores: AxisScores = { clarity: 0, competence: 0, action: 0, method: 0 };
  let maxScores: AxisScores = { clarity: 0, competence: 0, action: 0, method: 0 };

  for (const field of iterateAllFields()) {
    if (field.type !== "radio") continue;

    let themeMax: AxisScores = { clarity: 0, competence: 0, action: 0, method: 0 };
    for (const opt of field.options) {
      if (opt.scores) {
        themeMax = {
          clarity: Math.max(themeMax.clarity, opt.scores.clarity ?? 0),
          competence: Math.max(themeMax.competence, opt.scores.competence ?? 0),
          action: Math.max(themeMax.action, opt.scores.action ?? 0),
          method: Math.max(themeMax.method, opt.scores.method ?? 0),
        };
      }
    }
    maxScores = {
      clarity: maxScores.clarity + themeMax.clarity,
      competence: maxScores.competence + themeMax.competence,
      action: maxScores.action + themeMax.action,
      method: maxScores.method + themeMax.method,
    };

    const answer = answers[field.key];
    if (typeof answer === "string") {
      const opt = field.options.find((o) => o.key === answer);
      if (opt?.scores) {
        scores.clarity += opt.scores.clarity ?? 0;
        scores.competence += opt.scores.competence ?? 0;
        scores.action += opt.scores.action ?? 0;
        scores.method += opt.scores.method ?? 0;
      }
    }
  }

  const normalized: AxisScores = {
    clarity: maxScores.clarity > 0 ? Math.round((scores.clarity / maxScores.clarity) * 100) : 0,
    competence: maxScores.competence > 0 ? Math.round((scores.competence / maxScores.competence) * 100) : 0,
    action: maxScores.action > 0 ? Math.round((scores.action / maxScores.action) * 100) : 0,
    method: maxScores.method > 0 ? Math.round((scores.method / maxScores.method) * 100) : 0,
  };

  const profileMix: Record<ProfileType, number> = {
    flou: Math.round((100 - normalized.clarity) * 0.6 + (100 - normalized.competence) * 0.4),
    ambitieux: Math.round(normalized.clarity * 0.6 + (100 - normalized.method) * 0.4),
    technicien: Math.round(normalized.competence * 0.6 + (100 - normalized.action) * 0.4),
    branleur: Math.round(normalized.clarity * 0.3 + normalized.competence * 0.3 + (100 - normalized.action) * 0.4),
  };

  const entries = Object.entries(profileMix) as [ProfileType, number][];
  entries.sort((a, b) => b[1] - a[1]);
  const profile = entries[0][0];

  const total = Object.values(profileMix).reduce((a, b) => a + b, 0);
  const normalizedMix: Record<ProfileType, number> = {
    flou: Math.round((profileMix.flou / total) * 100),
    ambitieux: Math.round((profileMix.ambitieux / total) * 100),
    technicien: Math.round((profileMix.technicien / total) * 100),
    branleur: Math.round((profileMix.branleur / total) * 100),
  };

  return {
    profile,
    profileMix: normalizedMix,
    scores,
    normalized,
    hellWeekVariant: profile === "flou" ? "flou" : "avec_projet",
  };
}

export const PROFILE_DATA: Record<
  ProfileType,
  { title: string; subtitle: string; description: string; matheoQuote: string }
> = {
  flou: {
    title: "Flou",
    subtitle: "dans le brouillard.",
    description:
      "Tu ne sais pas encore où tu vas, et c'est normal — 90% des gens qui nous rejoignent sont exactement là. La bonne nouvelle : c'est exactement pour ça que L'Empire existe. On commence par le plus important : ton WHY.",
    matheoQuote: "T'es dans le flou ? Parfait. C'est là que tout commence. Fais ta Semaine de l'Enfer, et on se parle après.",
  },
  ambitieux: {
    title: "Ambitieux",
    subtitle: "en attente.",
    description:
      "Tu sais où tu veux aller, mais tu n'as pas encore le cadre pour y arriver. Tu tournes en rond depuis trop longtemps. Bonne nouvelle : c'est exactement le profil pour lequel L'Empire a été conçu. La méthode existe. Le chemin est tracé.",
    matheoQuote: "J'ai vu ton formulaire. On va s'occuper de toi. Mais d'abord, fais ta Semaine de l'Enfer. Ensuite on parle.",
  },
  technicien: {
    title: "Technicien",
    subtitle: "sans clients.",
    description:
      "Tu sais faire le truc. Le produit est là, la compétence aussi. Ce qui manque : les clients. La vente, la prospection, le closing — c'est ça ton mur. On va te donner les armes pour passer de l'autre côté.",
    matheoQuote: "Tu sais livrer, maintenant apprends à vendre. La posture médecin va tout changer pour toi.",
  },
  branleur: {
    title: "Branleur motivé",
    subtitle: "expert en théorie.",
    description:
      "Tu connais tous les termes. Funnel, ICP, closing, scaling. Tu as consommé des formations. Tu sais tout. Sauf passer à l'action. On va casser ce cycle. Ici, tu ne débloques RIEN sans avoir fait quelque chose de concret.",
    matheoQuote: "On va être direct : ici, tu ne te planques plus derrière la théorie. Pas d'action, pas de contenu. Simple.",
  },
};

export function getTotalPageCount(): number {
  return ONBOARDING_THEMES.reduce((sum, t) => sum + t.pages.length, 0);
}
