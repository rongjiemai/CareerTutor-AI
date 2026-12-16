create extension if not exists "pgcrypto";

create or replace function public.set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  headline text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  file_name text not null,
  storage_path text not null,
  status text not null default 'uploaded' check (status in ('uploaded','processing','ready','error')),
  parsed_content jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.target_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  company text not null,
  description text not null,
  parsed_requirements jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.career_analyses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  resume_id uuid not null references public.resumes(id) on delete cascade,
  target_job_id uuid not null references public.target_jobs(id) on delete cascade,
  match_score smallint check (match_score between 0 and 100),
  strengths jsonb not null default '[]',
  skill_gaps jsonb not null default '[]',
  recommendations jsonb not null default '[]',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.roadmaps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  career_analysis_id uuid not null references public.career_analyses(id) on delete cascade,
  title text not null,
  status text not null default 'active' check (status in ('draft','active','completed','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.roadmap_items (
  id uuid primary key default gen_random_uuid(),
  roadmap_id uuid not null references public.roadmaps(id) on delete cascade,
  title text not null,
  skill text not null,
  position integer not null,
  status text not null default 'not_started' check (status in ('not_started','in_progress','completed')),
  estimated_hours integer check (estimated_hours >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (roadmap_id, position)
);

create table public.learning_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  roadmap_item_id uuid not null references public.roadmap_items(id) on delete cascade,
  progress_percent smallint not null default 0 check (progress_percent between 0 and 100),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, roadmap_item_id)
);

create index resumes_user_id_idx on public.resumes(user_id);
create index target_jobs_user_id_idx on public.target_jobs(user_id);
create index career_analyses_user_id_idx on public.career_analyses(user_id);
create index roadmaps_user_id_idx on public.roadmaps(user_id);
create index roadmap_items_roadmap_id_idx on public.roadmap_items(roadmap_id);
create index learning_progress_user_id_idx on public.learning_progress(user_id);

create trigger profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();
create trigger resumes_updated_at before update on public.resumes for each row execute function public.set_updated_at();
create trigger target_jobs_updated_at before update on public.target_jobs for each row execute function public.set_updated_at();
create trigger career_analyses_updated_at before update on public.career_analyses for each row execute function public.set_updated_at();
create trigger roadmaps_updated_at before update on public.roadmaps for each row execute function public.set_updated_at();
create trigger roadmap_items_updated_at before update on public.roadmap_items for each row execute function public.set_updated_at();
create trigger learning_progress_updated_at before update on public.learning_progress for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.resumes enable row level security;
alter table public.target_jobs enable row level security;
alter table public.career_analyses enable row level security;
alter table public.roadmaps enable row level security;
alter table public.roadmap_items enable row level security;
alter table public.learning_progress enable row level security;

create policy "users manage own profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "users manage own resumes" on public.resumes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users manage own target jobs" on public.target_jobs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users manage own analyses" on public.career_analyses for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users manage own roadmaps" on public.roadmaps for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users manage own roadmap items" on public.roadmap_items for all using (exists (select 1 from public.roadmaps r where r.id = roadmap_id and r.user_id = auth.uid())) with check (exists (select 1 from public.roadmaps r where r.id = roadmap_id and r.user_id = auth.uid()));
create policy "users manage own progress" on public.learning_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin insert into public.profiles (id, full_name) values (new.id, new.raw_user_meta_data ->> 'full_name'); return new; end;
$$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
