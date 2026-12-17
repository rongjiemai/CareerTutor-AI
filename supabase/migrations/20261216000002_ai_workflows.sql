alter table public.career_analyses
  add column if not exists resume_profile jsonb not null default '{}',
  add column if not exists job_requirements jsonb not null default '{}',
  add column if not exists score_dimensions jsonb not null default '{}',
  add column if not exists rationale text;

alter table public.roadmap_items
  add column if not exists outcome text,
  add column if not exists evidence_required text;

create table if not exists public.ai_interactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('tutor','resume_coach','interview')),
  prompt text not null,
  response jsonb not null,
  context jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists ai_interactions_user_id_idx on public.ai_interactions(user_id, created_at desc);
alter table public.ai_interactions enable row level security;

create policy "users manage own ai interactions"
  on public.ai_interactions for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

