# CARPON AIMUN STUDIO
## Orchestrator Data Contracts V1

**Status:** Initial machine-readable contracts  
**Related architecture:** [AI Orchestrator Architecture V1](AI_ORCHESTRATOR_ARCHITECTURE_V1.md)

## 1. Why these contracts exist

The PWA, backend, orchestrator, workers, and AI adapters must agree on the shape and meaning of data. These contracts define the common envelope for stage artifacts and the execution record for a stage run.

The schemas are deliberately provider-neutral. They do not select a database, AI vendor, media generator, or hosting platform.

## 2. Canonical stage keys

Use these stable identifiers in APIs, database rows, logs, and code:

| Key | Human label | Skill path |
|---|---|---|
| \`research\` | Research & Fact Checking | \`skills/custom/research-fact-checking/SKILL.md\` |
| \`ideation\` | Content Ideation | \`skills/custom/content-ideation/SKILL.md\` |
| \`script\` | Scriptwriting | \`skills/custom/scriptwriting/SKILL.md\` |
| \`storyboard\` | Storyboard Direction | \`skills/custom/storyboard-direction/SKILL.md\` |
| \`visual_consistency\` | Character & Visual Consistency | \`skills/custom/character-visual-consistency/SKILL.md\` |
| \`production_qc\` | Video Production & Quality Control | \`skills/custom/video-production-qc/SKILL.md\` |

Do not use display labels as database keys. Display labels may change or be translated; stage keys should remain stable.

## 3. Artifact envelope

Every stage output is an immutable artifact version. A revision creates a new artifact ID or a new version record; it must not overwrite the previously approved content.

The common envelope includes:
- identity: artifact ID, project ID, stage key, version;
- lifecycle: status and creation timestamp;
- lineage: IDs of input artifacts;
- provenance: skill path, pinned skill version, and SHA-256 content hash;
- provider metadata when a model/provider was used;
- content type and stage-specific payload;
- validation results;
- media object metadata when the artifact references files.

Machine-readable schema: [artifact-envelope.schema.json](../schemas/artifact-envelope.schema.json).

### Artifact status meanings

- \`draft\`: generated or edited but not submitted for review.
- \`needs_review\`: ready for creator inspection.
- \`approved\`: creator approved this exact artifact version.
- \`revision_requested\`: creator asked for changes.
- \`blocked\`: cannot proceed due to a missing input or rule.
- \`completed\`: operation finished; this does not imply creator approval.
- \`stale\`: an upstream dependency changed and this artifact may no longer be valid.

A stale artifact remains in history. Never delete it just because a newer upstream version exists.

## 4. Stage run contract

A stage run is one execution attempt. A user retry creates a new run attempt, except a duplicate request with the same idempotency key must resolve to the existing run rather than creating duplicate work.

The run record includes:
- run and project IDs;
- stable stage key;
- run status and attempt number;
- idempotency key;
- input artifact IDs;
- output artifact ID, if created;
- timestamps and progress;
- safe error details;
- authorization ID when a paid or cost-uncertain operation required explicit confirmation.

Machine-readable schema: [stage-run.schema.json](../schemas/stage-run.schema.json).

### Run status meanings

- \`queued\`: accepted and waiting for a worker.
- \`running\`: actively executing.
- \`needs_review\`: output is ready for creator review.
- \`completed\`: run finished without an approval requirement.
- \`blocked\`: prerequisite or policy prevents execution.
- \`failed\`: execution failed.
- \`cancelled\`: stopped before successful completion.

## 5. Approval record rules

An approval must reference:
- exact artifact ID and version;
- decision: \`approved\` or \`revision_requested\`;
- decision timestamp;
- creator identity/session reference;
- optional note.

Approval must never be stored only as a boolean on the project. It is a decision about one immutable artifact version.

When a new artifact version is created:
1. the new version starts unapproved;
2. the previous version and approval remain in history;
3. dependent artifacts are checked for staleness;
4. the next gated stage remains locked until the new version is approved.

## 6. Dependency and staleness rules

Store explicit artifact dependencies. Do not infer lineage only from creation timestamps.

Example:
- research artifact R1 is approved;
- script artifact S1 depends on R1 and is approved;
- creator revises the research and approves R2;
- S1 becomes stale because its source changed;
- a revised script S2 must be created and approved before storyboard can proceed.

Not every upstream change necessarily invalidates every downstream artifact. The workflow service should use declared dependency edges and stage-specific invalidation rules, then show the creator which artifacts need review.

## 7. Validation rules

Before persisting an artifact:
- validate against the correct JSON Schema;
- verify all referenced input artifact IDs belong to the same project;
- verify the skill path and pinned version exist in the approved skill bundle;
- verify the skill content hash;
- verify any referenced media object exists and matches its checksum;
- reject unknown stage keys and unknown status values;
- reject a result that claims approval without an approval record.

Schema validation is necessary but not sufficient. Stage-specific validators must also check semantic requirements, such as source references in research, claim links in scripts, and valid character IDs in storyboards.

## 8. File and media references

Large media files belong in object storage, not inside JSON artifact payloads or the relational database.

Store only:
- storage key;
- MIME type;
- byte size;
- SHA-256 checksum;
- dimensions and duration when relevant;
- media role and project/shot/character references;
- approval and usage status.

Use short-lived signed URLs to preview or download private media. Never put permanent credentials or public write tokens in artifact metadata.

## 9. Error handling

Persist a stable error code and a safe user-facing message. Keep detailed provider stack traces and request diagnostics in restricted server logs, with secrets redacted.

Do not:
- expose API keys or provider authorization headers;
- mark failed runs as completed;
- create an approved artifact from a malformed response;
- retry a paid job blindly when provider completion is uncertain.

## 10. Contract versioning

These files define V1. If a breaking field or meaning change is needed:
1. create a V2 schema or explicitly version the contract;
2. migrate consumers deliberately;
3. preserve the ability to read historical artifacts;
4. update tests and documentation.

Avoid silently changing the meaning of an existing field.

## 11. First implementation tests

- valid artifact envelope passes schema validation;
- missing project/stage/version fields fail validation;
- unsupported stage keys fail validation;
- duplicate input artifact IDs fail validation;
- a run with an invalid status fails validation;
- an approval cannot target a nonexistent artifact version;
- a new upstream version marks dependent artifacts stale;
- duplicate idempotency key does not enqueue duplicate paid work;
- a failed run never creates an approved artifact;
- private media references are not exposed as unrestricted public URLs.

## 12. Implementation boundary

These contracts are ready to guide implementation, but they are not a running backend. No database, API, worker, storage bucket, or provider integration is created by adding these schema files to GitHub.
