# Character & Visual Consistency Skill V1

## Purpose

Protect the identity and visual continuity of every approved CARPON character across reference assets, generated images, animation shots, scenes, and final edits. Translate each character's approved bible and reference set into practical visual controls, detect drift, and recommend the smallest correction that restores consistency.

This is a production-control skill, not a character-design generator. Preserve approved designs rather than casually reinterpret them.

## When to use

Use this skill when:
- preparing character references for a new project or shot;
- generating or reviewing a character image, animation, thumbnail, or scene;
- placing two or more named characters in one frame;
- checking continuity across shots, scenes, or revisions;
- diagnosing visual drift, identity blending, duplicated characters, or incorrect variants;
- onboarding a future companion, guest, or recurring character.

Do not use it to invent a character's identity, backstory, voice, relationships, or canonical design. Those require a separate creator-approved character-bible process.

## Required inputs

1. **Character identity**: stable character ID, character-bible path and version, approval status, and variant.
2. **Canonical visual references**: approved master, turnaround/model sheet, expression sheet, and approved variant references where applicable.
3. **Shot context**: storyboard shot ID and scene, required character IDs, action, pose, expression, framing, camera, lighting, environment, duration, and other characters' spatial relationships.
4. **Production context**: target medium and aspect ratio, selected provider/model if already approved, and existing outputs to compare when reviewing.

If a required reference or bible version is unavailable, report the gap. Do not fill it by guessing.

## Canonical reference hierarchy

Use references in this order:

1. **Approved master and turnaround**: primary identity anchors for shape, proportions, silhouette, materials, palette, and construction.
2. **Approved expression sheet**: authority for facial-expression range and facial feature behavior. It does not override the master silhouette or body construction.
3. **Approved variant references**: authority only for the named, approved variant.
4. **Approved project or shot references**: authority for staging, pose, lighting, and scene continuity, not for redefining identity.
5. **Unapproved generations or arbitrary historical outputs**: comparison material only. Never promote them to canonical references without creator approval.

If references conflict, stop and identify the conflict. Prefer the latest explicitly approved bible/reference version, not whichever image looks most polished.

## Aimun-specific preservation rules

The current approved Aimun asset set is the golden anchor:
- AIMUN_MASTER_NORMAL_V01
- AIMUN_TURNAROUND_NORMAL_V01
- AIMUN_EXPRESSION_SHEET_NORMAL_V01
- AIMUN_HORROR_FORM_V01
- AIMUN_EXPRESSION_SHEET_HORROR_V01

Treat these as existing approved assets. Do not regenerate, redraw, replace, or create duplicate master references as a routine step.

Aimun's normal form and horror form are distinct approved variants. Keep their approved differences intact. Do not blend them, invent intermediate forms, or use a horror expression sheet as the normal-form authority unless the creator explicitly approves that use.

Preserve Aimun's established identity, including its mist-based construction, fused head-and-torso silhouette, floating form, vapor tail and curls, crest, expressive eyes, palette, translucency, and established proportions. Take the precise canonical description from the current Aimun character bible and approved assets, not from memory when the source is available.

Also preserve the established story rule: Aimun is perceptible to the audience but ordinarily imperceptible to human characters in the story, and does not physically affect people or objects. A storyboard-approved exception is required before changing this rule.

Do not use visual-consistency work as a reason to alter Aimun's voice, personality, lore, or behavior rules.

## Future characters and character IDs

Every additional character must have:
- a unique, stable character ID;
- an independent character bible and version history;
- its own approved master/turnaround/expression references as appropriate;
- separately approved variants;
- explicit voice and behavior references when relevant;
- explicit relationship and interaction rules where relevant.

Use the Character System V1 document as the governing architecture. Do not assume a future friend is a particular species, age, gender, personality, visual style, or relation to Aimun. Do not invent names, voices, backstory, relationships, or canonical appearance.

Never use Aimun's reference images as identity references for another character. Shared project style may be used only as a style-level guide, not as permission to copy identity-defining features.

## Procedure

### 1. Resolve identity before generating

For every character in the shot:
- confirm the exact character ID;
- load the approved bible version;
- select the correct approved variant;
- attach the matching canonical references;
- check that the character is approved for use in this project.

If the ID, variant, or approval state is ambiguous, stop and request creator direction.

### 2. Build an identity lock

Create a concise identity-lock block from the approved bible and references. Include only stable traits that must not drift:
- silhouette and overall construction;
- head/body proportions and distinctive shapes;
- face layout and defining features;
- material, surface, transparency, and texture;
- approved palette and lighting response;
- unique marks or signature details;
- variant-specific restrictions.

Keep identity lock separate from shot-specific instructions. Do not bury essential identity traits inside a long scene prompt.

### 3. Define the shot-specific delta

Describe only what changes for this shot:
- pose and action;
- expression;
- camera angle, shot size, and movement;
- screen position and composition;
- environment and lighting;
- interaction with other characters or props;
- continuity requirements from adjacent shots.

Do not repeat or rewrite the character design in the shot delta unless needed to clarify a specific action. Avoid contradictory adjectives and unnecessary prompt stuffing.

### 4. Plan multi-character separation

For each multi-character shot, define a staging record:
- character ID and variant;
- screen position and depth;
- relative scale and distance;
- facing direction and eyeline;
- pose and silhouette;
- expression and current speaker/reaction role;
- visibility and occlusion;
- permitted physical interaction;
- which reference set belongs to that character.

Check that each character remains individually recognizable. Do not allow identity traits, faces, body parts, colors, or accessories to migrate between characters. Confirm the exact character count and prevent accidental duplicates or extra background copies.

### 5. Generate or select production output

Use only the production method and provider already approved for the project. Supply canonical references and identity lock where the tool supports them. Keep provider/model/settings metadata with the output.

Do not trigger a generation job, paid API call, subscription, or credit spend from this skill. A separate user-approved production action is required.

### 6. Review the result

Compare the output against the correct canonical references, not against a vague memory of the character. Review:
- silhouette and construction;
- proportions and scale;
- face and expression;
- palette, materials, transparency, and texture;
- signature features;
- correct variant;
- character count and identity separation;
- pose, eyeline, screen position, and spatial continuity;
- consistency with adjacent shots;
- story and behavior rules.

For animation, inspect representative frames at the beginning, middle, end, and any major pose or camera transition. Check for identity drift, morphing, flicker, changing proportions, disappearing features, and unintended extra parts.

### 7. Correct with the smallest possible change

Classify each issue:
- **Critical**: wrong character or variant, identity blended, major construction error, unauthorized interaction, or violation of a core story rule.
- **Major**: clear drift in silhouette, proportions, face, palette, material, signature feature, or continuity.
- **Minor**: small non-identity detail, slight pose mismatch, or low-impact rendering artifact.

Correction ladder:
1. Identify the exact mismatch and the reference that proves it.
2. Decide whether the cause is identity, variant, staging, prompt ambiguity, reference selection, or rendering.
3. Correct only the affected instruction or asset.
4. Preserve all already-correct elements.
5. Recheck the corrected result against the full canonical set.

Do not solve a local error by redesigning the character, changing unrelated traits, or adding more descriptive prompt text indiscriminately.

### 8. Record and approve

Record the reviewed result and its status. Mark it approved only after creator approval at the required milestone. A technically improved image is not automatically a canonical asset.

## Prompt construction template

Use this structure when the generation system accepts text prompts:

**A. Identity lock**
- Character ID:
- Bible version:
- Approved variant:
- Canonical reference IDs:
- Non-negotiable visual traits:
- Forbidden deviations:

**B. Shot delta**
- Shot ID / scene:
- Action / pose:
- Expression:
- Framing / camera:
- Screen position / composition:
- Environment / lighting:
- Other characters and staging:
- Continuity from previous/next shot:

**C. Output constraints**
- Character count:
- Aspect ratio / medium:
- Required visibility:
- Negative constraints:
- Review checkpoints:

Keep the identity lock stable across shots. Change only the shot delta when the story changes.

## Continuity checklist

Before accepting a shot, verify:

- [ ] Correct character ID and bible version.
- [ ] Correct approved variant.
- [ ] Canonical references are attached and correctly assigned.
- [ ] Silhouette and construction match.
- [ ] Proportions and relative scale match.
- [ ] Face, eyes, mouth, and expression remain on-model.
- [ ] Palette, material, transparency, and texture remain on-model.
- [ ] Signature features are present and correctly shaped.
- [ ] No unauthorized accessories, anatomy, or extra parts.
- [ ] Character count is exact; no accidental duplicates.
- [ ] Multiple characters remain visually distinct.
- [ ] Position, eyeline, pose, and screen direction are continuous.
- [ ] Occlusion and interaction are intentional.
- [ ] Character behavior follows the approved bible and story rules.
- [ ] Animation has no unacceptable identity drift or flicker.
- [ ] Creator approval is recorded where required.

A failed critical item blocks approval. Major issues require correction or an explicit creator waiver. Minor issues may be accepted only when they do not compromise identity or continuity.

## Asset metadata

For each produced or reviewed asset, preserve:
- asset ID and file location;
- character ID or IDs;
- character-bible version for each character;
- approved variant for each character;
- asset type (master, turnaround, expression, shot still, animation, thumbnail, etc.);
- canonical reference IDs used;
- project, scene, and shot IDs;
- prompt and negative prompt;
- provider, model, and relevant generation settings;
- creation date and revision lineage;
- review findings and correction history;
- approval state, approver, and approval date.

Never store API keys, passwords, access tokens, or other secrets in prompts, metadata, repository files, or asset names.

## Outputs

Depending on the task, produce:
1. **Character reference manifest**: IDs, bible versions, variants, and canonical reference IDs.
2. **Identity-lock block**: concise, reusable visual constraints per character.
3. **Shot staging record**: per-character positions, scale, eyelines, poses, and interactions.
4. **Consistency review**: pass/fail status, deviations, severity, and evidence reference.
5. **Correction brief**: minimal targeted changes.
6. **Asset metadata record**: traceability and approval state.

Do not claim an output has been generated, corrected, stored, or approved unless that action has actually occurred and been verified.

## Boundaries and approval gates

- This skill does not create or approve new character identities.
- It does not replace the character bible or storyboard.
- It does not authorize redesigns, new variants, new voices, or relationship changes.
- It does not generate images or videos by itself.
- It does not execute external scripts or install dependencies.
- It does not spend credits or call paid providers.
- It does not store credentials.
- Creator approval is required before canonical reference changes, new variants, major identity changes, or final approval of a new character.

When source material is missing or contradictory, state what is missing and pause the affected work rather than inventing a resolution.

## Completion criteria

The task is complete when every character in scope has a verified ID, bible version, and correct reference set; the shot's identity and staging constraints are explicit; visual and continuity checks are recorded; all critical and major issues are resolved or explicitly waived by the creator; and approval status is accurate.
