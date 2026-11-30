# CARPON AIMUN STUDIO
## Production Workflow

This document defines the first version of the human-approved production pipeline.

## Workflow overview

`Brief → Research → Concept → Script → Storyboard → Assets → Production → QC → Export`

Every stage produces a saved artifact and a status:
- `draft`
- `needs_review`
- `approved`
- `revision_requested`
- `blocked`
- `completed`

The next stage must not start automatically when the current stage requires creator approval.

## 1. Project brief

**Input**
- Topic or starting idea
- Intended audience
- Content category
- Desired duration
- Output aspect ratio
- Tone and intensity
- Any must-include or must-avoid points

**Output**
- One-page creative brief
- Open questions and assumptions
- Initial production constraints

**Approval gate:** Creator approves the angle and scope.

## 2. Research and fact-checking

**Tasks**
- Identify key claims and questions
- Prefer primary and authoritative sources
- Record source title, publisher, URL, publication date, and access date
- Separate established evidence, plausible interpretation, anecdote, folklore, and speculation
- Flag disputed or unsupported claims

**Output**
- Research dossier
- Claim-to-source table
- Uncertainty and sensitivity notes

**Approval gate:** Creator approves factual framing.

## 3. Content ideation

**Tasks**
- Generate several distinct angles
- Evaluate hook, clarity, audience relevance, originality, and feasibility
- Avoid misleading clickbait
- Recommend one direction with reasons

**Output**
- Selected concept
- Working title
- Hook and audience promise
- Emotional arc and key takeaway

**Approval gate:** Creator selects or revises the concept.

## 4. Scriptwriting

**Tasks**
- Write narration and dialogue
- Keep the opening compelling and the explanation understandable
- Mark pauses, sound cues, visual beats, and transitions
- Match the approved duration
- Attach source notes to factual claims

**Output**
- Timed script
- Narration-only version
- Claim/source references
- Pronunciation notes

**Approval gate:** Creator approves the script before visual production.

## 5. Storyboard direction

**Tasks**
- Break the script into shots
- Define shot duration, framing, camera movement, action, environment, lighting, and sound
- Identify reusable assets and continuity requirements
- Specify safe areas for captions and platform UI
- Include aspect-ratio reframing notes

**Output**
- Shot list
- Storyboard descriptions
- Asset checklist
- Continuity checklist

**Approval gate:** Creator approves the shot plan.

## 6. Character and visual consistency

**Tasks**
- Compare every Aimun appearance with approved references
- Check silhouette, proportions, mist material, color, facial features, and expression
- Check scene continuity and screen direction
- Flag accidental redesigns or inconsistent variants

**Output**
- Character consistency review
- Approved reference IDs
- Correction instructions

**Approval gate:** Creator approves key character frames before batch production.

## 7. Asset and voice production

**Tasks**
- Prepare image, video, voice, music, and sound-effect requirements
- Check provider, license, generation settings, and estimated cost
- Reuse approved assets where possible
- Generate only after required approval

**Output**
- Asset manifest
- Voice files and timing
- Provider and settings log
- Cost/credit record where available

**Approval gate:** Explicit approval before any paid generation.

## 8. Video production and editing

**Tasks**
- Assemble shots in the approved order
- Synchronize narration, dialogue, music, and effects
- Add captions and transitions
- Preserve audio intelligibility
- Reframe the master edit for requested aspect ratios

**Output**
- Review render
- Edit decision notes
- Export settings

## 9. Quality control

Check:
- Story and factual accuracy
- Audio clarity and loudness consistency
- Caption spelling and timing
- Visual continuity and character consistency
- Flicker, artifacts, unwanted text, and watermarks
- Aspect ratio, resolution, frame rate, and duration
- Rights and source attribution

**Output**
- QC checklist
- Blocking issues
- Approved export candidate

**Approval gate:** Creator approves final export.

## 10. Export and archive

Save:
- Final video
- Captions/subtitles
- Final script
- Research dossier and sources
- Asset manifest
- Provider/settings and cost record
- Project version and approval history

## Default format presets

- 9:16 — default vertical format
- 16:9 — landscape
- 1:1 — square
- 4:5 — portrait feed

Maintain one master project. Reframe and reposition per export preset rather than duplicating the entire production.

## Operating rule

When a stage is uncertain, expensive, or irreversible, stop and ask for creator approval. Never claim a generation, render, upload, or export succeeded until the provider confirms it.
