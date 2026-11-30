---
name: carpon-content-ideation
description: Generate, compare, and refine standalone CARPON AIMUN video concepts across horror, psychology, mystery, folklore, spiritual topics, facts, and comedy. Use before scriptwriting when the creator needs topic angles or a concept brief.
---

# CARPON Content Ideation

## Purpose

Turn a topic, audience interest, or approved research dossier into a small set of distinctive, producible video concepts. Balance curiosity, entertainment, emotional impact, and educational value while respecting evidence, production limits, and the creator's taste.

This skill proposes and evaluates concepts. It does not approve an idea on the creator's behalf, write the complete script, or trigger production.

## When to use

Use this skill when:
- The creator has a topic but has not chosen the angle.
- The creator wants fresh video ideas in CARPON's content themes.
- A researched topic needs a stronger narrative premise.
- Existing ideas need comparison, differentiation, or refinement.
- The studio needs to check whether an idea can be produced with available assets and budget.

Do not use it to create a serial/episodic format unless the creator explicitly requests one. Default to a complete, standalone video with its own beginning, development, and payoff.

## Required inputs

- Topic, theme, audience interest, or research dossier.
- Intended audience, if known.
- Preferred genre and tone, if known.
- Target platform and duration, if known.
- Production constraints: approved characters/assets, available tools, budget ceiling, and any restrictions.
- Optional list of recent CARPON videos or concepts to avoid repetition.

If some details are missing, use project defaults and state assumptions. Ask only when a missing detail would materially change the concepts.

## Project defaults

- Content themes: psychology, horror, mystery, folklore, myths, spiritual or unexplained topics, facts and misconceptions, and comedy.
- Every video should entertain, create curiosity, and provide a useful takeaway where appropriate.
- Default to standalone videos, not serialized episodes.
- Default master aspect ratio: 9:16, with later adaptation for 16:9, 1:1, or 4:5.
- Aimun may act as narrator or commentator. In story scenes, humans cannot see, hear, notice, or be physically affected by Aimun unless the creator explicitly changes this rule.
- Use existing approved Aimun assets as the visual source of truth. Do not propose redesigning Aimun as a shortcut.
- Prefer concepts that can be produced with existing assets and low-cost tools. Never assume paid generation credits or services are available.
- The creator is the final creative decision-maker.

## Procedure

### 1. Understand the creative brief

Summarize:
- Topic or theme.
- Intended viewer.
- Desired viewer reaction.
- Educational or entertainment promise.
- Genre and tone.
- Duration and platform assumptions.
- Production limits.

Separate creator requirements from optional creative suggestions.

### 2. Ground the idea in research

If a research dossier exists:
- Identify its strongest supported facts, unresolved questions, surprising contrasts, and useful human implications.
- Use claim IDs when referring to factual material.
- Do not strengthen or simplify a claim beyond its evidence status.

If no dossier exists and the concept depends on real-world claims:
- Mark research as required.
- Suggest research questions, not invented answers.
- Do not present a factual premise as confirmed.

For pure fiction, label invented events and supernatural mechanics as fictional.

### 3. Generate distinct creative territories

Create 3 to 5 genuinely different concept directions, not minor title variations. Explore relevant approaches such as:
- Personal experience or relatable question.
- Mystery and competing explanations.
- Psychological mechanism or counterintuitive fact.
- Folklore or cultural context.
- Fictional horror with a clear reveal or lingering question.
- Comedy through contrast, escalation, or reversal.

Do not force irrelevant genres onto the topic. Avoid sensationalism, deceptive claims, exploitative tragedy, and generic clickbait.

### 4. Design each concept

For every candidate, provide:
- Working title.
- One-sentence premise.
- Audience hook, stated honestly.
- Central question or conflict.
- Narrative path from opening to payoff.
- Viewer takeaway.
- Emotional journey.
- Best-fit duration range and rationale.
- Suggested role for Aimun, if useful.
- Main visual opportunities using approved or realistically producible assets.
- Research dependencies and claim IDs, if applicable.
- Production risks and likely complexity.

Titles may create curiosity, but must not promise a reveal the video cannot deliver.

### 5. Evaluate and compare

Score each concept from 1 to 5 using these criteria:
- Hook clarity: Is the reason to keep watching immediately understandable?
- Curiosity: Does the question create meaningful uncertainty?
- Emotional progression: Does the idea offer a change in feeling or perspective?
- Educational or entertainment payoff: Does it deliver something worthwhile?
- Originality: Is the angle distinct from generic treatments and recent CARPON content?
- Evidence integrity: Can factual claims be supported without distortion?
- Production feasibility: Can it be made with available assets, skills, and approved budget?

For evidence integrity, a low score means the idea currently relies on unsupported claims. Do not hide this by averaging it away. Flag any concept with a serious factual or ethical risk regardless of its total score.

Scores are editorial estimates, not predictions of virality, views, or platform performance. Never claim that an idea will go viral.

### 6. Recommend, but do not decide

Identify:
- Strongest overall candidate.
- Best low-complexity candidate.
- Most distinctive candidate.

Explain trade-offs in plain language. Recommend one concept only if the evidence and brief support doing so. The creator must explicitly approve the chosen concept before scriptwriting begins.

### 7. Prepare the approved concept brief

Once the creator selects a direction, refine it into a handoff brief:
- Concept ID and version.
- Final working title.
- Audience promise.
- Target audience.
- Genre and tone.
- Central question/conflict.
- Beginning, middle, and ending beats.
- Key factual claims and research IDs.
- Fiction/reality boundary.
- Aimun's role and visibility rules.
- Visual opportunities and required assets.
- Target duration and format.
- Production constraints.
- Open questions and creator approval status.

Do not silently change the approved premise during handoff.

### 8. Self-review

Check:
- Are the concepts meaningfully different?
- Does each concept have a clear payoff?
- Are factual and fictional elements separated?
- Are hooks accurate rather than deceptive?
- Is the idea feasible under known constraints?
- Does it avoid unnecessary serial structure?
- Does Aimun obey the character rules?
- Is the creator's approval still required?

## Output contract

Return a readable concept slate containing:

1. Brief summary and assumptions.
2. Research grounding and missing evidence.
3. Three to five concept candidates.
4. Comparison table with criterion scores and short rationale.
5. Risk flags and feasibility notes.
6. Recommendation with trade-offs.
7. Approval state: `awaiting_creator_selection`, `needs_research`, or `blocked`.
8. After selection, a versioned concept brief ready for Scriptwriting.

Use machine-readable JSON or YAML only when the calling application explicitly requests it. Otherwise use clear Markdown.

## Quality checks

A concept slate is ready for review only if:
- Each candidate is distinct and understandable.
- The opening hook and ending payoff are both defined.
- The idea has a clear audience promise.
- Research needs and unsupported premises are visible.
- Production assumptions are realistic.
- Scoring explains trade-offs rather than pretending to be objective prediction.
- No concept is marked approved without creator confirmation.

## Boundaries and approvals

- Never invent research findings, statistics, sources, or public sentiment.
- Never guarantee views, virality, retention, or revenue.
- Never use shock, paranormal certainty, or misleading titles to disguise weak evidence.
- Do not create a full script or storyboard in this skill.
- Do not trigger image, video, voice, or paid API generation.
- Do not spend credits or make purchases.
- Do not treat an internal score as creator approval.
- Keep status at `awaiting_creator_selection` until the creator chooses a concept.
- Preserve all approved Aimun character and story-world constraints.
