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

Each skill should live in its own folder and contain a `SKILL.md` file.

Suggested future layout:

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

Every `SKILL.md` should explain:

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

## Review policy

Community skills must be reviewed before use for:
- Source and license
- Prompt or code security
- Hidden network or data-exfiltration behavior
- API and provider dependencies
- Compatibility with the studio runtime
- Expected cost and maintenance

Do not place API keys, passwords, tokens, or private personal data in skill files or Git history.
