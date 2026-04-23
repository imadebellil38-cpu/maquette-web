/**
 * L'Empire — Définition des 6 étages de l'Hôtel
 */

export type StageStatus = "locked" | "active" | "completed";

export type StageDefinition = {
  number: number;
  numeral: string;
  name: string;
  description: string;
  objective: string;
  unlocks: string;
  duration: string;
  lockMessage: string;
};

export const STAGES: StageDefinition[] = [
  {
    number: 0,
    numeral: "0",
    name: "Semaine de l'Enfer",
    description:
      "7 jours pour poser les fondations. Mindset, WHY, étude de marché, premiers appels. Sortie : appel de validation avec Mathéo.",
    objective: "Survivre et prouver que tu es sérieux",
    unlocks: "Accès à l'Étage I — Le Why",
    duration: "7 jours",
    lockMessage: "",
  },
  {
    number: 1,
    numeral: "I",
    name: "Le Why",
    description:
      "Pourquoi tu te lèves, qui tu veux aider, pourquoi eux. 80% du travail est ici.",
    objective: "Formaliser ton WHY profond",
    unlocks: "Étage II — Offre & Business Model",
    duration: "1 semaine",
    lockMessage:
      "Pour débloquer cet étage, tu dois d'abord survivre à la Semaine de l'Enfer et passer ton appel de validation avec Mathéo. C'est non négociable.",
  },
  {
    number: 2,
    numeral: "II",
    name: "Offre & Business Model",
    description:
      "Transformer ton WHY en offre concrète. Qu'est-ce que tu vends, à qui, à quel prix.",
    objective: "Avoir une offre formalisée et testable",
    unlocks: "Étage III — Templates offre",
    duration: "1 semaine",
    lockMessage:
      "Ton WHY doit être validé par Mathéo avant d'accéder à cet étage. Pas de raccourci — pas de business model sans savoir pourquoi tu fais les choses.",
  },
  {
    number: 3,
    numeral: "III",
    name: "Compétences & Entraînement",
    description:
      "Apprendre à vendre, prospecter, closer. Le chatbot d'entraînement vit ici.",
    objective: "Maîtriser les bases de la vente et de la prospection",
    unlocks: "Chatbot de vente + Étage IV",
    duration: "3 semaines min.",
    lockMessage:
      "Avant d'apprendre à vendre, il faut savoir quoi vendre. Formalise ton offre à l'Étage II d'abord.",
  },
  {
    number: 4,
    numeral: "IV",
    name: "Optimisation",
    description:
      "Routine, prospection multi-canal, taux de conversion. Tu entres dans le cercle vertueux.",
    objective: "Installer une routine stable + premiers résultats",
    unlocks: "App Routines + Étage V",
    duration: "4 semaines min.",
    lockMessage:
      "L'optimisation n'a de sens que quand tu as des compétences à optimiser. Termine l'Étage III d'abord.",
  },
  {
    number: 5,
    numeral: "V",
    name: "La Finalité",
    description:
      "Tu as fait des ventes. Tu es autonome. Tu deviens un pilier de L'Empire.",
    objective: "Autonomie complète",
    unlocks: "Statut Expert",
    duration: "∞",
    lockMessage:
      "Cet étage s'ouvre quand ta routine est stable et tes premiers résultats sont là. Tu y es presque.",
  },
];
