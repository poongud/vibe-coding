---
name: feature-master
description: Add or edit Feature-Master/Feature-Master.csv rows and keep phase/status/KPI/delta metadata consistent.
---

# Feature Master Skill

Use this skill when the user wants to maintain the master feature index.

## Target File
- `Feature-Master/Feature-Master.csv`

## Required Columns
- `Feature_ID`
- `Name`
- `Phase`
- `Status`
- `KPI`
- `Delta_Version`
- `Last_Updated`
- `SOW_Ref`

## Execution Rules
1. Preserve CSV header and column order.
2. On add, enforce unique `Feature_ID`.
3. On edit, only change specified columns.
4. Update `Last_Updated` whenever any row field changes.
5. If delta-related changes occur, increment or align `Delta_Version`.

## Output Format
1. Row(s) updated
2. Column-level changes
3. Validation checks run (ID uniqueness, required fields)
4. Next recommended file updates (feature doc / delta / BRD)
