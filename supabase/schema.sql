create extension if not exists pgcrypto;

create table if not exists public.staff_profiles (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete cascade,
  discord_user_id text unique,
  staff_id text unique not null,
  display_name text not null,
  email text,
  avatar_url text,
  status text not null default 'pending' check (status in ('pending','active','suspended','inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.portal_roles (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  priority integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.staff_role_assignments (
  staff_profile_id uuid not null references public.staff_profiles(id) on delete cascade,
  role_id uuid not null references public.portal_roles(id) on delete cascade,
  assigned_at timestamptz not null default now(),
  primary key (staff_profile_id, role_id)
);

create table if not exists public.discord_role_mappings (
  discord_role_id text primary key,
  portal_role_id uuid not null references public.portal_roles(id) on delete cascade
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  status text not null default 'created' check (status in ('created','assigned','in_progress','submitted','under_review','approved','revision_required')),
  priority text not null default 'normal' check (priority in ('low','normal','high','urgent')),
  due_at timestamptz,
  created_by uuid references public.staff_profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.task_assignments (
  task_id uuid not null references public.tasks(id) on delete cascade,
  staff_profile_id uuid not null references public.staff_profiles(id) on delete cascade,
  assigned_at timestamptz not null default now(),
  primary key (task_id, staff_profile_id)
);

create table if not exists public.task_submissions (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references public.tasks(id) on delete cascade,
  submitted_by uuid not null references public.staff_profiles(id),
  notes text not null default '',
  evidence_urls text[] not null default '{}',
  review_status text not null default 'under_review' check (review_status in ('under_review','approved','revision_required')),
  reviewer_id uuid references public.staff_profiles(id),
  review_notes text,
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  created_by uuid references public.staff_profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  staff_profile_id uuid not null references public.staff_profiles(id) on delete cascade,
  title text not null,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.staff_profiles(id),
  action text not null,
  target_type text,
  target_id uuid,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

alter table public.staff_profiles enable row level security;
alter table public.portal_roles enable row level security;
alter table public.staff_role_assignments enable row level security;
alter table public.discord_role_mappings enable row level security;
alter table public.tasks enable row level security;
alter table public.task_assignments enable row level security;
alter table public.task_submissions enable row level security;
alter table public.announcements enable row level security;
alter table public.notifications enable row level security;
alter table public.activity_logs enable row level security;

-- Deliberately no permissive policies are created here. Add policies only after
-- defining the trusted staff/admin authorization model and server-side provisioning.
