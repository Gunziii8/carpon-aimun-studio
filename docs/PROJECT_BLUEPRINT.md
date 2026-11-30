# CARPON AIMUN STUDIO
## Project Blueprint

**Status:** Foundation draft  
**Product type:** Personal AI-assisted video production studio  
**Primary user:** One creator, operating primarily from an Android phone  
**Default output:** 9:16 vertical video

## 1. Vision

CARPON AIMUN STUDIO is a personal production workspace for creating engaging educational and entertainment videos. It combines AI-assisted research, ideation, writing, storyboarding, asset consistency, production, and quality control.

The goal is not to automate creative decisions blindly. AI prepares the work; the creator reviews and approves important milestones.

## 2. Content scope

Initial themes:
- Psychology and human behavior
- Horror and mystery
- Folklore, myths, and local stories
- Spiritual and unexplained topics, handled with clear distinctions between belief, testimony, and evidence
- Facts, misconceptions, and educational explainers
- Comedy and light entertainment

Every video should balance curiosity, entertainment, and useful information.

## 3. Product principles

1. **Creator approval:** Important outputs require review before moving to the next production stage.
2. **Evidence-aware:** Factual claims must be sourced and uncertainty must be stated.
3. **Character consistency:** Every character has an independent, versioned character bible. Aimun's approved references remain the canonical source for Aimun; future friends or guest characters receive separate identities and approved reference sets.
4. **Cost awareness:** Prefer free or low-cost workflows; never trigger paid generation without explicit approval.
5. **Modular providers:** AI models, voice tools, image/video generators, and render services must be replaceable.
6. **Mobile-first control:** The interface must be usable on Android.
7. **One project, multiple formats:** Keep one master production and adapt framing at export for 9:16, 16:9, 1:1, and 4:5.

## 4. Initial production pipeline

1. Project brief and topic
2. Research and fact-checking
3. Content angle and concept
4. Script draft
5. Storyboard and shot plan
6. Character and visual consistency review
7. Asset and voice production
8. Video generation and editing
9. Quality control
10. Export and archive

Each stage should save its output and record its status. The creator can revise or approve before the next stage.

## 5. Initial custom skills

Build and validate these six skills first:

1. Research & Fact Checking
2. Content Ideation
3. Scriptwriting
4. Storyboard Direction
5. Character & Visual Consistency
6. Video Production & Quality Control

A skill is a reusable instruction and workflow package. It is not itself an AI model or a media-generation engine. The application runtime must load the skill instructions and call the appropriate model or provider.

## 6. High-level architecture

- **Frontend:** Mobile-first web app / PWA
- **Backend:** Secure orchestration API for projects, jobs, and provider calls
- **Database:** Project metadata, stage outputs, approvals, job status, character records, character versions, cast membership, and shot-level character continuity
- **Object storage:** Images, audio, video, and exported files
- **AI orchestration:** Model adapter plus skill loader
- **Media services:** Replaceable voice, image, video, and rendering providers
- **Repository:** Source code, documentation, prompts, and skill definitions

See [AI Orchestrator Architecture V1](AI_ORCHESTRATOR_ARCHITECTURE_V1.md) for the component boundaries, workflow state machine, artifact contracts, initial data model, API proposal, cost gates, security controls, and implementation milestones.
See [Orchestrator Data Contracts V1](ORCHESTRATOR_DATA_CONTRACTS_V1.md) and the machine-readable [artifact envelope schema](../schemas/artifact-envelope.schema.json) and [stage run schema](../schemas/stage-run.schema.json) for the V1 data contracts.
See [Technology Decision ADR-001](TECHNOLOGY_DECISION_ADR_001.md) for the provisional backend/storage recommendation and [database schema draft V1](../database/schema_v1_draft.sql) for the unexecuted initial SQL structure. Neither database nor storage has been provisioned yet.

Secrets and API keys must stay server-side. Never commit credentials to this repository.

## 7. Cost and safety guardrails

- No paid API or generation call without explicit creator approval.
- Show estimated cost or credit use before paid operations where the provider exposes it.
- Keep a record of provider, model, settings, and output for each generation.
- Do not present unsupported claims as facts.
- Do not use copyrighted music or media without an appropriate license.
- Preserve approved Aimun references; do not redesign the character without approval. Future characters must have separate approved character bibles and must never be blended into Aimun's identity.

## 8. Suggested repository layout

```text
carpon-aimun-studio/
├── app/                  # Frontend application
├── backend/              # API and orchestration
├── docs/
│   ├── PROJECT_BLUEPRINT.md
│   ├── PRODUCTION_WORKFLOW.md
│   └── character-bible/
├── skills/
│   ├── community/
│   └── custom/
├── tests/
├── .gitignore
└── README.md
```

Directories will become real Git-tracked folders when they contain files.

## 9. Development phases

### Phase 1: Foundation
- Confirm project requirements and repository conventions
- Document workflow and character constraints
- Define skill format and review process

### Phase 2: Production planning
- Build the six custom skills
- Define structured outputs between stages
- Create approval and revision checkpoints

### Phase 3: Working application
- Implement project creation and persistence
- Connect the AI orchestration layer
- Add secure provider configuration
- Add asset storage and job tracking

### Phase 4: Media pipeline
- Integrate voice and visual generation providers through adapters
- Add automated editing/rendering
- Add export presets and quality checks

### Phase 5: Pilot and refinement
- Run one complete video through the pipeline
- Measure time, quality, reliability, and cost
- Fix bottlenecks before expanding features

## 10. Definition of a successful first release

A creator can start a project, enter a topic, receive research and a script, review a storyboard, approve production steps, manage generated assets, and export a finished video with a transparent record of costs and sources.
