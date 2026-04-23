# L'Empire — Le projet

Application web qui digitalise et structure l'accompagnement business de Mathéo.
Vision complète, architecture, et roadmap détaillées dans
[`docs/specs/2026-04-06-empire-app-design.md`](docs/specs/2026-04-06-empire-app-design.md).

## Structure du repo

```
matheo/
├── docs/
│   └── specs/
│       └── 2026-04-06-empire-app-design.md     ← La spec complète
├── prototype/                                   ← Démo HTML cliquable (à montrer à Mathéo)
│   ├── index.html              (01 — Bienvenue)
│   ├── onboarding.html         (02 — Formulaire intelligent)
│   ├── profile-result.html     (03 — Profil personnalisé)
│   ├── dashboard.html          (04 — L'Hôtel — la vue centrale)
│   ├── stage.html              (05 — Détail du Sas)
│   ├── community.html          (06 — Les Bâtisseurs)
│   ├── admin.html              (07 — Console Mathéo)
│   ├── styles.css
│   └── app.js
├── empire-app/                                  ← La vraie app Next.js (en construction)
│   ├── src/
│   │   ├── app/                  (App Router)
│   │   │   ├── (auth)/           (login, signup, server actions)
│   │   │   ├── (member)/         (dashboard, onboarding — auth required)
│   │   │   ├── layout.tsx        (root layout, fonts)
│   │   │   ├── globals.css       (design system Empire)
│   │   │   └── page.tsx          (landing publique)
│   │   ├── components/           (Brand, TopBar, ...)
│   │   ├── lib/supabase/         (client, server, proxy helpers)
│   │   └── proxy.ts              (Next.js 16 — ex-middleware, refresh auth + route guard)
│   ├── .env.local.example
│   └── package.json
├── .claude/
│   └── launch.json               (config dev servers pour Claude)
└── README.md
```

## Lancer en local

### 1. Le prototype HTML (rapide, aucune dépendance, parfait pour démo)

```bash
cd prototype
npx serve . -l 4000
```

Puis ouvre http://localhost:4000

Tu peux naviguer entre les 7 écrans avec la barre `PROTO` en haut.

### 2. La vraie app Next.js

**Prérequis** : un projet Supabase (gratuit, créé en 2 minutes sur https://supabase.com).

```bash
cd empire-app

# 1) Copie le fichier d'environnement
cp .env.local.example .env.local

# 2) Édite .env.local et remplis :
#    NEXT_PUBLIC_SUPABASE_URL      → Settings → API → Project URL
#    NEXT_PUBLIC_SUPABASE_ANON_KEY → Settings → API → anon public key

# 3) Lance le serveur de dev
npm run dev
```

Puis ouvre http://localhost:3000

## Stack technique de l'app

| Couche | Technologie |
|---|---|
| Framework | **Next.js 16** (App Router, Turbopack par défaut) |
| Langage | **TypeScript 5** |
| UI | **React 19** + **Tailwind CSS v4** |
| Auth & DB | **Supabase** (PostgreSQL + Auth + Realtime) — via `@supabase/ssr` |
| Auth flow | Server Actions (`useActionState`) + `proxy.ts` pour refresh des tokens |
| Hébergement cible | **Vercel** (déploiement automatique) |
| Polices | Bodoni Moda (display), Manrope (sans), JetBrains Mono (mono) |

### Notes importantes Next.js 16 (breaking changes)

L'app utilise les nouvelles APIs Next.js 16 :

- **`cookies()`, `headers()`, `params`, `searchParams` sont async** — toujours `await`
- **`middleware.ts` → `proxy.ts`** — la fonction est `export function proxy()`,
  runtime nodejs uniquement (pas d'edge)
- **Tailwind v4** — config dans `globals.css` via `@theme {}`, plus de
  `tailwind.config.ts`
- **Turbopack par défaut** — pas besoin du flag `--turbopack`

## Roadmap V1 — 3 semaines

Voir `docs/specs/2026-04-06-empire-app-design.md` section 8.

**Ce qui est fait (J1) :**
- ✅ Spec complète validée
- ✅ Prototype HTML des 7 écrans (à valider avec Mathéo)
- ✅ Setup Next.js + Supabase + Tailwind v4
- ✅ Auth (login, signup, déconnexion) avec Server Actions
- ✅ `proxy.ts` qui refresh la session et protège `(member)` / `(admin)`
- ✅ Landing page portée du prototype
- ✅ Squelette dashboard membre avec topbar partagée
- ✅ Build, lint et typecheck clean

**À faire (J2 → J21) :**
- ⬜ Schéma Supabase (tables `profiles`, `stage_progress`, `actions`, etc.)
- ⬜ Migration EmpireTrack en module Routines
- ⬜ Formulaire d'onboarding intelligent + détection de profil
- ⬜ Vue Hôtel complète portée du prototype
- ⬜ Page détail d'étage
- ⬜ Page communauté / fiches membres
- ⬜ Console admin pour Mathéo
- ⬜ Contenu de la Semaine de l'Enfer (à fournir par Mathéo)
- ⬜ Tests, polish, déploiement Vercel

## Setup Supabase (étape par étape)

1. Va sur https://supabase.com et crée un compte (gratuit)
2. Clique "New project", choisis un nom (ex: `empire-prod`), une région (Europe),
   et un mot de passe DB fort (note-le quelque part)
3. Attends ~2 minutes que le projet soit provisionné
4. Va dans **Settings → API**
5. Copie :
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Colle dans `empire-app/.env.local`
7. (Plus tard) Va dans **Authentication → Providers** et active "Email"
8. (Plus tard) Va dans **Authentication → URL Configuration** et ajoute
   ton URL de prod Vercel

## Déploiement Vercel

```bash
cd empire-app
npx vercel
# Suis les instructions, lie ton compte GitHub, choisis "empire-app" comme racine
# Ajoute les variables d'environnement (NEXT_PUBLIC_SUPABASE_URL, etc.) dans le dashboard Vercel
```

Ensuite, à chaque modif :

```bash
cd empire-app
npx vercel --prod
```

## Décisions clés (résumé)

- **A/Hôtel à 5 étages** — métaphore centrale, le membre monte les étages
- **Le Sas (étage 0)** — Semaine de l'Enfer qui filtre les non-sérieux dès le départ
- **Donnant-donnant** — chaque outil se débloque en échange d'une action
- **PWA d'abord, app native iOS plus tard** — on capitalise sur la PWA pendant
  3 semaines puis on porte en React Native quand c'est validé
- **School reste pour les vidéos** — l'app ne réhéberge pas, elle pointe vers
  School pour chaque module

## Notes pour Imade & Mathéo

Si Mathéo veut changer la structure des étages, le contenu de la Semaine de l'Enfer,
les profils types détectés par le formulaire, ou n'importe quoi d'autre — c'est
le bon moment. Il vaut mille fois mieux corriger maintenant pendant qu'on a
juste un prototype et un squelette, qu'après avoir codé toute l'app.
