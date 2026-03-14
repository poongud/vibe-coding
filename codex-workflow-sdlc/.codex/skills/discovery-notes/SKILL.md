---
name: discovery-notes
description: Add or edit discovery meeting and mail notes, then convert note changes into feature-impact summaries.
---

# Discovery Notes Skill

Use this skill when the user wants to add, edit, or normalize notes under `Discovery/Meeting/` or `Discovery/Mail/`.

## Inputs You Should Accept
- Operation: `add` or `edit`
- Source type: `Meeting` or `Mail`
- Date: `YYYY-MM-DD`
- Content updates or full note content

## Execution Rules
1. File path format must be `Discovery/<Meeting|Mail>/Note-YYYY-MM-DD.txt`.
2. If `add`, create file if missing; if present, append unless user asks overwrite.
3. If `edit`, preserve unchanged lines and only apply requested modifications.
4. Keep note content structured using optional tags when possible:
- `[FEATURE]`
- `[ADD]`
- `[UPDATE]`
- `[REMOVE]`
- `[PHASE]`
- `[STATUS]`
- `[KPI]`
5. After save, provide a short impact summary for Feature-Master updates.

## Output Format
1. File updated
2. What changed
3. Feature impact candidates
4. Next recommended action (Feature-Master/Delta/BRD)
