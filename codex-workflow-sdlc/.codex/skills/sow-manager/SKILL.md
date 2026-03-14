---
name: sow-manager
description: Add or edit SOW feature scope and internally orchestrate commerce-ba and commerce-architect updates to SOW, Feature-Master CSV, and feature details.
---

# SOW Manager Skill

Use this skill when the user asks to add, revise, or remove SOW feature scope statements.
This skill must internally orchestrate subagents to keep downstream artifacts synchronized.

## Required Subagents
- `commerce-ba`
- `commerce-architect`

## Target Files
- `SOW/SOW-Feature-List.md`
- `Feature-Master/Feature-Master.csv`
- `Feature-Master/Fxxx-*.md`

## Execution Rules
1. Maintain contract-style wording and explicit scope boundaries.
2. For edits, retain historical intent and avoid accidental scope expansion.
3. Run internal workflow in this order:
- BA draft update for SOW, Feature-Master row delta, and feature detail changes
- Architect review for fit-gap, risk, and customization control
- Apply final approved edits to files
4. For each feature update, include or preserve:
- Feature ID (for example `F001`)
- Feature name
- Scope summary
- Phase if provided
- SOW reference section if available
5. Keep `Feature-Master.csv` column order:
- `Feature_ID,Name,Phase,Status,KPI,Delta_Version,Last_Updated,SOW_Ref`
6. For new or updated feature markdown docs, maintain sections:
- Summary
- Functional Requirements
- Non-Functional Requirements
- Fit-Gap (Native/Config/Extension/Custom)
- Review Notes (BA/Architect)
- Delta History
7. Update `Last_Updated` using `YYYY-MM-DD` on every CSV row change.
8. If requirements changed materially, update `Delta History` and recommend BRD create/update.

## Output Format
1. Subagents executed (BA + Architect)
2. Files changed (SOW + Feature-Master CSV + Feature detail)
3. Before/after scope intent
4. Traceability notes (Feature ID / SOW ref)
5. BRD follow-up recommendation
