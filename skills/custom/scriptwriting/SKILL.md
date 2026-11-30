---
name: carpon-scriptwriting
description: Create, revise, and quality-check Indonesian narration and dialogue scripts for CARPON AIMUN videos. Use after a concept has been approved and before storyboard direction.
---

# CARPON Scriptwriting

## Purpose

Turn an approved content concept and research dossier into an engaging, performable Indonesian video script. The script must entertain and educate without sacrificing factual accuracy, clarity, or the approved creative direction.

## When to use

Use this skill when:
- A concept or video angle has been approved and needs a full script.
- An existing CARPON script needs structural, pacing, dialogue, or language revision.
- A script needs timing estimates, narration separation, or claim/source alignment.

Do not use it to invent research, approve factual claims, design final shots, or trigger media generation.

## Required inputs

- Approved concept brief: audience, promise, genre, tone, target duration, and takeaway.
- Research dossier and claim/source table for factual or real-world topics.
- Character/voice notes for any speaking characters.
- Format and production constraints, if known.

If a critical input is missing, state the assumption clearly or ask one focused question. Never fabricate sources or facts to fill gaps.

## Procedure

### 1. Lock the audience promise

Write one sentence describing what the viewer should understand, feel, or be curious about by the end. Every major section must serve that promise.

### 2. Choose a narrative engine

Choose the structure that best fits the approved concept:
- Mystery: question → clues → competing explanations → reveal → grounded takeaway.
- Psychology/education: relatable experience → surprising question → explanation → example → practical takeaway.
- Folklore/spiritual topic: cultural context → account or belief → documented context → evidence boundary → respectful conclusion.
- Comedy: setup → escalation → reversal or payoff, without undermining factual clarity.
- Horror fiction: ordinary situation → unease → escalation → reveal or unresolved ending, clearly separated from factual claims.

Do not force every topic into the same template.

### 3. Build the beat outline

Create a compact sequence of beats before writing dialogue. Each beat must change the viewer's knowledge, expectation, emotion, or question. Remove repeated beats that do not add a new function.

### 4. Write for the ear

- Use natural spoken Indonesian, not essay prose.
- Prefer concrete images and active verbs.
- Vary sentence length; use shorter lines at moments of tension or emphasis.
- Give each character a distinct vocabulary, rhythm, and intention.
- Dialogue should reveal desire, conflict, information, or character. Avoid dialogue that only explains facts everyone in the scene already knows.
- Use silence, reaction, and visual action when they communicate better than speech.
- Avoid excessive slang unless the approved tone calls for it.

### 5. Protect factual integrity

For every factual statement:
- Preserve the meaning and confidence level of the research source.
- Do not turn correlation into causation.
- Distinguish established evidence, expert interpretation, anecdote, folklore, belief, and speculation.
- Do not imply paranormal claims are scientifically proven unless the research dossier supports that exact claim.
- Attach a claim ID or source reference to each material factual beat.
- If a claim lacks adequate support, qualify it, rewrite it as a question, or flag it for research. Never silently invent a citation.

### 6. Control pacing and runtime

Estimate spoken duration using the actual narration word count and a stated delivery rate. Treat pauses, dialogue, and visual-only moments separately. Do not claim exact runtime before voice recording and edit timing exist.

For short-form content, make the opening question or tension clear quickly, but do not use deceptive hooks. For longer videos, introduce meaningful turns and periodic changes in visual or informational energy.

### 7. Produce a complete script package

Return:
1. Logline / audience promise.
2. Beat outline with estimated time ranges.
3. Full script with speaker labels and visual/audio cue placeholders.
4. Narration-only version.
5. Factual claim map linking script lines to research claim IDs.
6. Pronunciation and delivery notes.
7. Unresolved questions and revision risks.

### 8. Self-review

Check:
- Does the opening create a clear reason to continue?
- Does every section add information, tension, emotion, or payoff?
- Is the language natural when read aloud?
- Are character voices distinguishable?
- Are factual statements faithful to the dossier?
- Is uncertainty represented honestly?
- Does the ending deliver the audience promise?
- Is the estimated runtime plausible?

Revise once before returning the draft. List any remaining weaknesses instead of hiding them.

## Output contract

Use this structure:

```yaml
status: draft | needs_review | blocked
title:
audience_promise:
target_duration_seconds:
estimated_duration_seconds:
genre:
tone:
beats:
  - id:
    purpose:
    estimated_start_seconds:
    estimated_end_seconds:
script:
  - id:
    time_estimate:
    speaker:
    line:
    visual_audio_cue:
    claim_ids: []
narration_only:
claim_map:
  - claim_id:
    script_segment_ids: []
    source_ids: []
delivery_notes: []
open_questions: []
qc:
  hook:
  narrative_progression:
  spoken_naturalness:
  factual_alignment:
  runtime_plausibility:
  ending_payoff:
```

The YAML is a schema illustration. Return valid structured data only when the calling application explicitly requests machine-readable output; otherwise use readable Markdown with the same fields.

## Boundaries and approvals

- Status must remain `draft` or `needs_review` until the creator approves.
- Do not start storyboard, image/video generation, voice generation, or paid operations.
- Do not alter the approved concept's central promise without flagging the change.
- Do not write Aimun as visible or perceptible to human characters in story scenes unless the project brief explicitly overrides this rule.
- Do not make Aimun physically affect people or objects unless explicitly authorized.
- Preserve the established Aimun voice and character identity.
