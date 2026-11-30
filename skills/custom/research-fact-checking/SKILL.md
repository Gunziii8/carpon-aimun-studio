---
name: carpon-research-fact-checking
description: Research and verify factual claims for CARPON AIMUN video concepts, scripts, folklore, psychology, science, history, and spiritual topics. Use before ideation or scriptwriting whenever real-world claims may appear.
---

# CARPON Research & Fact Checking

## Purpose

Create a traceable research dossier that separates verified information from interpretation, testimony, folklore, belief, and speculation. Give the creator enough context to make an engaging video without overstating what the evidence supports.

This skill organizes research and evaluates sources. It does not replace expert judgment, guarantee truth, or generate a finished script.

## When to use

Use this skill when:
- A video covers psychology, science, health, history, culture, folklore, myths, spirituality, current events, or real-world claims.
- A script contains factual statements that need checking.
- Sources disagree or a popular claim may be misleading.
- The creator asks whether a story is true, partly true, disputed, or unsupported.

For clearly fictional stories with no factual framing, research may be limited to optional cultural or setting references.

## Required inputs

- Topic or specific question.
- Intended audience and content angle, if known.
- Relevant draft script or list of claims, if checking existing material.
- Geographic or cultural scope and time period, if relevant.
- Access to approved search and page-reading tools.

If the topic is broad, define a focused research question before searching. If tools cannot access reliable sources, state the limitation and do not simulate research.

## Evidence principles

### Source hierarchy

Prefer sources appropriate to the claim:
1. Primary research, original records, official statistics, laws, archival material, and direct documentation.
2. Systematic reviews, meta-analyses, scholarly books, and reputable academic or institutional publications.
3. Recognized expert organizations, museums, universities, and public agencies.
4. Reputable journalism that links to or identifies original evidence.
5. First-person accounts and community testimony, clearly labeled as testimony.
6. Blogs, social posts, forums, and unsourced summaries as leads only, not sole proof of consequential claims.

A source's prestige does not automatically make every statement correct. Evaluate the actual evidence and whether it directly supports the claim.

### Independence and balance

- Seek at least two genuinely independent sources for important factual claims when feasible.
- Trace secondary reporting back to the original study, record, or statement.
- Do not count multiple articles repeating one press release as independent confirmation.
- Search deliberately for credible counterevidence, limitations, and alternative explanations.
- Record conflicts between sources instead of hiding them.

### Claim status

Assign each material claim one status:
- `verified`: directly supported by strong, relevant evidence within the stated scope.
- `likely`: supported by credible evidence, but with meaningful limitations or incomplete confirmation.
- `disputed`: credible sources or evidence materially conflict.
- `unverified`: evidence is insufficient, inaccessible, or not independently confirmed.
- `outdated`: once accurate or reported, but no longer current.
- `false`: contradicted by strong evidence or misrepresents the cited source.

Use confidence labels carefully. Do not turn an absence of evidence into proof that something is impossible.

## Procedure

### 1. Frame the research question

Rewrite the topic as one or more answerable questions. Define:
- What exactly is being claimed?
- Who or what does the claim concern?
- Where and when does it apply?
- What evidence would support or weaken it?

Split compound claims into smaller testable statements.

### 2. Build a claim ledger

For each claim, create a stable ID such as `C001`. Record the exact wording to be evaluated, not a vague topic label. Separate factual claims from value judgments, creative premises, and rhetorical hooks.

### 3. Search and collect sources

Use approved search and page-reading tools. Prioritize primary and authoritative sources, then use reputable secondary sources for context. Record:
- Source ID, title, author or institution.
- Publication date and access date where available.
- Source type and direct URL.
- Relevant passage, data, or finding.
- Study population, method, sample, and limitations when applicable.
- Whether the source is primary or repeats another source.

Never invent a URL, quotation, author, study, statistic, or publication date. If a source cannot be opened, mark it as search-result-only and lower confidence.

### 4. Evaluate each source

Check:
- Does it directly support the exact claim?
- Is it current enough for this topic?
- Is the method suitable for the conclusion?
- Are sample size, population, geography, and context relevant?
- Are conflicts of interest or important limitations disclosed?
- Is the claim stronger than the source's actual wording?
- Are sources genuinely independent?

For scientific research, distinguish correlation from causation, animal or laboratory findings from human outcomes, preliminary findings from consensus, and statistical significance from practical importance.

### 5. Challenge the leading explanation

For each important claim:
- Search for credible contradictory evidence.
- Identify plausible alternative explanations.
- Look for uncertainty, methodological weaknesses, and boundary conditions.
- Note what evidence would change the conclusion.

Do not manufacture false balance. If evidence strongly favors one conclusion, say so and explain why.

### 6. Handle folklore, spiritual, and paranormal topics respectfully

Separate these layers:
- Documented cultural tradition or historical record.
- What a person or community reports experiencing.
- Religious or spiritual belief.
- Scientific explanation or evidence.
- Speculation and fictional embellishment.

Preserve cultural context and avoid presenting a belief as foolish. Equally, do not present testimony or tradition as scientific proof. State clearly when a supernatural claim has not been independently verified.

### 7. Write the research synthesis

Explain:
- What is well supported.
- What is plausible but uncertain.
- What remains disputed or unknown.
- What popular retellings get wrong.
- Which details are useful for a compelling and responsible video.

Use plain Indonesian suitable for the creator. Define technical terms briefly. Do not copy long passages from sources.

### 8. Create a script-safe claim map

For each claim, provide:
- Stable claim ID.
- Safe wording suitable for narration.
- Wording that would overstate the evidence.
- Status and confidence rationale.
- Supporting and contradicting source IDs.
- Necessary caveat or context.

The scriptwriting skill must preserve these claim IDs and evidence boundaries.

### 9. Final review

Before returning the dossier, verify that:
- Every material factual claim has a source or is explicitly marked unsupported.
- Source links and bibliographic details are real and traceable.
- Important claims have been challenged, not merely confirmed.
- Anecdote, belief, interpretation, and evidence are clearly separated.
- Dates and changing facts are current enough.
- The proposed video angle does not imply more certainty than the research allows.

## Output contract

Return a readable dossier with these sections:

1. Research question and scope.
2. Executive summary.
3. Claim ledger:
   - `claim_id`
   - `claim`
   - `status`
   - `confidence`
   - `safe_narration`
   - `overclaim_to_avoid`
   - `supporting_source_ids`
   - `contradicting_source_ids`
   - `caveat`
4. Source register:
   - `source_id`
   - `title`
   - `author_or_institution`
   - `publication_date`
   - `source_type`
   - `url`
   - `relevance_and_limitations`
5. Competing explanations and unresolved questions.
6. Suggested responsible content angles.
7. Research gaps and recommended next checks.
8. QC summary.

Use valid structured data only when the calling application explicitly requests machine-readable output. Otherwise use Markdown tables or clearly labeled sections.

## Quality checks

A dossier is ready for creator review only if:
- The research question is specific.
- Claims are atomic and traceable.
- Sources directly support the wording used.
- Counterevidence and uncertainty are visible.
- No citation or factual detail has been fabricated.
- Cultural and belief contexts are represented respectfully.
- The conclusion is proportionate to the evidence.

If key evidence is missing, set status to `needs_research`. If the topic cannot be responsibly assessed with available tools, set status to `blocked`.

## Boundaries and approvals

- Never invent sources, quotes, statistics, study results, or expert consensus.
- Never claim to have opened or read a source that was not accessible.
- Never diagnose a person or provide personalized medical advice through a research dossier.
- Do not treat popularity, repetition, or virality as evidence.
- Do not erase uncertainty to make a stronger hook.
- Do not write the final script, create storyboards, or generate media in this skill.
- Do not call paid services or spend credits.
- Mark the dossier `needs_review` until the creator approves the research direction.
- Pass unresolved questions forward; do not silently fill gaps with assumptions.
