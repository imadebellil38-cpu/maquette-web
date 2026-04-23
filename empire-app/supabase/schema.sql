-- =============================================
-- L'EMPIRE — Schéma de base de données complet
-- À exécuter dans Supabase SQL Editor
-- =============================================

-- 0. Extension
create extension if not exists "uuid-ossp";

-- =============================================
-- 1. PROFILES — Fiche membre
-- =============================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null,
  last_name text,
  avatar_url text,
  bio text,
  -- Profil détecté par l'onboarding
  profile_type text check (profile_type in ('flou', 'ambitieux', 'technicien', 'branleur')) default 'flou',
  -- Scores d'axes (calculés par le formulaire)
  score_clarity int default 0,      -- Clarté : sait où il va
  score_competence int default 0,   -- Compétence technique
  score_action int default 0,       -- Capacité à passer à l'acte
  score_method int default 0,       -- Possède un cadre / routine
  -- Parcours
  current_stage int default 0 check (current_stage between 0 and 5),
  onboarding_completed boolean default false,
  hell_week_variant text check (hell_week_variant in ('flou', 'avec_projet')),
  -- Projet business
  project_name text,
  project_description text,
  business_model text,
  target_audience text,
  social_links jsonb default '{}',
  -- Admin
  is_expert boolean default false,
  is_admin boolean default false,
  member_number serial,
  -- Dates
  joined_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- RLS : les membres voient tous les profils (fiches publiques),
-- mais ne modifient que le leur
alter table public.profiles enable row level security;

create policy "Profiles are visible to authenticated users"
  on public.profiles for select
  to authenticated
  using (true);

create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

create policy "Users can insert their own profile"
  on public.profiles for insert
  to authenticated
  with check (id = auth.uid());

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, first_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'first_name', 'Membre')
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =============================================
-- 2. ONBOARDING_RESPONSES — Réponses au formulaire
-- =============================================
create table public.onboarding_responses (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  question_key text not null,           -- ex: 'situation_actuelle', 'niveau_motivation'
  question_text text not null,          -- texte affiché
  answer_key text not null,             -- ex: 'A', 'B', 'C', 'D'
  answer_text text not null,            -- texte de la réponse choisie
  -- Scores apportés par cette réponse
  points_clarity int default 0,
  points_competence int default 0,
  points_action int default 0,
  points_method int default 0,
  created_at timestamptz default now(),
  unique(user_id, question_key)
);

alter table public.onboarding_responses enable row level security;

create policy "Users can manage their own responses"
  on public.onboarding_responses for all
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- Admin peut tout lire
create policy "Admins can read all responses"
  on public.onboarding_responses for select
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and is_admin = true
    )
  );

-- =============================================
-- 3. STAGE_PROGRESS — Progression par étage
-- =============================================
create table public.stage_progress (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  stage_number int not null check (stage_number between 0 and 5),
  status text not null default 'locked' check (status in ('locked', 'active', 'completed')),
  progress_percent int default 0 check (progress_percent between 0 and 100),
  started_at timestamptz,
  completed_at timestamptz,
  validated_by uuid references public.profiles(id),  -- Mathéo valide
  validation_notes text,
  updated_at timestamptz default now(),
  unique(user_id, stage_number)
);

alter table public.stage_progress enable row level security;

create policy "Users can read their own stage progress"
  on public.stage_progress for select
  to authenticated
  using (user_id = auth.uid());

create policy "Users can update their own stage progress"
  on public.stage_progress for update
  to authenticated
  using (user_id = auth.uid());

create policy "Users can insert their own stage progress"
  on public.stage_progress for insert
  to authenticated
  with check (user_id = auth.uid());

create policy "Admins can manage all stage progress"
  on public.stage_progress for all
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and is_admin = true
    )
  );

-- Auto-créer les 6 étages quand un profil est créé
create or replace function public.init_stages()
returns trigger as $$
begin
  insert into public.stage_progress (user_id, stage_number, status)
  values
    (new.id, 0, 'active'),
    (new.id, 1, 'locked'),
    (new.id, 2, 'locked'),
    (new.id, 3, 'locked'),
    (new.id, 4, 'locked'),
    (new.id, 5, 'locked');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_profile_created
  after insert on public.profiles
  for each row execute function public.init_stages();

-- =============================================
-- 4. ACTIONS — Tracking de toutes les actions du membre
-- =============================================
create table public.actions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  action_type text not null,  -- ex: 'video_watched', 'exercise_completed', 'call_made', 'dm_sent', 'form_submitted'
  action_data jsonb default '{}',  -- données libres (titre vidéo, numéro de tel appelé, etc.)
  stage_number int,  -- à quel étage cette action a été faite
  points int default 1,  -- combien ça vaut en progression
  created_at timestamptz default now()
);

alter table public.actions enable row level security;

create policy "Users can insert their own actions"
  on public.actions for insert
  to authenticated
  with check (user_id = auth.uid());

create policy "Users can read their own actions"
  on public.actions for select
  to authenticated
  using (user_id = auth.uid());

create policy "Admins can read all actions"
  on public.actions for select
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and is_admin = true
    )
  );

-- =============================================
-- 5. HELL_WEEK_DAYS — Jours de la Semaine de l'Enfer
-- =============================================
create table public.hell_week_days (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  day_number int not null check (day_number between 1 and 7),
  status text default 'locked' check (status in ('locked', 'active', 'completed')),
  tasks_total int default 0,
  tasks_done int default 0,
  started_at timestamptz,
  completed_at timestamptz,
  unique(user_id, day_number)
);

alter table public.hell_week_days enable row level security;

create policy "Users can manage their own hell week"
  on public.hell_week_days for all
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- Auto-créer les 7 jours quand le profil est créé
create or replace function public.init_hell_week()
returns trigger as $$
begin
  insert into public.hell_week_days (user_id, day_number, status)
  values
    (new.id, 1, 'active'),
    (new.id, 2, 'locked'),
    (new.id, 3, 'locked'),
    (new.id, 4, 'locked'),
    (new.id, 5, 'locked'),
    (new.id, 6, 'locked'),
    (new.id, 7, 'locked');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_profile_created_hell_week
  after insert on public.profiles
  for each row execute function public.init_hell_week();

-- =============================================
-- 6. HABITS — Habitudes (module Routines / EmpireTrack)
-- =============================================
create table public.habits (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  emoji text default '✓',
  frequency text default 'daily' check (frequency in ('daily', 'weekdays', 'custom')),
  target_per_day int default 1,
  is_active boolean default true,
  sort_order int default 0,
  created_at timestamptz default now()
);

alter table public.habits enable row level security;

create policy "Users can manage their own habits"
  on public.habits for all
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- =============================================
-- 7. HABIT_CHECK_INS — Check-ins quotidiens
-- =============================================
create table public.habit_check_ins (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  habit_id uuid not null references public.habits(id) on delete cascade,
  check_date date not null default current_date,
  completed boolean default false,
  value int default 0,  -- pour les habits quantifiés (ex: nombre d'appels)
  created_at timestamptz default now(),
  unique(habit_id, check_date)
);

alter table public.habit_check_ins enable row level security;

create policy "Users can manage their own check-ins"
  on public.habit_check_ins for all
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- =============================================
-- 8. ADMIN_NOTES — Notes de Mathéo sur les membres
-- =============================================
create table public.admin_notes (
  id uuid primary key default uuid_generate_v4(),
  admin_id uuid not null references public.profiles(id),
  member_id uuid not null references public.profiles(id) on delete cascade,
  note text not null,
  note_type text default 'general' check (note_type in ('general', 'alert', 'validation', 'call_recap')),
  created_at timestamptz default now()
);

alter table public.admin_notes enable row level security;

create policy "Only admins can manage notes"
  on public.admin_notes for all
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and is_admin = true
    )
  );

-- =============================================
-- 9. VIEWS UTILES
-- =============================================

-- Vue admin : résumé de chaque membre
create or replace view public.admin_member_summary as
select
  p.id,
  p.first_name,
  p.avatar_url,
  p.profile_type,
  p.current_stage,
  p.is_expert,
  p.member_number,
  p.joined_at,
  p.updated_at,
  -- Dernière action
  (select max(created_at) from public.actions where user_id = p.id) as last_action_at,
  -- Nombre d'actions cette semaine
  (select count(*) from public.actions
   where user_id = p.id
   and created_at > now() - interval '7 days') as actions_this_week,
  -- Streak d'habitudes (jours consécutifs avec au moins 1 check-in)
  (select count(distinct check_date) from public.habit_check_ins
   where user_id = p.id and completed = true
   and check_date > now() - interval '30 days') as active_days_30d,
  -- Progression de l'étage actuel
  (select progress_percent from public.stage_progress
   where user_id = p.id and stage_number = p.current_stage) as current_stage_progress
from public.profiles p
order by p.current_stage desc, p.updated_at desc;

-- =============================================
-- 10. INDEXES
-- =============================================
create index idx_actions_user_date on public.actions(user_id, created_at desc);
create index idx_habit_checkins_user_date on public.habit_check_ins(user_id, check_date desc);
create index idx_stage_progress_user on public.stage_progress(user_id);
create index idx_hell_week_user on public.hell_week_days(user_id);
create index idx_profiles_stage on public.profiles(current_stage);
create index idx_profiles_admin on public.profiles(is_admin) where is_admin = true;

-- =============================================
-- DONE
-- =============================================
-- Pour rendre un utilisateur admin (Mathéo) :
-- update public.profiles set is_admin = true where first_name = 'Mathéo';
--
-- Pour rendre un utilisateur expert :
-- update public.profiles set is_expert = true where first_name = 'Rémi';
