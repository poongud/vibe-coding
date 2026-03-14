---
name: brd-manager
description: Create or edit BRD files from feature documents and delta history using versioned naming.
---

# BRD Manager Skill

Use this skill when the user asks to generate a BRD from feature files or update an existing BRD.

## Template Source
- For new BRD files or major BRD revisions, use `Templates/BRD_Template.md` as the starting structure.
- Preserve versioned naming and add project-specific traceability from feature files and delta history.

## Target Pattern
- `BRD/BRD-F{FeatureID}-{YYYY-MM-DD}-v{N}.md`

## Required Sections
- `Business Objective`
- `Success Metrics / KPIs`
- `In-Scope`
- `Out-of-Scope`
- `Assumptions`
- `Risks`
- `Constraints`
- `Functional Requirements` table
- `Non-Functional Requirements` table
- `Source`

## Execution Rules
1. For new BRD: start at `v1` unless prior version exists.
2. For edit: create next version when change is material; otherwise update current only if explicitly requested.
3. Pull source truth from feature file and latest delta file.
4. Keep requirement wording testable and traceable to feature IDs.
5. When applying the BRD template, retain its document-control structure and complete sections with workspace-specific traceability, KPI, risks, dependencies, and source references.

## Output Format
1. BRD file created/updated
2. Version decision and rationale
3. Requirement and KPI changes
4. Source traceability used (feature + delta)
