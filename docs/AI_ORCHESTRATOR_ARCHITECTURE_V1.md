# CARPON AIMUN STUDIO
## AI Orchestrator Architecture V1

**Status:** Architecture proposal  
**Scope:** First implementation design for a single-creator, Android-first production studio  
**Primary rule:** AI may prepare work automatically, but approval gates, paid actions, and final delivery remain under creator control.

## 1. Purpose

The AI Orchestrator is the backend coordinator that turns CARPON's six written skills into an executable production workflow. It loads the right skill instructions, supplies approved project context, calls an AI model or media provider through a controlled adapter, stores the resulting artifact, and updates the stage state.

The orchestrator is not itself a model, image generator, video generator, or renderer. It is the traffic controller between:
- the mobile-first PWA;
- project and character data;
- the six custom skills;
- AI model providers;
- voice, image, and video providers;
- media rendering workers;
- object storage and the creator's approval actions.

## 2. Design principles

1. **One creator, private workspace:** no public signup, team roles, or subscription system in the initial release.
2. **Android-first control:** the phone is used to create projects, review outputs, approve stages, monitor jobs, and download finished videos.
3. **Backend execution:** API keys and long-running work stay server-side. The browser must not call paid providers directly with secret keys.
4. **Skill-driven stages:** each stage loads only the skill(s) it needs and receives a bounded input package.
5. **Structured outputs:** stages return predictable JSON records plus human-readable content where useful.
6. **Approval-aware orchestration:** a downstream stage cannot consume an unapproved upstream artifact.
7. **Cost visibility:** estimate and show paid usage before execution where possible; require explicit authorization.
8. **Provider independence:** model and media vendors are accessed through adapters, not hard-coded into workflow logic.
9. **Traceability:** every output records its input versions, skill version, provider/model, job, and approval state.
10. **Recoverability:** jobs can fail, retry safely, and resume without silently duplicating paid work.

## 3. System context

\`\`\`text
Android PWA
   |
   | HTTPS / authenticated single-user session
   v
Backend API
   |
   +--> Project & Workflow Service
   |       +--> Stage State Machine
   |       +--> Approval Service
   |       +--> Artifact/Version Registry
   |
   +--> Orchestrator
   |       +--> Skill Loader (six custom SKILL.md files)
   |       +--> Context Builder
   |       +--> AI Model Adapter
   |       +--> Media Provider Adapters
   |       +--> Cost/Permission Gate
   |
   +--> Job Queue ---> Worker(s)
   |                    +--> AI requests
   |                    +--> Voice/image/video provider tasks
   |                    +--> FFmpeg/render tasks
   |
   +--> Database
   +--> Object Storage
   +--> Audit / Usage Log
\`\`\`

The GitHub repository is the source of truth for application code, documentation, and versioned skill instructions. It is not the media archive. Generated images, audio, and video belong in object storage.

## 4. Main components and responsibilities

### 4.1 PWA frontend

Responsibilities:
- create and edit project briefs;
- show the current workflow stage and status;
- display research, concepts, scripts, storyboards, and QC reports;
- preview available media;
- request revisions;
- approve or reject a specific artifact version;
- show job progress and cost estimates;
- provide final video playback and download.

The frontend is not trusted to enforce permissions or approval rules. The backend validates every action.

### 4.2 Backend API

Responsibilities:
- validate requests and user session;
- read/write project data;
- create stage runs and background jobs;
- enforce approval and cost gates;
- issue short-lived media access links;
- return job status and artifact metadata.

The initial release can use one private owner account with secure authentication. Avoid implementing multi-tenant roles until there is a real need.

### 4.3 Workflow and approval service

Responsibilities:
- maintain stage state;
- verify required predecessor artifacts;
- enforce allowed state transitions;
- record approval decisions against immutable artifact versions;
- invalidate or flag downstream outputs when an upstream artifact changes.

Approval belongs to an artifact version, not merely to a project or stage name. If a script changes after approval, the new script version is unapproved and dependent storyboard/production outputs must be marked stale.

### 4.4 Skill loader

Responsibilities:
- load the exact approved skill version from the repository or a versioned deployment bundle;
- record skill path, version/commit, and content hash;
- provide only relevant skill instructions to the model;
- reject missing or unreviewed skill packages.

Do not fetch arbitrary skill instructions from user-provided URLs at runtime. Production should use pinned, reviewed skill versions.

### 4.5 Context builder

Build a bounded context package for each stage:
- current project brief;
- approved upstream artifacts;
- relevant character bibles and reference IDs;
- relevant source/claim records;
- stage-specific instructions;
- output contract and validation rules.

Do not send the entire project history to every model call. Include only the material needed for the current task. Sensitive credentials must never be part of model context.

### 4.6 AI model adapter

Provide a consistent interface for text/reasoning model calls:
- provider and model selection;
- request/response normalization;
- timeout and retry policy;
- token/usage reporting where available;
- structured-output validation;
- error mapping.

The first implementation should use one approved text-model provider behind this interface. Add another provider only when there is a practical need.

### 4.7 Media provider adapters

Keep separate adapters for:
- text-to-speech and voice;
- image generation/editing;
- video generation;
- music and sound effects, if later required.

Each adapter must expose supported capabilities, input constraints, estimated cost when available, job status, output metadata, and provider errors. A provider that cannot estimate cost must be marked as cost-uncertain before execution.

### 4.8 Render worker

A background worker assembles approved media into video outputs. It may use FFmpeg or a managed rendering service. It must:
- run outside the mobile browser;
- use isolated temporary workspaces;
- validate input media;
- record render settings;
- write versioned outputs;
- clean up temporary files safely;
- report progress and failures.

Do not promise local desktop-grade rendering on the Android phone.

### 4.9 Database and object storage

Database stores structured metadata and workflow state. Object storage holds large media files. Do not store video binaries in relational database rows or Git.

## 5. Six-skill workflow mapping

| Order | Stage | Skill | Main input | Main output | Approval gate |
|---|---|---|---|---|---|
| 1 | Research | Research & Fact Checking | Brief, questions | Research dossier, claim ledger | Factual framing |
| 2 | Ideation | Content Ideation | Brief, research | Concept options, recommendation | Select concept |
| 3 | Script | Scriptwriting | Approved concept, research | Timed script, narration, claim links | Approve script |
| 4 | Storyboard | Storyboard Direction | Approved script, character rules | Shot list, staging, continuity | Approve storyboard |
| 5 | Visual consistency | Character & Visual Consistency | Shot plan, character bibles, references | Identity locks, staging/review records | Approve key frames/references |
| 6 | Production/QC | Video Production & Quality Control | Approved assets, edit plan, export specs | Render manifest, QC report, delivery record | Paid-action authorization and final creator approval |

Important: stage 6 is a coordination and QC skill. Actual voice/image/video generation and rendering are separate provider/worker jobs. A stage can create one or more child jobs.

## 6. Workflow state machine

### 6.1 Stage states

Use these canonical states:

- \`not_started\`
- \`queued\`
- \`running\`
- \`needs_review\`
- \`approved\`
- \`revision_requested\`
- \`blocked\`
- \`failed\`
- \`completed\`
- \`stale\`
- \`cancelled\`

Do not use \`completed\` to mean creator-approved. Completion means the stage operation has finished; approval is a separate state/record.

### 6.2 Allowed transitions

\`\`\`text
not_started -> queued
queued -> running | cancelled
running -> needs_review | completed | blocked | failed
needs_review -> approved | revision_requested | blocked
revision_requested -> queued
approved -> stale
completed -> needs_review | approved
blocked -> queued | cancelled
failed -> queued | cancelled
stale -> queued
\`\`\`

A stage may be marked \`approved\` only when a creator approval record exists for the exact artifact version. Some internal stages may be auto-completed without creator approval, but this must be explicitly configured per stage and must not bypass required gates.

### 6.3 Dependency invalidation

If an upstream artifact changes:
- mark dependent artifacts as \`stale\`;
- preserve their historical versions;
- do not delete previously approved work;
- show which downstream stages need review or regeneration;
- require creator approval again where the new version changes a gated artifact.

Example: approving a revised script makes the prior storyboard stale. It does not erase the previous storyboard or silently approve a newly generated one.

## 7. Standard stage execution lifecycle

1. **Request:** frontend asks to run a stage.
2. **Validate:** backend checks project, permissions, inputs, predecessor approvals, and current versions.
3. **Estimate:** calculate model usage, provider cost, render resources, and storage needs where available.
4. **Authorize:** if paid or uncertain-cost execution is involved, require explicit creator confirmation.
5. **Queue:** create a stage run and background job with a unique idempotency key.
6. **Prepare:** load pinned skill, build bounded context, and validate output schema.
7. **Execute:** call the model/provider through the correct adapter.
8. **Validate result:** check required fields, references, safety constraints, and output completeness.
9. **Persist:** save artifact metadata and file objects; never overwrite prior versions.
10. **Review:** set the stage to \`needs_review\` or \`completed\` according to its gate.
11. **Approve/revise:** record creator action against the exact version.
12. **Continue:** enable the next stage only after dependencies and gates pass.

For long-running media generation, the worker polls or receives provider callbacks and updates the job. The frontend reads job status; it does not hold a request open for the duration of a render.

## 8. Structured artifact contract

Every stage output should have a common envelope:

\`\`\`json
{
  "artifact_id": "uuid",
  "project_id": "uuid",
  "stage": "script",
  "version": 1,
  "status": "needs_review",
  "created_at": "ISO-8601 timestamp",
  "input_artifact_ids": ["uuid"],
  "skill": {
    "path": "skills/custom/scriptwriting/SKILL.md",
    "version": "git-commit-or-release",
    "content_hash": "sha256"
  },
  "provider": {
    "name": "provider-id",
    "model": "model-id"
  },
  "content_type": "text/markdown",
  "content": {},
  "validation": {
    "passed": true,
    "warnings": []
  }
}
\`\`\`

This is a conceptual contract. Use actual generated UUIDs, timestamps, provider identifiers, and hashes at runtime. Never insert placeholder values into a real production record.

Each stage also defines its own payload schema. Examples:
- research: source register, claim ledger, evidence status;
- ideation: concepts, scoring, recommendation;
- script: scenes, narration segments, durations, claim references;
- storyboard: shots, timings, camera, staging, character IDs;
- consistency: reference manifest, identity lock, review findings;
- production/QC: media manifest, render settings, defect list, delivery status.

Store large media in object storage and place its storage key, checksum, MIME type, size, and metadata in the artifact record.

## 9. Initial data model

The first database schema should be small but version-aware.

| Table | Purpose | Key fields |
|---|---|---|
| projects | One video project | id, title, brief, status, created_at |
| project_stages | Current state per stage | id, project_id, stage_key, status, current_artifact_id |
| stage_runs | Each execution attempt | id, stage_id, status, idempotency_key, started_at, finished_at |
| artifacts | Immutable output versions | id, project_id, stage_key, version, content, storage_key, status |
| artifact_dependencies | Input/output lineage | artifact_id, depends_on_artifact_id |
| approvals | Creator decisions | id, artifact_id, decision, note, decided_at |
| characters | Stable character identities | id, character_code, display_name, status |
| character_versions | Versioned character bibles | id, character_id, version, bible_artifact_id, approval_status |
| character_assets | Approved references | id, character_version_id, asset_type, storage_key, approval_status |
| jobs | Background work | id, stage_run_id, job_type, status, progress, error_code |
| provider_usage | Cost and usage ledger | id, job_id, provider, model, units, estimated_cost, actual_cost |
| media_assets | Project media inventory | id, project_id, media_type, storage_key, metadata, approval_status |
| audit_events | Important actions | id, actor, action, target_type, target_id, created_at |

Use database constraints and foreign keys. Add indexes for project_id, stage status, job status, and artifact dependencies. Store timestamps in UTC; display local time in the interface.

The existing Character System V1 remains the authority for character identity architecture. Avoid duplicating character-bible content across unrelated tables.

## 10. API surface (initial proposal)

Example endpoints; exact paths can be finalized during implementation.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/projects | Create project |
| GET | /api/projects | List creator's projects |
| GET | /api/projects/{id} | Project overview |
| PATCH | /api/projects/{id} | Update brief/metadata |
| POST | /api/projects/{id}/stages/{stage}/runs | Request a stage run |
| GET | /api/jobs/{id} | Read job progress |
| GET | /api/projects/{id}/artifacts | List artifact versions |
| GET | /api/artifacts/{id} | Read artifact metadata/content |
| POST | /api/artifacts/{id}/approve | Approve exact version |
| POST | /api/artifacts/{id}/request-revision | Request revision |
| POST | /api/projects/{id}/media | Register uploaded media |
| GET | /api/media/{id}/access | Obtain short-lived access URL |
| POST | /api/projects/{id}/exports | Request approved render/export |

Every endpoint must validate ownership, state transitions, payload size, and allowed file types. Never trust a project ID supplied by the browser without checking access.

## 11. Cost and approval gate

Before a paid or cost-uncertain action, show:
- action type and purpose;
- provider and model;
- requested output count/duration/resolution where relevant;
- estimated price or credit usage;
- what is unknown or variable;
- whether the action can be retried and whether retries may charge again.

Require an explicit confirmation tied to that job request. A general project approval is not permission for unlimited future spending.

Default behavior:
- free/local planning and text operations may run within configured limits;
- paid media generation remains disabled until explicitly configured and approved;
- retries of a paid job require careful idempotency checks;
- never auto-upgrade a provider plan or purchase credits.

## 12. Security and reliability

- Keep provider credentials in server-side secret storage.
- Use HTTPS and secure session handling.
- Restrict CORS to the app's known origin.
- Validate file type, size, and actual media content; do not trust filename extensions.
- Use short-lived signed URLs for private media.
- Keep worker temporary directories isolated per job.
- Apply timeouts, bounded retries, and exponential backoff for transient failures.
- Use idempotency keys to prevent duplicate jobs.
- Separate user-facing error messages from sensitive provider logs.
- Redact secrets and private data from logs.
- Pin skill versions and review repository changes before deployment.
- Do not execute scripts embedded in user-uploaded media or unreviewed community skills.
- Back up project metadata and approved media; test restoration.
- Record audit events for approvals, paid authorizations, provider changes, and delivery.

## 13. Android-first experience

Keep the first UI deliberately simple:

1. **Projects:** project cards and current stage.
2. **Workspace:** brief, stage outputs, and review controls.
3. **Jobs:** progress, failure reason, and retry action.
4. **Assets:** preview, version, approval state, and download.
5. **Costs:** estimated/actual usage by project and provider.

Use large touch targets, clear status labels, resumable uploads, and previews that work on mobile data. Avoid exposing technical configuration unless the creator opens an advanced section.

## 14. Implementation sequence

Build in small verified increments.

### Milestone A: Workflow foundation
- Define stage keys and state machine.
- Define artifact envelope and versioning.
- Implement project/stage/artifact/approval tables.
- Add tests for approval gates and stale dependency invalidation.

### Milestone B: Text orchestration
- Load pinned custom skills from the repository.
- Build bounded context packages.
- Connect one text model through an adapter.
- Implement Research, Ideation, Script, and Storyboard runs.
- Validate structured outputs and save versions.

### Milestone C: Creator review loop
- Display artifacts on Android.
- Approve or request revisions.
- Show stage and job states.
- Ensure a revised upstream artifact marks downstream work stale.

### Milestone D: Character and asset management
- Add character bible versions and approved references.
- Add media upload and object storage.
- Integrate visual-consistency manifests and review outputs.

### Milestone E: Media jobs and rendering
- Add provider adapters one at a time.
- Add cost estimates and explicit authorization.
- Add isolated render worker and export presets.
- Implement end-to-end QC and verified downloads.

Do not begin with every provider integration at once. Prove the text workflow and approval logic before adding expensive media operations.

## 15. Testing requirements

At minimum, automated tests must verify:
- a stage cannot run when a required predecessor is unapproved;
- an approval applies only to the exact artifact version;
- changing an upstream artifact marks dependent outputs stale;
- a duplicate request with the same idempotency key does not create a second paid job;
- failed jobs preserve logs and do not mark artifacts approved;
- provider timeouts and malformed responses are handled;
- media uploads reject unsupported or oversized files;
- private media cannot be accessed by an unrelated session;
- paid actions cannot execute without a matching authorization;
- final delivery is not marked complete until the file exists and is verified.

## 16. Out of scope for V1

- Multi-user collaboration and public accounts.
- Public marketplace for skills or templates.
- Autonomous publishing to social platforms.
- Automatic credit purchases or plan upgrades.
- Fully autonomous creative approval.
- Local AI/video rendering on Android.
- Hard dependency on a single model or media vendor.
- Automatic creation of future Aimun companion characters.

## 17. Definition of a working orchestrator

The first useful orchestrator is working when the creator can create a project on Android, run a text stage through a pinned skill, receive a validated versioned artifact, review and approve it, request a revision, and see downstream stages update correctly. This must work without triggering any paid media generation.

A finished MP4 pipeline is a later milestone. Do not describe the orchestrator as production-ready until the required provider, storage, worker, security, and end-to-end tests have actually passed.
