-- AIMUN STUDIO — Supabase migration 001
-- Berdasarkan database/schema_v1_draft.sql (repo carpon-aimun-studio), disesuaikan untuk Supabase:
--  * kolom owner_id + Row Level Security (satu pemilik)
--  * GRANT eksplisit untuk role authenticated (Data API Supabase)
--  * bucket storage privat
-- Belum dijalankan. Jalankan sekali di Supabase SQL Editor pada proyek BARU/kosong.

begin;

create extension if not exists pgcrypto;

-- ===== Enum =====
create type public.project_status as enum ('draft','active','on_hold','completed','archived');
create type public.workflow_stage as enum (
  'research','ideation','script','storyboard','visual_consistency','production_qc'
);
create type public.stage_status as enum (
  'not_started','queued','running','needs_review','approved','revision_requested',
  'blocked','failed','completed','stale','cancelled'
);
create type public.artifact_status as enum (
  'draft','needs_review','approved','revision_requested','blocked','completed','stale'
);
create type public.approval_decision as enum ('approved','revision_requested');
create type public.job_status as enum ('queued','running','succeeded','failed','cancelled');
create type public.media_visibility as enum ('private','public');

-- ===== Tabel =====
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null check (length(trim(title)) between 1 and 160),
  brief text not null default '',
  status public.project_status not null default 'draft',
  target_runtime_seconds integer check (target_runtime_seconds is null or target_runtime_seconds > 0),
  target_aspect_ratios text[] not null default array['16:9','9:16']::text[],
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.project_stages (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  stage_key public.workflow_stage not null,
  status public.stage_status not null default 'not_started',
  current_artifact_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (project_id, stage_key)
);

create table public.stage_runs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  stage_id uuid not null references public.project_stages(id) on delete cascade,
  stage_key public.workflow_stage not null,
  status public.stage_status not null default 'queued',
  attempt integer not null default 1 check (attempt > 0),
  idempotency_key text not null unique check (length(idempotency_key) between 16 and 200),
  input_artifact_ids uuid[] not null default '{}',
  output_artifact_id uuid,
  progress_percent integer not null default 0 check (progress_percent between 0 and 100),
  error_code text,
  error_message_safe text,
  authorization_id uuid,
  created_at timestamptz not null default now(),
  started_at timestamptz,
  finished_at timestamptz
);

create table public.artifacts (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  stage_key public.workflow_stage not null,
  version integer not null check (version > 0),
  status public.artifact_status not null default 'draft',
  content_type text not null default 'application/json',
  content_json jsonb,
  content_text text,
  skill_path text,
  skill_version text,
  skill_content_hash text,
  provider_name text,
  provider_model text,
  validation_passed boolean not null default false,
  validation_warnings jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  unique (project_id, stage_key, version),
  check (content_json is not null or content_text is not null)
);

create table public.artifact_dependencies (
  artifact_id uuid not null references public.artifacts(id) on delete cascade,
  depends_on_artifact_id uuid not null references public.artifacts(id) on delete restrict,
  primary key (artifact_id, depends_on_artifact_id),
  check (artifact_id <> depends_on_artifact_id)
);

alter table public.project_stages
  add constraint project_stages_current_artifact_fk
  foreign key (current_artifact_id) references public.artifacts(id) on delete set null;
alter table public.stage_runs
  add constraint stage_runs_output_artifact_fk
  foreign key (output_artifact_id) references public.artifacts(id) on delete set null;

create table public.approvals (
  id uuid primary key default gen_random_uuid(),
  artifact_id uuid not null references public.artifacts(id) on delete restrict,
  decision public.approval_decision not null,
  note text not null default '',
  actor_label text not null default 'creator',
  decided_at timestamptz not null default now()
);

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  stage_run_id uuid not null references public.stage_runs(id) on delete cascade,
  job_type text not null,
  status public.job_status not null default 'queued',
  idempotency_key text not null unique,
  progress_percent integer not null default 0 check (progress_percent between 0 and 100),
  provider_job_id text,
  error_code text,
  error_message_safe text,
  created_at timestamptz not null default now(),
  started_at timestamptz,
  finished_at timestamptz
);

create table public.characters (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  character_code text not null unique,
  display_name text not null,
  approval_status text not null default 'draft'
    check (approval_status in ('draft','in_review','approved','retired')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.character_versions (
  id uuid primary key default gen_random_uuid(),
  character_id uuid not null references public.characters(id) on delete cascade,
  version integer not null check (version > 0),
  bible_content jsonb not null,
  approval_status text not null default 'draft'
    check (approval_status in ('draft','in_review','approved','superseded')),
  created_at timestamptz not null default now(),
  unique (character_id, version)
);

create table public.character_assets (
  id uuid primary key default gen_random_uuid(),
  character_version_id uuid not null references public.character_versions(id) on delete cascade,
  reference_code text not null,
  asset_type text not null,
  variant text,
  storage_visibility public.media_visibility not null default 'private',
  storage_key text not null,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes >= 0),
  sha256 text,
  approval_status text not null default 'draft'
    check (approval_status in ('draft','approved','rejected')),
  created_at timestamptz not null default now(),
  unique (character_version_id, reference_code)
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  artifact_id uuid references public.artifacts(id) on delete set null,
  media_type text not null,
  role text not null default '',
  storage_visibility public.media_visibility not null default 'private',
  storage_key text not null,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes >= 0),
  sha256 text,
  width integer check (width is null or width > 0),
  height integer check (height is null or height > 0),
  duration_ms bigint check (duration_ms is null or duration_ms >= 0),
  approval_status text not null default 'draft'
    check (approval_status in ('draft','in_review','approved','rejected')),
  created_at timestamptz not null default now()
);

create table public.provider_usage (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  job_id uuid references public.jobs(id) on delete set null,
  provider text not null,
  model text,
  usage_units jsonb not null default '{}'::jsonb,
  estimated_cost numeric(12,6),
  actual_cost numeric(12,6),
  currency char(3) not null default 'USD',
  recorded_at timestamptz not null default now()
);

create table public.audit_events (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  actor_label text not null default 'creator',
  action text not null,
  target_type text not null,
  target_id uuid,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- ===== Index =====
create index projects_owner_idx on public.projects(owner_id);
create index project_stages_project_status_idx on public.project_stages(project_id, status);
create index stage_runs_project_created_idx on public.stage_runs(project_id, created_at desc);
create index stage_runs_status_idx on public.stage_runs(status);
create index artifacts_project_stage_created_idx on public.artifacts(project_id, stage_key, created_at desc);
create index artifact_dependencies_dependency_idx on public.artifact_dependencies(depends_on_artifact_id);
create index approvals_artifact_decided_idx on public.approvals(artifact_id, decided_at desc);
create index jobs_status_created_idx on public.jobs(status, created_at);
create index media_assets_project_type_idx on public.media_assets(project_id, media_type);
create index character_versions_character_idx on public.character_versions(character_id, version desc);
create index audit_events_target_idx on public.audit_events(target_type, target_id, created_at desc);

-- ===== updated_at trigger =====
create or replace function public.set_updated_at()
returns trigger language plpgsql
set search_path = ''
as $$ begin new.updated_at = now(); return new; end; $$;

create trigger projects_set_updated_at before update on public.projects
  for each row execute function public.set_updated_at();
create trigger project_stages_set_updated_at before update on public.project_stages
  for each row execute function public.set_updated_at();
create trigger characters_set_updated_at before update on public.characters
  for each row execute function public.set_updated_at();

-- ===== Helper kepemilikan =====
create or replace function public.owns_project(p uuid)
returns boolean language sql stable
set search_path = ''
as $$ select exists (select 1 from public.projects where id = p and owner_id = (select auth.uid())); $$;

create or replace function public.owns_character(c uuid)
returns boolean language sql stable
set search_path = ''
as $$ select exists (select 1 from public.characters where id = c and owner_id = (select auth.uid())); $$;

-- ===== Row Level Security =====
alter table public.projects              enable row level security;
alter table public.project_stages        enable row level security;
alter table public.stage_runs            enable row level security;
alter table public.artifacts             enable row level security;
alter table public.artifact_dependencies enable row level security;
alter table public.approvals             enable row level security;
alter table public.jobs                  enable row level security;
alter table public.characters            enable row level security;
alter table public.character_versions    enable row level security;
alter table public.character_assets      enable row level security;
alter table public.media_assets          enable row level security;
alter table public.provider_usage        enable row level security;
alter table public.audit_events          enable row level security;

create policy own_projects on public.projects for all to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy own_project_stages on public.project_stages for all to authenticated
  using (public.owns_project(project_id)) with check (public.owns_project(project_id));
create policy own_stage_runs on public.stage_runs for all to authenticated
  using (public.owns_project(project_id)) with check (public.owns_project(project_id));
create policy own_artifacts on public.artifacts for all to authenticated
  using (public.owns_project(project_id)) with check (public.owns_project(project_id));
create policy own_artifact_deps on public.artifact_dependencies for all to authenticated
  using (exists (select 1 from public.artifacts a where a.id = artifact_id and public.owns_project(a.project_id)))
  with check (exists (select 1 from public.artifacts a where a.id = artifact_id and public.owns_project(a.project_id)));
create policy own_approvals on public.approvals for all to authenticated
  using (exists (select 1 from public.artifacts a where a.id = artifact_id and public.owns_project(a.project_id)))
  with check (exists (select 1 from public.artifacts a where a.id = artifact_id and public.owns_project(a.project_id)));
create policy own_jobs on public.jobs for all to authenticated
  using (exists (select 1 from public.stage_runs r where r.id = stage_run_id and public.owns_project(r.project_id)))
  with check (exists (select 1 from public.stage_runs r where r.id = stage_run_id and public.owns_project(r.project_id)));
create policy own_characters on public.characters for all to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy own_character_versions on public.character_versions for all to authenticated
  using (public.owns_character(character_id)) with check (public.owns_character(character_id));
create policy own_character_assets on public.character_assets for all to authenticated
  using (exists (select 1 from public.character_versions v where v.id = character_version_id and public.owns_character(v.character_id)))
  with check (exists (select 1 from public.character_versions v where v.id = character_version_id and public.owns_character(v.character_id)));
create policy own_media_assets on public.media_assets for all to authenticated
  using (public.owns_project(project_id)) with check (public.owns_project(project_id));
create policy own_provider_usage on public.provider_usage for all to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy own_audit_events on public.audit_events for all to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

-- ===== GRANT eksplisit (Data API) =====
revoke all on all tables in schema public from anon;
grant usage on schema public to authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;

-- ===== Storage privat =====
-- Batas 50 MB = batas upload paket gratis Supabase.
insert into storage.buckets (id, name, public, file_size_limit)
values ('studio-private-media', 'studio-private-media', false, 52428800)
on conflict (id) do nothing;

-- Aturan path: <user_id>/<project_id>/<file>
create policy "media_owner_select" on storage.objects for select to authenticated
  using (bucket_id = 'studio-private-media' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "media_owner_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'studio-private-media' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "media_owner_update" on storage.objects for update to authenticated
  using (bucket_id = 'studio-private-media' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "media_owner_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'studio-private-media' and (storage.foldername(name))[1] = (select auth.uid())::text);

commit;
