---
name: feature-details
description: Add or edit individual feature documents (Fxxx-*.md), including FR/NFR, fit-gap table, and review history.
---

# Feature Details Skill

Use this skill when the user asks to create or update a specific feature file in `Feature-Master/`.

## Template Source
- For new feature files, start from `Templates/FRD_Template_Generic.md` and adapt it to the repository's feature-detail structure.
- Preserve the repository-required sections even when the source template contains broader FRD content.

## Target Pattern
- `Feature-Master/Fxxx-<Feature-Name>.md`

## Required Sections
- `Summary`
- `Functional Requirements`
- `Non-Functional Requirements`
- `Fit-Gap (Native/Config/Extension/Custom)`
- `Review Notes (BA/Architect)`
- `Delta History`

## Execution Rules
1. Keep requirement IDs stable (`FR1`, `FR2`, `NFR1`, etc.).
2. Apply minimal diffs for edits; do not rewrite unrelated sections.
3. Add dated review entries for BA or Architect changes.
4. When scope changes materially, add or update delta-history entry.
5. Keep language implementation-ready and testable.
6. For new files, map the FRD template into the feature document so it includes summary, FR, NFR, fit-gap, review notes, and delta history.
7. When the FRD template introduces extra useful sections such as actors, dependencies, business rules, or traceability, fold them into the feature file where appropriate instead of dropping them blindly.

## Output Format
1. Feature file updated
2. Requirement-level changes
3. Fit-gap implications
4. Delta/BRD impact
