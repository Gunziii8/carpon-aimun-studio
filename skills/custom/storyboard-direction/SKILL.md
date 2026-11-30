---
name: carpon-storyboard-direction
description: Convert an approved CARPON AIMUN script into a production-ready shot plan with camera, staging, timing, audio, character continuity, and AI visual prompts. Use after script approval and before asset generation or editing.
---

# CARPON Storyboard Direction

## Purpose

Translate an approved script into a clear, executable visual plan. Every shot should communicate a story beat, preserve character and scene continuity, and be practical to produce in the selected format.

This skill directs shots and prepares prompts. It does not generate images, video, voices, or final edits.

## When to use

Use this skill when:
- A script has been approved and needs visual planning.
- An existing storyboard needs revision or continuity repair.
- A scene contains multiple characters and needs explicit staging.
- A script must be adapted to vertical, horizontal, square, or portrait framing.

Do not storyboard an unapproved script as if it were final. Draft storyboards may be prepared for review, but their status must remain clear.

## Required inputs

- Approved script with segment IDs, speaker labels, timing estimates, and claim IDs where relevant.
- Approved concept brief and target duration.
- Character IDs, approved character bibles, and reference asset identifiers.
- Scene/location descriptions and any established layout references.
- Target aspect ratio and delivery platform, if known.
- Production constraints, available tools, and approved budget.
- Optional visual style guide, existing shot references, and previous storyboard versions.

If a character bible or reference set is missing, flag the gap. Do not invent a definitive character design to fill it.

## Project defaults and canon

- Default master framing is 9:16. Keep important subjects and story information within a safe central composition so later reframing to 16:9, 1:1, or 4:5 can be evaluated.
- CARPON videos are standalone by default, not serial episodes.
- Use the approved Aimun character bible and exact approved reference assets.
- Aimun is a floating supernatural spirit formed from magical morning mist. Preserve the approved silhouette, fused head/body, mist tail, vapor crest, facial design, palette, materials, and proportions.
- Aimun is visible and audible to the audience but imperceptible to human characters in story scenes unless the creator explicitly overrides this rule.
- Aimun does not physically touch, move, or affect people or objects unless explicitly authorized.
- Future companion and guest characters must have separate character IDs, bibles, references, and behavior rules. Never merge their visual identity with Aimun.
- No new character is canon or approved merely because it appears in a draft prompt.

## Procedure

### 1. Lock the scene objective

For each scene, identify:
- Script segments covered.
- What the audience should learn, feel, notice, or wonder.
- The scene's dramatic or informational change.
- Required factual, emotional, or continuity details.
- The scene's entry and exit state.

Do not add shots that merely repeat information without adding a visual or emotional function.

### 2. Break the script into shots

Create one shot when there is a meaningful change in:
- Story beat or information.
- Subject or character focus.
- Camera size, angle, or movement.
- Location, time, or action.
- Emotional emphasis or visual reveal.

Do not force one shot per sentence. Combine lines when one composition communicates them clearly; split a line when a visual change is necessary.

For every shot assign:
- Stable shot ID, e.g. `SC01_SH001`.
- Scene ID.
- Script segment IDs.
- Estimated duration.
- Narrative purpose.
- Visual description and action.
- Start and end state.

### 3. Direct camera and composition

Specify:
- Shot size: extreme wide, wide, medium, close-up, extreme close-up, or an appropriate animation equivalent.
- Camera angle: eye level, high, low, overhead, profile, POV, and so on.
- Camera movement: static, pan, tilt, dolly, tracking, orbit, handheld-style, or digital reframing.
- Lens or perspective intention only when useful and supported by the production tool.
- Subject placement, headroom, negative space, foreground, midground, and background.
- Focus of attention and visual hierarchy.
- Lighting direction, quality, color temperature, and atmosphere.
- Aspect-ratio safe zones and likely crop risks.

Avoid decorative camera movement without a story reason. Do not specify impossible camera/lens controls for a tool that does not support them; translate them into visual intent.

### 4. Stage characters explicitly

For every character in a shot, record:
- Character ID and approved bible version.
- Reference asset IDs to use.
- Screen position and relative scale.
- Facing direction and eyeline.
- Pose, expression, and action.
- Entry/exit state and movement path.
- Speaking, listening, reacting, or silent status.
- Visibility/audibility to the audience and to other story characters.
- Physical interaction permissions and restrictions.

For multi-character scenes:
- State the exact number of characters visible.
- Keep each character's identity and silhouette distinct.
- Record relative distance and spatial arrangement.
- Identify who speaks, who listens, and whose reaction matters.
- Preserve screen direction and eyelines across cuts.
- Do not assume characters can perceive or affect each other. Check their individual world rules.
- Do not invent relationships, names, powers, or backstory.

For Aimun specifically, humans must not look at, respond to, hear, or otherwise acknowledge Aimun in story scenes unless the creator explicitly approves an exception. Aimun's presence must not alter props, people, lighting, or the physical environment by implication.

### 5. Design visual continuity

Maintain a scene continuity ledger:
- Location layout and fixed landmarks.
- Time of day and weather.
- Lighting state and light sources.
- Prop positions and object states.
- Character positions, screen direction, and movement.
- Costume or visual variants where applicable.
- Damage, wetness, dirt, or other persistent state.
- Previous-shot end state and next-shot start state.

When a shot intentionally breaks continuity, label it as a deliberate transition, flashback, dream, montage, or other motivated device.

### 6. Design audio

For each shot, specify:
- Dialogue or narration segment and speaker ID.
- Voice delivery or performance direction.
- Ambient sound.
- Sound effects and exact trigger moments.
- Music mood and transition, without prescribing unlicensed tracks.
- Silence or negative-space moments.
- Dialogue/SFX/music priority and any overlap.

Do not write dialogue that is absent from the approved script unless clearly marked as a proposed revision. Do not generate voice or audio in this skill.

### 7. Prepare AI visual prompts

For each shot create:
- A concise positive prompt describing only what must appear.
- A negative constraint list covering likely identity, anatomy, count, continuity, and text errors.
- Character reference IDs and scene reference IDs.
- Required composition and action.
- Style and lighting consistent with the project bible.
- Aspect ratio and safe framing.

Use exact character IDs and references. Avoid vague phrases such as "same character" when the generation system may not retain context. Do not include contradictory instructions. Keep character identity instructions separate from shot-specific action instructions.

For video prompts, describe motion over time: initial state, action, movement direction, end state, and what must remain stationary. Do not ask a video model to invent new dialogue or alter approved character design.

### 8. Estimate timing

Give each shot a plausible duration based on:
- Dialogue/narration length and delivery rate.
- Required reading time for on-screen text.
- Action complexity and reaction time.
- Establishing or transition needs.
- Intended pacing and emotional emphasis.

Shot durations must add up to the scene and target runtime within a stated tolerance. Treat timing as an estimate until voice recording and editing are complete.

### 9. Plan coverage and production complexity

Identify:
- Essential shots required to understand the story.
- Optional enhancement shots.
- Reusable backgrounds, character poses, and assets.
- Shots that can be made from still images with camera motion.
- Shots that genuinely need generated motion.
- High-risk shots involving multiple characters, complex interaction, or continuity.
- Low-cost alternatives that preserve the story's intent.

Never assume every shot requires a separate video generation. Reuse approved assets where practical.

### 10. Self-review

Check:
- Every script segment is covered or intentionally omitted with a reason.
- Every shot has a clear narrative purpose.
- Character IDs and references are correct.
- Character count, staging, eyelines, and screen direction are consistent.
- Aimun's invisibility and non-interaction rules are respected.
- Future characters retain independent identities.
- Audio and visual actions are synchronized.
- Timing totals are plausible.
- Prompts are tool-agnostic unless a provider is explicitly selected.
- No paid generation is triggered.

## Output contract

Return a storyboard package with:

1. Project metadata and approval status.
2. Scene list and scene objectives.
3. Shot table containing:
   - `shot_id`
   - `scene_id`
   - `script_segment_ids`
   - `duration_seconds`
   - `narrative_purpose`
   - `shot_size`
   - `camera_angle`
   - `camera_movement`
   - `composition`
   - `lighting_atmosphere`
   - `visual_action`
   - `character_ids`
   - `character_staging`
   - `reference_asset_ids`
   - `audio_cues`
   - `continuity_in`
   - `continuity_out`
   - `positive_prompt`
   - `negative_constraints`
   - `production_method`
   - `risk_notes`
4. Scene continuity ledger.
5. Character presence and interaction matrix.
6. Asset reuse list and missing asset list.
7. Timing summary and runtime tolerance.
8. Essential vs optional shot classification.
9. QC checklist and unresolved questions.
10. Approval state: `draft`, `needs_review`, or `blocked`.

Use readable Markdown unless the calling application explicitly requests machine-readable data.

## Quality checks

A storyboard is ready for creator review only if:
- All shots map to script segments or have an explicitly justified purpose.
- Shot durations form a plausible runtime.
- Every visible character has a valid character ID and reference set.
- Multi-character staging is unambiguous.
- No unapproved character design or relationship is introduced.
- Continuity across adjacent shots is documented.
- Prompts describe feasible, coherent visuals.
- Production complexity and missing assets are visible.
- Creator approval is still required before generation.

## Boundaries and approvals

- Do not rewrite the approved script silently.
- Do not invent facts, dialogue, character identities, relationships, or canon.
- Do not redesign Aimun or any approved character.
- Do not use one character's reference assets to define another character.
- Do not trigger image, video, voice, or paid API generation.
- Do not spend credits or purchase services.
- Keep status at `draft` or `needs_review` until the creator approves the storyboard.
- If references conflict or are missing, stop the affected shot and request review rather than guessing.
