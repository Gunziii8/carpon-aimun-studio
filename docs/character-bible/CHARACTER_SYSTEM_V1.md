# CARPON Character System V1
## Extensible character bible and cast management

**Status:** Architecture foundation  
**Scope:** Aimun and any future approved companion, guest, or recurring character  
**Important:** This document prepares the system for future characters. It does not create, name, redesign, or approve any new character.

## 1. Design goal

CARPON must support a growing cast without rebuilding the production workflow every time a new character is introduced.

Aimun remains the first and canonical character. Future friends must be added as independent character records, each with their own approved identity, visual references, voice, personality, behavior rules, and asset history.

Adding a character must not silently change Aimun or overwrite another character's identity.

## 2. Character identity model

Every character receives a permanent, unique character ID. Use stable IDs rather than relying on display names, because names may change during development.

Suggested ID pattern:
- `CHR-AIMUN-001` for Aimun.
- `CHR-FRIEND-001`, `CHR-FRIEND-002` for future characters.
- `CHR-GUEST-001` for one-off guest characters.

IDs are examples of the system, not newly approved character assignments. A character record should include:

| Field | Purpose |
|---|---|
| Character ID | Stable internal identity |
| Display name | Current approved name |
| Status | Concept, draft, review, approved, retired |
| Character type | Main, companion, guest, background |
| Short premise | One-sentence identity |
| Personality | Traits, motivations, flaws, humor |
| Visual bible | Shape, proportions, materials, palette, details |
| Approved references | Master, turnaround, expressions, variants |
| Voice bible | Voice identity, language, pitch, rhythm, delivery |
| Behavior rules | What the character can and cannot do |
| Relationships | Approved relationship notes with other characters |
| Continuity notes | Changes, exceptions, and version history |

## 3. Independent character bibles

Each character must have a separate source-of-truth folder. Do not combine all character rules into one ambiguous prompt.

Suggested repository structure:

```text
docs/
└── character-bible/
    ├── CHARACTER_SYSTEM_V1.md
    ├── aimun/
    │   ├── CHARACTER_BIBLE.md
    │   └── references/
    └── friends/
        └── <character-id>/
            ├── CHARACTER_BIBLE.md
            └── references/
```

The placeholder folder is created only when a new character is approved. Keep original reference assets unchanged. Store approved variants separately and record which version is canonical.

## 4. Required approval stages for a new character

1. **Concept:** purpose in the cast, personality direction, story function.
2. **Identity draft:** name options, character premise, visual and voice direction.
3. **Design review:** silhouette, proportions, palette, material, face, expressions, readability beside Aimun.
4. **Reference production:** master view, turnaround, expression sheet, and any approved special form.
5. **Voice review:** voice direction and sample approval, if the character speaks.
6. **Character bible:** consolidate all approved identity and behavior rules.
7. **Cast integration test:** test the character alone and in scenes with Aimun.
8. **Approval lock:** mark the character approved and freeze its reference version for production.

No stage should trigger paid image, video, or voice generation without explicit creator approval. Concept approval is not automatic permission to generate assets.

## 5. Multi-character scene continuity

Every storyboard shot should identify the characters present using character IDs, not just names. For each character in a shot, record:
- Screen position and relative scale.
- Facing direction and eyeline.
- Pose, expression, and action.
- Who is speaking and who is reacting.
- Distance and spatial relationship.
- Whether the character is visible to the audience, story characters, or both.
- Continuity with the previous and next shot.

The system must not assume that all characters can see, hear, touch, or affect one another. These are character-specific world rules and must be checked before staging a scene.

For Aimun, preserve the established rule: Aimun is visible/audible to the audience but imperceptible to human characters in the story, and does not physically affect people or objects unless the creator explicitly changes the rule.

## 6. Visual consistency rules

- Use the correct approved reference set for each character and variant.
- Never use Aimun's reference images as a substitute for a future friend's references, or vice versa.
- In group shots, preserve each character's silhouette, proportions, palette, face, materials, and scale relationships.
- Keep character count explicit in every generation brief.
- Prevent accidental duplication, identity blending, face transfer, costume transfer, or feature borrowing between characters.
- A shared art style does not mean shared anatomy or identical design language.
- If a character's reference is missing or contradictory, flag the shot for review instead of inventing a definitive design.
- Record the exact reference version and generation settings used for each approved asset.

## 7. Voice and dialogue separation

Each speaking character should have a distinct voice profile and dialogue style. Store voice provider IDs and sample approvals in private configuration or secure asset metadata, not in public prompts if they expose sensitive credentials.

Do not assign Aimun's voice to another character by default. A shared language or tone does not imply a shared voice identity.

Dialogue must identify the speaker by character ID. The script should also note interruptions, overlap, reactions, and silent beats so that multi-character scenes remain understandable.

## 8. Relationship and cast rules

Relationships are explicit records, not assumptions. A relationship entry may include:
- Character A and Character B IDs.
- Approved relationship label or dynamic.
- What each character knows about the other.
- Typical interaction pattern.
- Boundaries and prohibited assumptions.
- Whether the relationship is canon, temporary for one story, or still under review.

Do not assume that a character is Aimun's best friend, sibling, rival, partner, or companion until the creator approves that relationship. The word "friend" is a future role direction, not a complete personality or story specification.

## 9. Versioning and change control

- Keep a version number for each character bible and reference set.
- Record who approved a change and what changed.
- Never overwrite the canonical master image with an unreviewed variation.
- Treat a major redesign as a new review, not a silent prompt adjustment.
- Retired characters remain in the archive so old projects can still resolve their references.
- Existing projects should retain the character versions they were created with unless the creator explicitly migrates them.

## 10. Multi-character quality checklist

Before approving a scene or asset, check:
- Correct character IDs and character count.
- Each character matches their own approved reference.
- No accidental hybridization or duplicated character.
- Silhouettes and scale relationships are readable.
- Expressions and poses fit the script.
- Screen positions, eyelines, and movement are continuous.
- Dialogue speaker and voice are correct.
- Character-specific visibility and interaction rules are respected.
- No unapproved relationship or backstory has been invented.

## 11. Future application data model

The eventual backend should support separate entities or equivalent records for:
- `characters`: stable ID, name, type, status, current bible version.
- `character_versions`: approved identity and rule snapshots.
- `character_assets`: file reference, asset type, variant, version, approval state.
- `character_voices`: voice profile metadata and approved sample references.
- `character_relationships`: explicit relationship records.
- `project_cast`: characters used by a project and pinned versions.
- `shot_characters`: character IDs and per-shot staging/continuity data.

Use foreign keys or equivalent validation so a shot cannot refer to a nonexistent character. Store media in object storage; keep only metadata and secure references in the database.

## 12. Current scope and non-goals

This system is being prepared now so future friends can be added cleanly. It does not:
- Invent or name future friends.
- Decide how many friends Aimun should have.
- Redesign Aimun.
- Generate new character images or voices.
- Declare any future character canon.
- Require all videos to feature multiple characters.

Aimun remains the approved anchor. New characters are optional, independently approved additions.
