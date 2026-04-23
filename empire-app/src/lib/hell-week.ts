/**
 * L'Empire — Semaine de l'Enfer v2
 *
 * Structure basée sur le travail d'Imade × Mathéo (avril 2026).
 * 7 jours de J1 à J7, avec J0 (onboarding) en amont.
 *
 * Principes :
 *  - Action concrète dès J2 (pas que du mindset)
 *  - Posture & script au J5 avant cold call J6
 *  - WHY en 2 temps : brouillon J1, validé J5
 *  - Révélation roadmap J8-J30 au J7 (teasé dès J3)
 *  - Carottes dorées progressives (petites début, grosses fin)
 */

export type MissionType =
  | "video"          // Regarder une vidéo School
  | "exercise"       // Exercice écrit / introspection
  | "action"         // Action terrain concrète
  | "call"           // Appel 1-1 ou groupe
  | "journal";       // Journal de bord

export type Mission = {
  key: string;
  type: MissionType;
  title: string;
  description: string;
  duration: string;
  optional?: boolean;
};

export type HellWeekDay = {
  day: number;                      // 0 = J0 (onboarding), 1-7 pour la semaine
  label: string;                    // "J1", "J5", etc.
  weekday: string;                  // "Lundi", "Mardi"
  title: string;                    // Titre du jour
  tagline: string;                  // Sous-titre punchy
  focus: string;                    // Focus principal du jour
  narrative: string;                // Paragraphe d'intro style Mathéo
  missions: Mission[];
  carotte: {
    title: string;
    description: string;
    isGold?: boolean;               // Carotte finale J7
  };
  tease?: string;                   // Teaser pour la suite (J3-J4-J7)
};

export const HELL_WEEK_DAYS: HellWeekDay[] = [
  // --- J0 ---
  {
    day: 0,
    label: "J0",
    weekday: "Avant de commencer",
    title: "Onboarding",
    tagline: "Le cadre avant le chaos.",
    focus: "Se présenter, poser la semaine, évaluer d'où on part.",
    narrative:
      "30 minutes en visio avec Mathéo. Pas un cours, pas une vente — un diagnostic. Il évalue ton niveau de flou, tes peurs, tes ambitions. Tu ressors avec ton journal de bord et la liste des 7 missions qui t'attendent.",
    missions: [
      {
        key: "j0_call",
        type: "call",
        title: "Appel d'onboarding avec Mathéo",
        description:
          "30 min visio. Présentations, explication de la semaine, remise de ton journal de bord.",
        duration: "30 min",
      },
      {
        key: "j0_setup",
        type: "exercise",
        title: "Setup de ton journal de bord 7 jours",
        description:
          "Notion ou cahier physique. 5 min chaque soir : ce qui t'a motivé, ce qui t'a freiné.",
        duration: "10 min",
      },
    ],
    carotte: {
      title: "Accès au Skool + Discord",
      description: "Bienvenue dans l'écosystème. Premier contact avec la communauté.",
    },
  },

  // --- J1 ---
  {
    day: 1,
    label: "J1",
    weekday: "Lundi",
    title: "Trouver ton WHY (brouillon)",
    tagline: "Poser les bases, pas trouver la réponse finale.",
    focus: "Introspection guidée. On sort les premières briques.",
    narrative:
      "Aujourd'hui on ne cherche pas LE why définitif. Dans le flou, personne ne trouve son why en 24h — ce que tu crois être ton why au J1 c'est souvent du bruit recyclé de YouTube (« liberté financière », « voyager »). Le vrai why émerge après 3-4 jours d'action + introspection mélangés. Donc aujourd'hui : tu poses un brouillon. On le revalidera au J5 avec plus de recul.",
    missions: [
      {
        key: "j1_video_why",
        type: "video",
        title: "Module WHY — Vidéos 1/3",
        description: "La méthode des 5 pourquoi. Technique d'introspection.",
        duration: "45 min",
      },
      {
        key: "j1_exo_pain",
        type: "exercise",
        title: "Exercice — Ce qui te fait chier dans ta vie actuelle",
        description:
          "Écris-le. Pas la version propre que tu dirais à tes amis. La vraie.",
        duration: "20 min",
      },
      {
        key: "j1_exo_admire",
        type: "exercise",
        title: "Exercice — Qui tu admires et pourquoi",
        description: "3 personnes. Et ce que tu leur envies, précisément.",
        duration: "15 min",
      },
      {
        key: "j1_exo_5y",
        type: "exercise",
        title: "Exercice — Dans 5 ans, concrètement",
        description: "Tu fais quoi, tu vis où, avec qui, à quoi ressemble ta journée ?",
        duration: "15 min",
      },
      {
        key: "j1_1on1",
        type: "call",
        title: "Appel 1-1 avec Axel",
        description: "30 min. Débrief du brouillon WHY, premières questions.",
        duration: "30 min",
      },
      {
        key: "j1_journal",
        type: "journal",
        title: "Journal du soir",
        description: "Ce qui t'a motivé / freiné aujourd'hui.",
        duration: "5 min",
      },
    ],
    carotte: {
      title: "Accès aux 3 vidéos WHY avancées",
      description: "Collection complète, déblocable après ton J1.",
    },
  },

  // --- J2 ---
  {
    day: 2,
    label: "J2",
    weekday: "Mardi",
    title: "Psychologie + PREMIÈRE ACTION",
    tagline: "On installe la culture de l'action. Dès maintenant.",
    focus:
      "Mindset le matin, action concrète l'après-midi. Pas de journée 100% théorie.",
    narrative:
      "Aujourd'hui tu ne vas pas rester assis à penser. Les mecs qui partent de 0 ont soif d'action — si on les laisse macérer 3 jours dans la tête avant de faire un truc tangible, les 20% les plus impatients décrochent. Donc : vidéo reformulation positive le matin, appel de groupe, et l'après-midi tu FAIS quelque chose. Même petit.",
    missions: [
      {
        key: "j2_video",
        type: "video",
        title: "Reformulation positive + Visualisation 6 mois",
        description: "Techniques pour casser les pensées limitantes.",
        duration: "30 min",
      },
      {
        key: "j2_groupcall",
        type: "call",
        title: "Appel de groupe (1h30)",
        description: "Motivation, debunk des limitantes, présentation des autres membres.",
        duration: "1h30",
      },
      {
        key: "j2_action",
        type: "action",
        title: "⚡ PREMIÈRE ACTION — au choix :",
        description:
          "• Envoyer 1 message à quelqu'un du milieu que tu admires (juste « salut je me lance, tu peux me donner 1 conseil ? »)\n• OU écouter 1 podcast / replay de call de prospection\n• OU poster 1 truc sur ton LinkedIn/Insta pour annoncer que tu te lances",
        duration: "15-30 min",
      },
      {
        key: "j2_journal",
        type: "journal",
        title: "Journal du soir + check émotionnel Discord",
        description: "5 min journal + 1 émoji + 1 phrase sur #check-emotionnel.",
        duration: "10 min",
      },
    ],
    carotte: {
      title: "Accès aux vidéos mindset avancées",
      description: "La bibliothèque complète du pilier mental se débloque.",
    },
  },

  // --- J3 ---
  {
    day: 3,
    label: "J3",
    weekday: "Mercredi",
    title: "Comprendre le Business + Posture Médecin",
    tagline: "Ton métier change : tu deviens diagnosticien, pas vendeur.",
    focus: "Apprendre à poser les bonnes questions avant de proposer quoi que ce soit.",
    narrative:
      "La posture médecin, c'est le truc qui change tout. Un médecin ne vend pas son traitement — il diagnostique un problème, puis il prescrit. Toi, pareil : tu ne dois pas « essayer de vendre », tu dois poser les bonnes questions pour comprendre ce dont la personne a vraiment besoin. Si c'est ton offre qui colle, parfait. Sinon, pas grave.",
    missions: [
      {
        key: "j3_video_biz",
        type: "video",
        title: "Module Business — Les fondamentaux",
        description: "Comment un business crée de la valeur. Les 3 questions clés.",
        duration: "40 min",
      },
      {
        key: "j3_video_posture",
        type: "video",
        title: "Module Posture Médecin",
        description: "La méthode qui transforme une prospection ennuyante en conversation.",
        duration: "30 min",
      },
      {
        key: "j3_exo_terrain",
        type: "exercise",
        title: "⚡ Exo terrain — Analyse 3 boîtes autour de toi",
        description:
          "Pas un exercice théorique. 3 entreprises concrètes que tu connais dans ta ville. Qui paye ? Qui vend quoi ? Pourquoi ça marche ?",
        duration: "1h",
      },
      {
        key: "j3_journal",
        type: "journal",
        title: "Journal du soir",
        description: "Ce que tu retiens de la posture médecin.",
        duration: "5 min",
      },
    ],
    carotte: {
      title: "Replay d'un closing à 2400€ par Rémi",
      description: "Un vrai call réel, commenté. Tu vois la posture médecin en action.",
    },
    tease:
      "En semaine 2, tu vas appliquer cette posture sur tes vrais prospects. Pour l'instant : tu observes.",
  },

  // --- J4 ---
  {
    day: 4,
    label: "J4",
    weekday: "Jeudi",
    title: "QUOI vendre, À QUI, POURQUOI",
    tagline: "De la matière brute au début d'une offre.",
    focus: "Croiser passion / compétences / marché pour faire émerger une direction.",
    narrative:
      "Aujourd'hui on croise trois choses : ce qui te chauffe (passion), ce que tu sais faire (compétences), et où il y a du fric (marché). L'intersection des trois = ton terrain de jeu. On n'attend pas de toi que tu trouves LA bonne idée. On veut juste une direction crédible à tester demain.",
    missions: [
      {
        key: "j4_1on1",
        type: "call",
        title: "Point 1-1 avec Yann (ou équivalent)",
        description: "30 min. Explore passion × compétences × secteurs.",
        duration: "30 min",
      },
      {
        key: "j4_grille",
        type: "exercise",
        title: "Grille — Argent + Traction + Vrai Problème",
        description:
          "Pour chaque direction possible : Y a-t-il de l'argent là ? Y a-t-il du trafic / de la demande ? Les gens souffrent-ils vraiment ?",
        duration: "45 min",
      },
      {
        key: "j4_list",
        type: "action",
        title: "⚡ Action — Liste de 10 prospects potentiels",
        description:
          "Sors 10 noms précis de personnes ou boîtes dans la niche que tu veux tester. Nom + moyen de contact. Ça prépare ton J6.",
        duration: "45 min",
      },
      {
        key: "j4_journal",
        type: "journal",
        title: "Journal du soir",
        description: "Où tu en es sur « quoi / à qui / pourquoi ».",
        duration: "5 min",
      },
    ],
    carotte: {
      title: "Template d'analyse de niche",
      description: "Le doc que Mathéo utilise lui-même pour évaluer un marché.",
    },
    tease:
      "Cette liste de 10 prospects, tu vas l'utiliser au J6. Prépare-la bien.",
  },

  // --- J5 ---
  {
    day: 5,
    label: "J5",
    weekday: "Vendredi",
    title: "Appel 1-1 : WHY validé + Posture tel",
    tagline: "Le vrai WHY émerge. Et on te prépare au terrain.",
    focus: "Revalidation WHY + 20 min de posture téléphonique concrète.",
    narrative:
      "4 jours après le brouillon WHY du J1, avec de l'action dans les pattes et des conversations dans la tête, ton vrai WHY émerge pour de vrai. Aujourd'hui on le valide ensemble. Et surtout, on te prépare à demain : tu ne vas pas partir en cold call sans savoir quoi dire. 20 min de posture concrète avant l'envoi au front.",
    missions: [
      {
        key: "j5_1on1",
        type: "call",
        title: "Appel 1-1 de validation (45 min)",
        description:
          "Revalider le WHY du J1 avec 4 jours de recul. Valider l'engagement. Trancher LE thème final : quoi vendre à qui.",
        duration: "45 min",
      },
      {
        key: "j5_posture",
        type: "video",
        title: "⚡ Module Posture Tel — 20 min concrètes",
        description:
          "Les 4 phrases d'ouverture. Les 3 objections basiques + comment répondre. Comment relancer sans saouler.",
        duration: "20 min",
      },
      {
        key: "j5_script",
        type: "exercise",
        title: "Personnaliser ton script",
        description:
          "Adapter les phrases d'ouverture à ta niche et ton offre. Le tester à voix haute seul 5 fois.",
        duration: "30 min",
      },
      {
        key: "j5_journal",
        type: "journal",
        title: "Journal du soir",
        description: "Ton WHY final. Ce qui a changé entre J1 et J5.",
        duration: "10 min",
      },
    ],
    carotte: {
      title: "Bibliothèque scripts + templates prospection",
      description: "Les scripts de Mathéo, Rémi et Alex. Tu copies, tu adaptes.",
    },
    tease:
      "Demain tu passes à l'action. Minimum 20 prises de contact.",
  },

  // --- J6 ---
  {
    day: 6,
    label: "J6",
    weekday: "Samedi",
    title: "Test terrain — on envoie.",
    tagline: "Cold call, DM, ou étude de marché. Au choix. Mais tu FAIS.",
    focus: "20 prises de contact minimum, peu importe la qualité.",
    narrative:
      "Aujourd'hui tu arrêtes de préparer, tu fais. Mauvaise nouvelle : tu vas te prendre des râteaux, des ghostings, des réponses sèches. Bonne nouvelle : c'est exactement le but. Un mec qui n'a jamais reçu de « non » n'a jamais parlé à assez de gens. La règle est simple : minimum 20 prises de contact. Après, on débriefe.",
    missions: [
      {
        key: "j6_choose",
        type: "exercise",
        title: "Choisis ton angle",
        description:
          "Selon ton profil : (A) angle offre complexe — tu prépares 1 vraie proposition à tester. (B) Prospection cash — 50 DM today. (C) Juste milieu — 20 messages + 5 appels.",
        duration: "10 min",
      },
      {
        key: "j6_do_it",
        type: "action",
        title: "⚡ EXÉCUTION — 20 contacts minimum",
        description:
          "Tu utilises la liste du J4 + les scripts du J5. Règle d'or : qualité secondaire, quantité d'abord. Tu notes chaque retour.",
        duration: "3-4h",
      },
      {
        key: "j6_debrief",
        type: "call",
        title: "Débrief vocal Discord (soir)",
        description:
          "10 min de vocal avec Axel ou Mathéo. Ce qui a marché, ce qui a calé, les réactions surprenantes.",
        duration: "10 min",
      },
      {
        key: "j6_journal",
        type: "journal",
        title: "Journal du soir",
        description: "Chiffres : X contactés, Y réponses, Z intéressés.",
        duration: "5 min",
      },
    ],
    carotte: {
      title: "Accès au groupe privé des closers",
      description: "Le canal Discord réservé aux membres qui ont fait leur J6.",
    },
    tease:
      "Demain, point de situation + on te révèle la suite.",
  },

  // --- J7 ---
  {
    day: 7,
    label: "J7",
    weekday: "Dimanche",
    title: "Point de situation + Révélation",
    tagline: "Bilan semaine 1. Et ouverture du programme 30 jours.",
    focus: "Débrief complet, rebooster, installer la suite.",
    narrative:
      "Tu as survécu. C'est déjà énorme. Aujourd'hui, bilan total : tes victoires, tes blocages, tes peurs qui sont revenues. On re-debunk les barrières qui ont ressurgi pendant le J6. Et surtout : on ouvre la route J8→J30. Parce que la motivation c'est un stock, pas un flux — si on ne te montre pas la suite maintenant, tu crashes en semaine 2.",
    missions: [
      {
        key: "j7_call",
        type: "call",
        title: "Appel de sortie avec Mathéo (30 min)",
        description:
          "Bilan détaillé. Réussites / blocages / barrières à casser. Validation officielle de sortie de l'Enfer.",
        duration: "30 min",
      },
      {
        key: "j7_bilan",
        type: "exercise",
        title: "Bilan écrit — 3 wins / 3 blocages / 3 apprentissages",
        description:
          "Pour que ton cerveau consolide. Tu le relis dans 3 semaines quand tu voudras lâcher.",
        duration: "30 min",
      },
      {
        key: "j7_reveal",
        type: "video",
        title: "⚡ RÉVÉLATION — Programme 30 jours",
        description:
          "La route J8-J30 : milestones hebdo, calls de groupe, prochains déblocages, premier client cible.",
        duration: "20 min",
      },
      {
        key: "j7_commit",
        type: "exercise",
        title: "Re-signature d'engagement — mois 1",
        description:
          "Tu signes l'objectif du mois : X actions, Y rendez-vous, Z clients potentiels.",
        duration: "10 min",
      },
    ],
    carotte: {
      title: "🔥 CAROTTE DORÉE — Accès programme 30 jours + Badge Semaine 1",
      description:
        "Sortie officielle de l'Enfer. Accès complet à l'Étage I — Le Why. Badge « Semaine 1 validée » ajouté à ta fiche membre.",
      isGold: true,
    },
  },
];

// ============================================================
// HELPERS
// ============================================================

export function getDayByNumber(n: number): HellWeekDay | undefined {
  return HELL_WEEK_DAYS.find((d) => d.day === n);
}

export function getMissionIcon(type: MissionType): string {
  switch (type) {
    case "video": return "▶";
    case "exercise": return "✎";
    case "action": return "⚡";
    case "call": return "☏";
    case "journal": return "◷";
  }
}

export function getMissionLabel(type: MissionType): string {
  switch (type) {
    case "video": return "Vidéo";
    case "exercise": return "Exercice";
    case "action": return "Action terrain";
    case "call": return "Appel";
    case "journal": return "Journal";
  }
}

// Les 4 piliers de la semaine type v2 (Imade × Mathéo)
export const HELL_WEEK_PILLARS = [
  {
    key: "action_j2",
    title: "Action dès le J2",
    description: "Pas que du mindset. Une mini-action concrète dès le 2e jour.",
  },
  {
    key: "posture_before_call",
    title: "Posture avant cold call",
    description: "20 min de posture tel au J5, avant l'envoi au front du J6.",
  },
  {
    key: "why_two_steps",
    title: "WHY en 2 temps",
    description: "Brouillon J1, validé J5 après 4 jours d'action et de recul.",
  },
  {
    key: "horizon_visible",
    title: "Horizon J8-J30 visible",
    description: "Révélation au J7, teasé dès J3. Pas de crash semaine 2.",
  },
];
