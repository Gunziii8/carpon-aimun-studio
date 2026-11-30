-- CARPON AIMUN STUDIO — Initial database schema draft V1
-- STATUS: DRAFT ONLY. NOT EXECUTED.
-- Target: Floot-managed PostgreSQL.
-- Review this file and confirm resource/hosting costs before applying it.
-- This schema stores metadata and text only. Media bytes belong in object storage.

begin;

create extension if not exists pgcrypto;

create type public.project_status as enum (
  'draft', 'active', 'on_hold', 'completed', 'archived'
);

create type public.workflow_stage as enum (
  'research', 'ideation', 'script', 'storyboard',
  'visual_consistency', 'production_qc'
);

create type public.stage_status as enum (
  'not_started', 'queued', 'running', 'needs_review', 'approved',
  'revision_requested', 'blocked', 'failed', 'completed',
  'stale', 'cancelled'
);

create type public.artifact_status as enum (
  'draft', 'needs_review', 'approved', 'revision_requested',
  'blocked', 'completed', 'stale'
);

create type public.approval_decision as enum (
  'approved', 'revision_requested'
);

create type public.job_status as enum (
  'queued', 'running', 'succeeded', 'failed', 'cancelled'
);

create type public.media_visibility as enum ('private', 'public');

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(trim(title)) between 1 and 160),
  brief text not null default '',
  status public.project_status not null default 'draft',
  target_runtime_seconds integer check (target_runtime_seconds is null or target_runtime_seconds > 0),
  target_aspect_ratios text[] not null default array['9:16']::text[],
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
  character_code text not null unique,
  display_name text not null,
  approval_status text not null default 'draft'
    check (approval_status in ('draft', 'in_review', 'approved', 'retired')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.character_versions (
  id uuid primary key default gen_random_uuid(),
  character_id uuid not null references public.characters(id) on delete cascade,
  version integer not null check (version > 0),
  bible_content jsonb not null,
  approval_status text not null default 'draft'
    check (approval_status in ('draft', 'in_review', 'approved', 'superseded')),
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
    check (approval_status in ('draft', 'approved', 'rejected')),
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
    check (approval_status in ('draft', 'in_review', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

create table public.provider_usage (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.jobs(id) on delete set null,
  provider text not null,
  model text,
  usage_units jsonb not null default '{}'::jsonb,
  estimated_cost numeric(12, 6),
  actual_cost numeric(12, 6),
  currency char(3) not null default 'USD',
  recorded_at timestamptz not null default now()
);

create table public.audit_events (
  id uuid primary key default gen_random_uuid(),
  actor_label text not null default 'creator',
  action text not null,
  target_type text not null,
  target_id uuid,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index project_stages_project_status_idx
  on public.project_stages(project_id, status);
create index stage_runs_project_created_idx
  on public.stage_runs(project_id, created_at desc);
create index stage_runs_status_idx
  on public.stage_runs(status);
create index artifacts_project_stage_created_idx
  on public.artifacts(project_id, stage_key, created_at desc);
create index artifact_dependencies_dependency_idx
  on public.artifact_dependencies(depends_on_artifact_id);
create index approvals_artifact_decided_idx
  on public.approvals(artifact_id, decided_at desc);
create index jobs_status_created_idx
  on public.jobs(status, created_at);
create index media_assets_project_type_idx
  on public.media_assets(project_id, media_type);
create index character_versions_character_idx
  on public.character_versions(character_id, version desc);
create index audit_events_target_idx
  on public.audit_events(target_type, target_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger projects_set_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

create trigger project_stages_set_updated_at
before update on public.project_stages
for each row execute function public.set_updated_at();

create trigger characters_set_updated_at
before update on public.characters
for each row execute function public.set_updated_at();

commit;
