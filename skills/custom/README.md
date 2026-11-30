# CARPON AIMUN Custom Skills

This folder contains the studio's first-party reusable workflow instructions.

## Initial skill set

| Skill | Responsibility | Main output |
|---|---|---|
| Research & Fact Checking | Find, assess, and organize evidence | Research dossier and claim/source table |
| Content Ideation | Develop and evaluate content angles | Approved concept brief |
| Scriptwriting | Turn the concept into narration/dialogue | Timed script |
| Storyboard Direction | Translate script into shots | Shot list and visual directions |
| Character & Visual Consistency | Protect approved character and visual identity | Consistency review and correction notes |
| Video Production & Quality Control | Plan assembly and inspect final media | Production manifest and QC report |

The authored skills are:
- [Research & Fact Checking](research-fact-checking/SKILL.md): builds a traceable evidence dossier.
- [Content Ideation](content-ideation/SKILL.md): develops and compares standalone concepts.
- [Scriptwriting](scriptwriting/SKILL.md): turns approved research and concepts into natural Indonesian narration.
- [Storyboard Direction](storyboard-direction/SKILL.md): converts approved scripts into shot plans with multi-character staging and continuity.
- [Character & Visual Consistency](character-visual-consistency/SKILL.md): protects canonical designs and tracks visual continuity across shots and characters.
- [Video Production & Quality Control](video-production-qc/SKILL.md): coordinates media manifests, edit/render plans, export presets, and end-to-end quality control.

## Suggested folder layout

```text
skills/custom/
├── README.md
├── research-fact-checking/
│   └── SKILL.md
├── content-ideation/
│   └── SKILL.md
├── scriptwriting/
│   └── SKILL.md
├── storyboard-direction/
│   └── SKILL.md
├── character-visual-consistency/
│   └── SKILL.md
└── video-production-qc/
    └── SKILL.md
```

## Skill authoring standard

Every SKILL.md should explain:

1. **Purpose:** What the skill is responsible for.
2. **When to use:** The trigger conditions.
3. **Required inputs:** The information it needs.
4. **Procedure:** Clear, ordered steps.
5. **Output contract:** A predictable structure that the next stage can consume.
6. **Quality checks:** How to assess whether the output is usable.
7. **Boundaries:** What the skill must not invent, assume, or do.
8. **Approval points:** When the creator must review or authorize the next action.

## Runtime note

A skill is an instruction package, not a model, agent, or media-generation tool. The application must explicitly load the skill instructions into its orchestration runtime. Provider calls must be handled by separate, secure integrations.

## Character system

CARPON is designed to support future companion and guest characters without changing Aimun's identity. Each character will have a separate, versioned character bible, approved references, voice profile, behavior rules, and explicit relationship records. See [Character System V1](../../docs/character-bible/CHARACTER_SYSTEM_V1.md). No future character is created or approved by this architecture document.

## Community research

See [Community Skill & Architecture Audit V1](../../docs/COMMUNITY_SKILL_AUDIT_V1.md) for candidate repositories, adoption decisions, runtime boundaries, and review requirements. Community candidates are references only until their exact versions pass review.

## Review policy

Community skills must be reviewed before use for:
- Source and license
- Prompt or code security
- Hidden network or data-exfiltration behavior
- API and provider dependencies
- Compatibility with the studio runtime
- Expected cost and maintenance

Do not place API keys, passwords, tokens, or private personal data in skill files or Git history.
