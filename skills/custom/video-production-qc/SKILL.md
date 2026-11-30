# Video Production & Quality Control Skill V1

## Purpose

Turn an approved CARPON project package into a reliable, reviewable video-production plan, then inspect the rendered output for technical quality, story continuity, audio clarity, and delivery readiness.

This skill coordinates production. It does not itself render video, generate media, upload files, or spend provider credits. Those actions belong to separate approved tools and services.

## When to use

Use this skill when:
- an approved script and storyboard are ready for production;
- voice, music, sound effects, images, and animation assets need to be organized;
- a project needs a render manifest or export plan;
- a rendered draft or final video needs quality control;
- an output must be adapted to one or more aspect-ratio presets;
- a failed render or media handoff needs diagnosis.

Do not use it to bypass script, research, storyboard, character, or creator approval gates.

## Required inputs

1. **Project definition**
   - Project ID and working title.
   - Content format and target audience.
   - Approved runtime target and aspect-ratio preset(s).
   - Intended platform(s), if known.
2. **Approved editorial package**
   - Latest approved script and version.
   - Latest approved storyboard and version.
   - Shot IDs, scene order, target durations, transitions, and narration mapping.
   - Research/claim notes for factual statements that appear on screen or in narration.
3. **Media inventory**
   - Voice/narration files and their approved versions.
   - Character image/video assets and reference IDs.
   - Backgrounds, inserts, overlays, music, and sound effects.
   - Captions/subtitles and title/end-card assets, if applicable.
4. **Production environment**
   - Available rendering engine or provider.
   - Supported codecs, containers, resolution, frame rate, and audio format.
   - Storage destination and available capacity.
   - Approved budget/credit ceiling, if any.
5. **Review material**
   - Rendered preview or final file.
   - Previous QC report and known issues, if revising.

If required inputs are missing, produce a gap list and mark the affected stage as blocked. Do not invent assets, approvals, or technical capabilities.

## Production principles

- **Approved content is the source of truth.** Do not silently rewrite the script or reorder story beats during assembly.
- **Traceability matters.** Every rendered shot should map to a storyboard shot ID and source assets.
- **Audio is editorial.** Narration, music, and effects must support comprehension and pacing, not compete with each other.
- **Character continuity is mandatory.** Use approved character references and the Character & Visual Consistency skill's review outputs.
- **One project, multiple framing outputs.** Preserve a common edit timeline where practical, then create framing adjustments for each requested aspect ratio.
- **Fail safely.** Missing files, invalid media, or uncertain approvals should block the relevant operation rather than be silently substituted.
- **Cost before execution.** Estimate render time, provider usage, storage, and any paid generation before a job is authorized.

## Procedure

### 1. Validate production readiness

Confirm:
- script and storyboard versions are approved;
- every shot has an ID and an intended duration;
- each required asset exists or has an explicitly approved production task;
- character variants and references are correct;
- narration and audio assets are identified;
- factual claims and required disclosures have passed the relevant review;
- output presets and delivery requirements are known.

Produce a readiness report with status:
- **Ready**: all required inputs and approvals are present.
- **Ready with warnings**: non-blocking issues are documented.
- **Blocked**: a required input, asset, or approval is missing.

Do not mark a project Ready if any critical asset or approval is missing.

### 2. Build the media manifest

Create one record per media asset with:
- asset ID and filename/path;
- media type and role;
- project, scene, and shot IDs;
- character ID and variant when applicable;
- source and version;
- duration and trim range;
- dimensions and aspect ratio for visual media;
- frame rate and codec when known;
- audio sample rate/channels when known;
- transparency/alpha support when relevant;
- approval state and usage restrictions.

Detect missing, duplicated, stale, unsupported, or unapproved assets. Do not overwrite source files. Use versioned outputs and preserve source lineage.

### 3. Build the edit and audio plan

Map each storyboard shot to:
- timeline position;
- shot duration;
- visual source asset(s);
- crop/reframe instructions;
- transition in/out;
- narration segment and timing;
- music and sound-effect cues;
- captions or on-screen text;
- continuity notes.

Audio plan:
- narration is the primary intelligibility layer;
- music must not mask speech;
- sound effects should have a clear narrative purpose;
- silence and pauses may be used intentionally;
- avoid clipping, abrupt level changes, unintended gaps, and overlapping dialogue;
- preserve the approved voice identity and delivery direction.

Do not invent music licenses or assume a sound asset is cleared for use. Record licensing/usage status where known and flag uncertainty.

### 4. Plan framing and export presets

Support the studio's framing presets:
- 9:16 vertical;
- 16:9 landscape;
- 1:1 square;
- 4:5 portrait.

Use the approved master composition as the source where practical. For each output:
- define a safe area for faces, character silhouettes, subtitles, and important text;
- reframe or reposition shots instead of blindly cropping;
- keep important action visible;
- check title and subtitle legibility on a phone-sized display;
- ensure no key visual information is lost at the edges.

Do not stretch footage to fit. Use intentional crop, scale, reposition, background extension, or alternate approved framing.

### 5. Prepare a render manifest

Before rendering, record:
- project and render-job IDs;
- script/storyboard versions;
- ordered shot IDs and durations;
- asset IDs and versions;
- timeline and transition instructions;
- audio track order and gain/ducking instructions;
- caption/subtitle source and timing;
- output aspect ratio, resolution, frame rate, codec, and container;
- expected duration and file size range, if estimable;
- destination path;
- estimated cost and resource use;
- approval state and authorizing user.

The render manifest must be deterministic enough that a later render can be reproduced from the same inputs and settings.

### 6. Authorize and execute production

Execution is a separate action from planning. Before any paid generation, paid rendering, subscription, or credit-consuming operation:
- show the provider/service and expected charge or credit use when available;
- show the selected output settings;
- identify any uncertain or variable costs;
- obtain explicit user authorization.

Use only approved providers, storage destinations, and rendering services. Keep secrets in secure server-side secret storage, never in skill files, prompts, source control, or client code.

For a cloud-render workflow, use a backend worker or rendering service. Do not imply that an Android phone can reliably perform desktop-grade video rendering locally. The phone can be used for control, review, and download when the app supports those functions.

If a job fails, preserve logs and source assets, report the failed stage, and retry only after diagnosing the cause. Avoid blind repeated retries that may incur cost.

### 7. Perform technical quality control

Inspect the exported file, not only the timeline or preview.

**File integrity**
- file opens and plays;
- container and codec are supported by the target platform;
- duration is within the approved tolerance;
- resolution and aspect ratio match the requested preset;
- frame rate is consistent and playback is stable;
- no corrupted frames, black gaps, frozen sections, or unintended truncation.

**Visual quality**
- shots appear in the approved order;
- no missing or duplicated shots;
- framing and safe areas are correct;
- no unintended borders, stretching, or crop damage;
- no flicker, severe compression artifacts, or unexpected overlays;
- character identity, variant, proportions, and continuity remain correct;
- transitions are intentional and not distracting;
- text and captions are legible and correctly placed.

**Audio quality**
- narration is intelligible and synchronized;
- no clipping, distortion, or unexpected silence;
- music and effects do not mask speech;
- levels are reasonably consistent between shots;
- no abrupt audio cutoffs or unwanted overlaps;
- voice identity matches the approved character/voice profile.

**Editorial quality**
- opening hook arrives at the intended time;
- pacing matches the approved script/storyboard;
- narration aligns with the visuals;
- key information and payoff are present;
- factual claims, labels, and captions match approved wording;
- ending and call-to-action, if any, are complete;
- no placeholder text, watermarks, or unintended production notes remain.

### 8. Review the full timeline

Watch or inspect the entire export from beginning to end. Spot-checking alone is not sufficient for final approval.

For long videos, also inspect:
- the first seconds for hook and playback integrity;
- every scene boundary;
- every character/variant change;
- every audio transition;
- every caption/title sequence;
- the final seconds for a clean ending.

For multiple aspect ratios, perform QC on each export independently. Passing one format does not automatically approve the others.

### 9. Classify defects and correct

- **Critical**: file does not play, wrong project/version, missing major section, severe corruption, unauthorized content, wrong character identity/variant, or a serious factual/editorial error.
- **Major**: broken synchronization, unintelligible narration, missing shot, damaged framing, substantial continuity failure, or incorrect captions that change meaning.
- **Minor**: small visual/audio inconsistency, slight timing issue, or cosmetic artifact that does not impair comprehension.

Correction process:
1. Record timestamp and affected shot/asset.
2. Describe the defect and severity.
3. Identify likely source: source asset, edit instruction, audio mix, render setting, or export.
4. Recommend the smallest targeted correction.
5. Re-render only the necessary scope when the pipeline supports it safely.
6. Reinspect the correction and the surrounding sequence.
7. Re-run full QC after any change that could affect timing, synchronization, or output integrity.

Do not conceal defects or mark them fixed without checking the new export.

### 10. Approve and deliver

Use explicit status:
- **Draft**: for internal review, not final.
- **QC failed**: one or more critical/major issues remain.
- **QC passed**: technical and editorial checks passed.
- **Creator approved**: creator has accepted the final output.
- **Delivered**: final file has been saved to the intended destination and its existence has been verified.

A QC-passed file is not automatically creator-approved. A planned delivery is not a completed delivery.

## QC checklist

### Before render
- [ ] Script and storyboard versions approved.
- [ ] All required shots and assets accounted for.
- [ ] Character IDs, variants, and reference sets verified.
- [ ] Voice/narration assets approved.
- [ ] Music and sound-effect usage status checked.
- [ ] Captions and on-screen text checked.
- [ ] Aspect ratio and export settings selected.
- [ ] Cost/resource estimate reviewed.
- [ ] Explicit authorization obtained for paid operations.

### After render
- [ ] File exists at the recorded destination.
- [ ] File opens and plays from beginning to end.
- [ ] Duration, resolution, aspect ratio, frame rate, and codec are correct.
- [ ] No missing, duplicated, frozen, or corrupted shots.
- [ ] Visual framing and safe areas are correct.
- [ ] Character identity and continuity pass.
- [ ] Narration is clear and synchronized.
- [ ] Music/effects are balanced and free of clipping.
- [ ] Captions and text are accurate and legible.
- [ ] Hook, pacing, payoff, and ending are intact.
- [ ] No unintended placeholder, watermark, or production note.
- [ ] Every requested aspect-ratio export has been checked.
- [ ] QC findings and creator approval state are recorded.

## Outputs

Depending on the task, produce:
1. **Readiness report**: blockers, warnings, and ready status.
2. **Media manifest**: inventory and provenance of required assets.
3. **Edit/audio plan**: timeline mapping, cues, and framing instructions.
4. **Render manifest**: reproducible export specification.
5. **QC report**: defects, timestamps, severity, and pass/fail decision.
6. **Delivery record**: verified file location, output settings, version, and approval state.

Do not claim a render, upload, approval, or delivery has occurred unless the relevant tool reports success and the resulting file has been verified.

## Boundaries and approval gates

- This skill does not write or silently revise the script.
- It does not replace research, storyboard, or character-consistency review.
- It does not generate images, animation, voice, music, or sound effects.
- It does not render or upload media by itself.
- It does not install software, execute unreviewed scripts, or expose secrets.
- It does not choose a paid provider or spend credits without explicit authorization.
- It does not assume licensing or platform acceptance without evidence.
- Creator approval is required before final delivery and whenever content, story, character identity, or scope materially changes.

If source files, usage rights, technical settings, or approvals are uncertain, report the uncertainty and pause the affected operation.

## Completion criteria

The task is complete when the approved project inputs are validated; media and edit manifests are traceable; the render specification is reproducible; the exported file has been inspected end-to-end; critical and major defects are resolved or explicitly waived by the creator; each requested format passes its own QC; and final approval/delivery status is truthful and verified.
