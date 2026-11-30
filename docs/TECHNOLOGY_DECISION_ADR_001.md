# Technology Decision ADR-001: MVP Backend and Storage

**Status:** Recommended, awaiting creator confirmation before provisioning  
**Date:** 2026-12-01  
**Decision scope:** AIMUN STUDIO MVP backend, database, and media storage

## Context

AIMUN STUDIO is a private, single-owner, Android-first production workspace. The first milestone needs project records, workflow stages, versioned artifacts, approvals, character references, job status, and a way to store/review small media assets. It does not yet need a multi-tenant backend or high-volume public API.

The Floot project currently has no connected database or storage resources. The account also has existing Supabase projects, but none is connected to this Floot project and none has been identified as the CARPON database. Do not connect or modify an existing Supabase project without explicit selection by the creator.

## Options considered

### Option A: Floot-managed PostgreSQL and storage

Advantages:
- Database and app backend are part of the existing Floot project.
- No separate database credential or cross-platform integration is required.
- PostgreSQL is standard and can be exported.
- Database compute scales to zero when idle.
- Floot storage supports private files and direct browser-to-storage uploads through signed URLs.
- Fewer moving parts for a one-owner MVP.

Constraints:
- Floot's documented free-plan file-storage allowance is 100 MB, with a 100 MB single-file upload limit.
- Multipart upload up to 5 GB requires a paid plan.
- Database, storage, and backend usage consume hosting allowance/credit; the free plan has no recurring monthly hosting allowance.
- Floot's backend work is limited to 15 minutes per task/run. Heavy or long video rendering should not be designed as one backend invocation.
- Floot's database and files are stored in the United States. The database's recovery history does not include uploaded files.
- Preview and published app use the same database. Preview tests that write data affect the live app too.

### Option B: Supabase as a separate backend

Advantages:
- Mature PostgreSQL, Auth, Storage, Realtime, and Edge Functions in one platform.
- Free plan currently lists 500 MB database, 1 GB storage, and a 50 MB maximum file upload.
- Existing account projects may be reusable if the creator identifies the intended project.

Constraints:
- Adds a second platform, credentials, security policies, monitoring, and operational surface.
- Requires explicit project selection and secure credential connection to Floot.
- Supabase Free projects pause after one week of inactivity and the free tier is limited to two active projects.
- Supabase changed Data API exposure defaults: new public-schema tables are not automatically exposed by default, and all projects are enforced under the new behavior from 2026-10-30. Any Supabase implementation must explicitly configure Data API grants/settings and RLS.
- It would not remove the need for a separate strategy for large video rendering.

### Option C: Split database and media storage across several providers

This may eventually be appropriate, for example Floot PostgreSQL for workflow state plus a dedicated object store for large media. It is not necessary to introduce multiple providers before the first workflow is proven.

## Recommendation

**Use Floot-managed PostgreSQL for the MVP workflow database and Floot private storage only for small working assets. Do not connect Supabase yet.**

Treat this as a provisional architecture recommendation. It becomes an accepted implementation decision only after the creator confirms the backend resource provisioning step and any associated hosting implications.

The initial database should hold structured metadata and text artifacts, never video/audio/image file bytes.

### Media storage boundary

- Small working files and previews may use Floot private storage within the account's available quota.
- Store only storage keys, checksums, MIME types, dimensions, durations, and other metadata in PostgreSQL.
- File bytes must upload directly from the browser to storage using a short-lived signed upload URL; do not proxy media bytes through an API endpoint or database row.
- Do not rely on Floot's free 100 MB limit for full-resolution MP4 archives.
- Before implementing large-media upload, compare current plan cost and a dedicated object-storage option. Do not activate a paid plan or storage service automatically.
- Keep a provider-neutral MediaStorageAdapter boundary so a future storage provider can replace or supplement Floot storage without changing project/workflow tables.

### Rendering boundary

- The PWA is a control and review surface, not a rendering machine.
- Short orchestration tasks may run in Floot backend workers.
- A video render that may exceed the 15-minute execution limit must use a dedicated rendering service/worker with resumable job state.
- Do not promise that a full MP4 render can reliably run inside one Floot endpoint/task.

## Security and privacy

- Keep database access server-side. The browser must never receive database credentials or provider secret keys.
- Publish privately for invited access when the app is ready; project visibility and published-app visibility are separate controls.
- Do not place sensitive project data in a preview link that may be shared.
- Keep Aimun reference assets private unless a specific public use is approved.
- Download periodic database exports and maintain an independent copy of irreplaceable media. Floot's database recovery history does not back up uploaded files.
- Do not store API keys, access tokens, or connection strings in GitHub.

## Cost guardrails

1. No database/storage resource is provisioned by this ADR.
2. No Supabase project is created, modified, or connected.
3. No paid plan, hosting top-up, AI API, media provider, or render service is activated.
4. Before provisioning, inspect the actual Floot plan/hosting allowance and explain the potential usage costs.
5. Obtain the creator's explicit go-ahead before any operation that may create a charge or consume a paid allowance.

## Revisit triggers

Reconsider Supabase or an external media store if:
- Floot hosting usage becomes consistently expensive;
- the media library exceeds the practical Floot storage quota;
- large MP4 files must remain in cloud storage long-term;
- the workflow needs longer-running compute than Floot's execution window;
- regional storage requirements become important;
- a confirmed Supabase project already exists for CARPON and offers a clear cost/complexity advantage.

## References

- [Floot database](https://floot.com/docs/platform/database)
- [Floot reliability and limits](https://floot.com/docs/platform/reliability-and-limits)
- [Floot security and data](https://floot.com/docs/platform/security-and-data)
- [Floot private publishing](https://floot.com/docs/projects/internal-publish)
- [Supabase pricing](https://supabase.com/pricing)
- [Supabase breaking changes](https://supabase.com/changelog?types=breaking-change)
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
