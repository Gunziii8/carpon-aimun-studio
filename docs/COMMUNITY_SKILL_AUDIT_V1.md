# CARPON AIMUN STUDIO
## Community Skill & Architecture Audit (V1)

**Status:** Research baseline, not an installation manifest  
**Repository:** `Gunziii8/carpon-aimun-studio`  
**Last reviewed:** 2026-11-30

## Executive decision

CARPON should adopt selected methods and reusable workflows, not import large skill bundles wholesale. Community projects are references until their exact files, licenses, scripts, dependencies, and runtime compatibility have been reviewed.

The production runtime should separate:
1. **Creative reasoning:** Claude API plus versioned Agent Skills.
2. **Orchestration:** CARPON backend, stage state, approvals, retries, and cost checks.
3. **Media execution:** separate provider adapters for image, video, voice, storage, and rendering.
4. **Creator control:** mobile-first PWA for review, approval, correction, and export.

Claude Agent Skills do not replace media providers or a rendering worker. Do not assume that a skill can access the internet, install arbitrary dependencies, or run a complete FFmpeg pipeline inside its execution environment.

## Candidate review

| Candidate | Useful area | Decision | Main caveat |
|---|---|---|---|
| [OpenMontage](https://github.com/tjebastin/openmontage) | Agent-led video pipeline, approvals, production workflow | Study architecture; do not adopt wholesale | AGPL-3.0 and desktop/shell-oriented assumptions; assess license obligations before code reuse |
| [Automation Framework](https://github.com/leonelulloa/automation-framework) | Workflow orchestration, retries, n8n/Remotion/FFmpeg patterns | Reference patterns only | Example stack and deployment assumptions may require paid infrastructure |
| [EditAtlas Skills](https://github.com/EditAtlas/skills) | Video breakdown, sound analysis, media review, QC support | Shortlist selected skills for controlled testing | Python/FFmpeg and shell access required; beta status and optional network/model dependencies; telemetry must be reviewed and disabled where appropriate |
| [Screenwriting Skills](https://github.com/jtydhr88/screenwriting-skills) | Story structure, dialogue, scene craft, character writing | Adapt general workflow patterns; do not bulk import | Some material is Chinese-language and the exact license/attribution obligations must be checked before copying any content |
| [AI Film Skills](https://github.com/62656456/ai-film-skills) | Cinematic storyboarding and film direction | Further technical and license review | Need to inspect exact skill files, dependencies, and output schema before adoption |
| [Storyboard Skill](https://github.com/Chefy3x/storyboard-skill) | Converting a script into shot/storyboard material | Adapt only the useful output ideas | Appears oriented toward creator/on-camera workflows rather than Aimun-led animation |
| [Character Anchor Skill](https://github.com/hechucaixuanzhi/character-anchor-skill) | Character reference anchoring and variation control | Study and adapt its concept | Must verify runtime compatibility and inspect all executable content before use |
| [Style Consistency AI](https://github.com/GenielabsOpenSource/style-consistency-ai) | Visual consistency concepts | Do not reuse code pending commercial permission | Repository license is PolyForm Noncommercial, incompatible with planned commercial use without separate permission |
| [VoltAgent Awesome Agent Skills](https://github.com/VoltAgent/awesome-agent-skills) | Skill discovery | Discovery index only | Each linked skill requires its own review |
| [Composio Awesome Claude Skills](https://github.com/ComposioHQ/awesome-claude-skills) | Skill discovery | Discovery index only | Large directories are not quality or security guarantees |

## Adoption rules

A candidate can move from discovery to adoption only after all checks pass:

- Exact source repository, path, commit/version, author, and license are recorded.
- License permits the intended private and potential commercial use.
- Full skill instructions and all scripts are inspected.
- No hidden credential collection, unexpected network calls, destructive file operations, or unapproved telemetry.
- Runtime requirements are known and supported by the CARPON worker.
- Provider/API dependencies and estimated costs are documented.
- Output can be converted to a stable CARPON schema.
- A small offline or no-cost test passes before production use.

Do not copy code or substantial skill text from a repository whose license has not been confirmed. General ideas may inform independently written CARPON workflows.

## Recommended CARPON skill library V1

Build a small, connected set rather than a large catalogue:

1. `research-fact-checking`: claim extraction, source quality, evidence classification, uncertainty.
2. `content-ideation`: audience promise, angle, hook, novelty, feasibility.
3. `scriptwriting`: narrative structure, spoken Indonesian, pacing, retention, source-aware claims.
4. `storyboard-direction`: shot decomposition, visual storytelling, camera, continuity, sound.
5. `character-visual-consistency`: approved reference control, normal/horror variants, identity invariants.
6. `video-production-qc`: asset manifest, edit plan, technical QC, rights and export checks.

Potential later additions:
- `reference-video-breakdown` based on selected EditAtlas methods.
- `sound-design-review` based on selected EditAtlas methods.
- `subtitle-localization` after a dedicated Indonesian language QA workflow is defined.

## Runtime architecture decision

Use Claude API Agent Skills for reusable creative procedures, subject to the current Anthropic API documentation and feature requirements. Keep media execution outside the skill runtime:

- CARPON backend owns project state, approval gates, job queue, and audit trail.
- Claude adapter submits structured stage inputs and validates structured outputs.
- Media adapters call image/video/voice providers only after explicit authorization.
- A separate render worker runs FFmpeg or Remotion where supported.
- Object storage holds media; GitHub holds code, documentation, and versioned skill definitions only.

All secrets remain server-side. Do not commit API keys or user media to GitHub.

## Current status and next gate

**Not yet adopted:** no community skill has been installed into the production runtime. This audit records research candidates and design decisions only.

**Next technical gate:** finish exact-file and license review for the selected scriptwriting, storyboard, character-reference, and EditAtlas skills; then test the first CARPON-owned skill against a known script and compare its output with human review.

## Source notes

Repository links above are the primary discovery locations. This document is a project decision record, not a legal opinion or a guarantee that upstream repositories remain unchanged. Recheck license files and commit history at the exact version before reuse.
