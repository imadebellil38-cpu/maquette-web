# L'Empire — Spec de l'application

**Date** : 2026-04-06
**Auteurs** : Imade & Mathéo (avec Claude)
**Statut** : Brouillon V1, en cours de validation
**Délai cible** : 3 semaines pour V1 livrable

---

## 1. Vision

L'Empire est un groupe d'accompagnement business en ligne dirigé par Mathéo. L'objectif de cette application est de **digitaliser et structurer l'accompagnement** pour qu'un membre puisse progresser de manière autonome, sans nécessiter constamment l'intervention de Mathéo, et pour permettre à L'Empire de scaler de 20 à 100+ membres sans perte de qualité.

L'app remplace 80% du temps d'accompagnement individuel de Mathéo. Mathéo reste présent pour la motivation, les appels de groupe, et les déblocages stratégiques — pas pour répondre 50 fois par jour aux mêmes questions de base.

## 2. La métaphore : L'Hôtel

L'app est conçue comme un hôtel à étages :
- Le membre arrive et passe d'abord par un **sas** (la Semaine de l'Enfer)
- Il monte ensuite les **étages** un par un
- Chaque étage est verrouillé tant que le précédent n'est pas validé
- Tout est visible mais rien n'est accessible sans avoir mérité l'étape précédente
- Devant chaque cadenas, une explication (texte en V1, vidéo en V2) explique pourquoi c'est bloqué et ce qu'il faut faire pour débloquer

## 3. Les principes fondamentaux

- **Donnant-donnant** : chaque outil ou ressource se débloque en échange d'une action concrète. Pas de consommation passive.
- **Cercle vertueux** : WHY → Offre → Compétences → Optimisation → Répéter. Le membre ne sort jamais de cette boucle, il monte en spirale.
- **Pas de branleur** : la Semaine de l'Enfer filtre dès le départ. Si un membre ne fait pas sa semaine, il ne mérite pas la suite.
- **Visibilité totale pour l'admin** : Mathéo voit en un coup d'œil où en est chaque membre, ce qu'il a fait, ce qu'il bloque.
- **Justification du prix** : à 3000€ aujourd'hui et 5000€ demain, l'app doit être tellement structurée que le membre se dit "j'ai fait le bon achat" dès la première semaine.

## 4. Le parcours en 5 étages

### Étage 0 — Le Sas (Semaine de l'Enfer)

**Objectif** : filtrer les non-sérieux, donner au membre un cadre pour ses premiers jours, lui faire vivre les douleurs (manque de WHY, manque de méthode) pour qu'il comprenne ensuite la valeur des outils qu'il va débloquer.

**Contenu de la Semaine de l'Enfer** : à produire par Mathéo. Deux versions selon le profil détecté :
- **Parcours Flou** (90% des membres) : pas de projet clair, vient pour trouver sa direction
- **Parcours Avec Projet** : a déjà une idée business, vient pour structurer et exécuter

**Activités probables** (à valider avec Mathéo) :
- Vidéos mindset (depuis School)
- Travail sur le WHY (exercices guidés)
- Étude de marché (posture médecin, pas de vente)
- Premières routines à mettre en place
- Modules vente de base

**Sortie du sas** : appel de validation avec Mathéo (30 minutes). Si validé → débloque l'étage 1.

### Étage 1 — Le WHY

**Objectif** : le membre formalise son pourquoi profond. Pourquoi il se lève, ce qui le stimule, qui il veut aider, pourquoi ces gens-là.

**Contenu** : exercices guidés (technique des "5 pourquoi" successifs), templates à remplir, vidéos explicatives, exemples des autres membres.

**Validation** : le WHY est revu par Mathéo (ou par un système de validation par checklist). Une fois validé → débloque l'étage 2.

### Étage 2 — L'Offre / Business Model

**Objectif** : transformer le WHY en offre concrète. Qu'est-ce que tu vends, à qui, à quel prix.

**Contenu** : exploration des business models possibles (sites web, gestion réseaux sociaux, accompagnement, pubs Google/Insta, achat-revente, vente d'outils, personal branding...), avec pour chacun les avantages, inconvénients, et niveau de difficulté. Le membre choisit son business model et formalise son offre dans un template.

**Validation** : offre validée → débloque l'étage 3.

### Étage 3 — Compétences & Entraînement

**Objectif** : acquérir et entraîner les compétences nécessaires pour vendre l'offre.

**Contenu** :
- Modules vente (depuis School)
- Modules prospection multi-canal (appels, DM, mails, SMS, réseaux sociaux)
- Le **chatbot de vente** (V2) — entraînement avec niveaux de difficulté
- Templates de scripts, d'objections, de relances

**Validation** : nombre minimum d'actions de prospection effectuées → débloque l'étage 4.

### Étage 4 — Optimisation

**Objectif** : optimiser tout — routine, prospection, conversion, contenu — pour entrer dans le cercle vertueux.

**Contenu** :
- App routine (EmpireTrack intégré)
- Habit tracker
- Analytics personnels (combien d'appels, combien de DM, taux de conversion)
- Conseils personnalisés selon les résultats

**Validation** : le membre maintient une routine stable et obtient des premiers résultats → débloque l'étage 5.

### Étage 5 — La Finalité

**Objectif** : "Je suis heureux, j'ai fait des ventes, j'avance vers mon objectif."

**Contenu** : le membre est désormais autonome. Il a accès à tout. Il devient un "expert" qui peut être un binôme pour les nouveaux. Sa fiche membre passe en mode "expert".

## 5. Les modules de l'app

### 5.1 Onboarding intelligent

Premier point d'entrée après l'achat. Trois étapes :

1. **Page de bienvenue personnalisée** : message qui "fait bander", présentation rapide de ce qui attend le membre, bouton pour commencer.
2. **Formulaire intelligent** (10-15 questions) : situation actuelle, expérience business, niveau de motivation, contraintes de temps, objectifs financiers, préférences d'apprentissage. Les réponses sont scorées pour déterminer un **profil type** :
   - **Flou** : pas de projet, pas de direction
   - **Ambitieux** : a un WHY mais pas de compétences
   - **Technicien** : a des compétences mais pas de clients
   - **Branleur motivé** : sait tout mais ne fait rien
3. **Redirection personnalisée** : selon le profil, le membre est dirigé vers la version adaptée de la Semaine de l'Enfer et reçoit des recommandations spécifiques.

### 5.2 Le dashboard membre

L'écran principal après login. Affiche :
- L'étage actuel et la barre de progression (en %)
- Les prochaines actions à faire aujourd'hui
- Un accès rapide à tous les modules débloqués
- La vue "hôtel" avec les 5 étages (débloqués + verrouillés avec explication)
- Un bouton vers School pour les vidéos
- Un accès à la communauté / fiches membres

### 5.3 Les fiches membres

Chaque membre a une fiche publique visible des autres :
- Photo, prénom
- Date d'arrivée dans L'Empire
- Étage actuel
- Projet / business model
- Réseaux sociaux
- Mini bio "d'où je viens, où je vais"
- Statut : Membre / Expert (pour ceux qui ont passé l'étage 5)

Objectif : créer du lien, montrer que d'autres réussissent, donner des repères.

### 5.4 Module Routines (EmpireTrack intégré)

Toute la fonctionnalité actuelle d'EmpireTrack devient un module de l'app Empire :
- Habit tracker
- Check-in quotidien
- Système de rangs (Recrue → Empereur)
- Badges et achievements
- Streak tracking

Ce module est débloqué à l'étage 4 (Optimisation).

### 5.5 Dashboard admin (Mathéo)

Vue d'ensemble pour Mathéo et Imade :
- Liste de tous les membres avec leur étage actuel et leur progression
- Filtres : par étage, par profil, par date d'arrivée, par activité (actifs / inactifs)
- Vue détail par membre : son parcours complet, ce qu'il a fait, ce qu'il bloque, ses dernières actions
- Système d'alertes : "X membres bloqués depuis 7+ jours sur l'étage 2"
- Possibilité de pousser un message personnalisé à un membre

### 5.6 Liens vers School

L'app ne réhébergera pas les vidéos. Toutes les vidéos restent sur School. Chaque module/étage de l'app contient des liens directs vers les vidéos correspondantes sur School. Le membre clique → ouvre School dans un nouvel onglet.

## 6. Architecture technique

### 6.1 Stack

- **Frontend** : Next.js 14+ (App Router) + React + TypeScript + Tailwind CSS
- **Backend** : Routes API Next.js + Supabase (auth, database, realtime, storage)
- **Base de données** : PostgreSQL via Supabase
- **Auth** : Supabase Auth (email/password, peut-être Google OAuth plus tard)
- **Hébergement** : Vercel (déploiement automatique sur push)
- **PWA** : configuration PWA dès le départ pour installation sur écran d'accueil
- **Migration future** : React Native + Expo pour passer en app native iOS/Android quand la V1 est validée

### 6.2 Schéma de base de données (V1 minimal)

**Tables principales** :

- `users` (géré par Supabase Auth) — id, email, created_at
- `profiles` — user_id, prénom, photo_url, profile_type (flou/ambitieux/technicien/branleur), bio, projet, réseaux_sociaux, current_stage, joined_at
- `onboarding_responses` — user_id, question_id, response, created_at
- `stage_progress` — user_id, stage_number, started_at, completed_at, progress_percentage
- `actions` — user_id, action_type, action_data, points, created_at (pour tracker les actions du membre)
- `habits` (depuis EmpireTrack) — user_id, habit_name, target, frequency
- `habit_check_ins` (depuis EmpireTrack) — user_id, habit_id, date, completed
- `admin_notes` — admin_user_id, member_user_id, note, created_at

### 6.3 Structure des dossiers (Next.js App Router)

```
empire-app/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── signup/
│   ├── (member)/
│   │   ├── dashboard/
│   │   ├── onboarding/
│   │   ├── stage/[number]/
│   │   ├── members/
│   │   ├── routines/  (EmpireTrack)
│   │   └── profile/
│   ├── (admin)/
│   │   └── admin/
│   ├── api/
│   └── layout.tsx
├── components/
├── lib/
│   └── supabase/
├── public/
└── styles/
```

## 7. Scope V1 (3 semaines)

### Inclus dans V1

- ✅ Auth (login/signup) via Supabase
- ✅ Onboarding intelligent avec détection de profil (4 profils)
- ✅ Page de bienvenue personnalisée
- ✅ Système des 5 étages avec verrouillage
- ✅ Dashboard membre avec vue "hôtel"
- ✅ Semaine type basique (contenu fourni par Mathéo)
- ✅ Fiches membres simples
- ✅ Migration d'EmpireTrack en module Routines
- ✅ Dashboard admin pour Mathéo
- ✅ Liens vers School pour les vidéos
- ✅ Configuration PWA + déploiement Vercel

### Reporté en V2 (post-3 semaines)

- ❌ Chatbot de vente avec niveaux de difficulté
- ❌ Chatbot de reformulation positive
- ❌ Vidéos publiques devant chaque cadenas (V1 = texte explicatif)
- ❌ Système de binômes / accountability
- ❌ Leaderboard global avancé
- ❌ Notifications push
- ❌ Système de points d'action gamifié
- ❌ Migration React Native (V3)

## 8. Planning des 3 semaines

### Semaine 1 — Fondations
- J1-J2 : Setup Next.js + Supabase + Tailwind + déploiement Vercel
- J3-J4 : Schéma de base de données + auth (login/signup)
- J5-J7 : Migration d'EmpireTrack dans la nouvelle architecture

### Semaine 2 — Parcours membre
- J8-J9 : Formulaire d'onboarding + logique de scoring + détection de profil
- J10-J11 : Page de bienvenue + dashboard membre + vue "hôtel"
- J12-J14 : Système des 5 étages + logique de verrouillage + Semaine de l'Enfer

### Semaine 3 — Admin & polish
- J15-J16 : Fiches membres + page communauté
- J17-J18 : Dashboard admin pour Mathéo
- J19-J20 : Tests, bugs, polish, contenu final
- J21 : Déploiement, démo aux membres actuels

## 9. Dépendances critiques côté Mathéo

L'app peut être codée en 3 semaines, mais elle sera vide sans le contenu. Mathéo doit fournir, idéalement dans les 10 premiers jours :

1. Les 10-15 questions du formulaire d'onboarding et la logique de scoring (quelle réponse → quel profil)
2. Le contenu détaillé de la Semaine de l'Enfer version "Flou" (jour par jour)
3. Le contenu détaillé de la Semaine de l'Enfer version "Avec projet" (jour par jour)
4. Les textes explicatifs pour chaque cadenas (pourquoi c'est bloqué, comment débloquer)
5. Les copies des pages clés (bienvenue, présentation des étages)
6. La liste des liens vers les vidéos School pour chaque module/étage

## 10. Critères de succès de la V1

- Les 20 membres actuels peuvent se créer un compte et faire l'onboarding sans bug
- Au moins 80% des membres complètent leur formulaire et arrivent à voir leur dashboard
- Mathéo peut voir l'état de chaque membre dans le dashboard admin en moins de 30 secondes
- Au moins 50% des membres ont commencé la Semaine de l'Enfer dans les 7 jours suivant le lancement
- L'app est déployée, accessible publiquement, et installable comme PWA sur iPhone/Android
- Mathéo se sent capable de présenter l'app à un nouveau prospect comme argument de vente

## 11. Risques identifiés

- **Risque 1 — Contenu non livré** : si Mathéo ne produit pas le contenu en parallèle, l'app sera vide. Mitigation : checkpoint à J7 et J14, on liste ce qui manque.
- **Risque 2 — Scope creep** : la tentation d'ajouter "juste une petite feature" va exister. Mitigation : tout ce qui n'est pas dans la liste V1 part en V2, sans discussion.
- **Risque 3 — Branleurs résistants** : même avec l'app, certains membres ne vont rien faire. Mitigation : ce n'est pas le problème de la V1. La V1 prouve que le système marche pour ceux qui veulent. Les branleurs, c'est un sujet stratégique pour Mathéo, pas technique.
- **Risque 4 — Délai** : 3 semaines, c'est court. Mitigation : si on dépasse, on coupe en V2 plus de features que prévu, on ne dépasse pas le délai.

---

## Prochaines étapes

1. ✅ Validation de cette spec par Imade
2. ⬜ Validation par Mathéo (et engagement à fournir le contenu en parallèle)
3. ⬜ Création du prototype HTML cliquable (aujourd'hui)
4. ⬜ Setup du projet Next.js réel (aujourd'hui ou demain)
5. ⬜ Démarrage du développement selon le planning des 3 semaines
