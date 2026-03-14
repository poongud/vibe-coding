# User Instructions

This guide provides reusable prompts and decision rules for managing SOW scope, features, versions, and discovery-driven requirement changes in this workspace.

## Canonical Folders and Files

Use these standard workspace locations for all project artifacts.

- `Templates/BRD_Template.md`
- `Templates/FRD_Template_Generic.md`
- `Templates/TSD_Template_Generic.md`
- `SOW/SOW-Feature-List.md`
- `Feature-Master/Feature-Master.csv`
- `Feature-Master/Fxxx-<Feature-Name>.md`
- `Feature-Master/delta/delta-Fxxx-vN.md`
- `BRD/BRD-F{FeatureID}-{YYYY-MM-DD}-v{N}.md`
- `TSD/TSD-F{FeatureID}-{YYYY-MM-DD}-v{N}.md`
- `Discovery/Meeting/Note-YYYY-MM-DD.txt`
- `Discovery/Mail/Note-YYYY-MM-DD.txt`

## Folder Usage

- `Templates/` stores the BRD, FRD-style feature-detail, and TSD base templates.
- `SOW/` stores the scope baseline and SOW scope updates.
- `Feature-Master/` stores the feature tracking CSV and feature detail documents.
- `Feature-Master/delta/` stores material feature change history.
- `BRD/` stores versioned BRD documents.
- `TSD/` stores versioned technical solution design documents.
- `Discovery/Meeting/` stores discovery workshop and meeting notes.
- `Discovery/Mail/` stores discovery-related mail notes and written inputs.

## Workflow Diagram

```mermaid
flowchart TD
    A["Discovery Input<br/>Discovery/Meeting or Discovery/Mail"] --> B["discovery-notes<br/>normalize and classify changes"]
    B --> C{"Change type?"}

    C -->|"New feature"| D["feature-master<br/>add row in Feature-Master.csv"]
    D --> E["feature-details<br/>create Feature-Master/Fxxx-*.md from FRD template"]

    C -->|"Minor update"| F["feature-details<br/>update feature detail file"]
    F --> G["feature-master<br/>sync metadata and Last_Updated"]

    C -->|"Material change"| H["feature-details<br/>update feature detail file"]
    H --> I["feature-master<br/>sync metadata"]
    I --> J["Create delta<br/>Feature-Master/delta/delta-Fxxx-vN.md"]
    J --> K{"Need architect review?"}
    K -->|"Yes"| L["commerce-architect<br/>fit-gap and design review"]
    K -->|"No"| M["Continue"]
    L --> M

    B --> N{"SOW impact?"}
    N -->|"Yes"| O["sow-manager<br/>update SOW/SOW-Feature-List.md"]
    N -->|"No"| M
    O --> M

    M --> P{"Need BRD?"}
    P -->|"Yes"| Q["brd-manager<br/>create BRD/BRD-F{FeatureID}-YYYY-MM-DD-vN.md from BRD template"]
    P -->|"No"| R{"Need TSD?"}
    Q --> R
    R -->|"Yes"| S["Create TSD<br/>TSD/TSD-F{FeatureID}-YYYY-MM-DD-vN.md from TSD template"]
    R -->|"No"| T["Workflow complete"]
    S --> T
    E --> T
    G --> T
```

## Core Rule

- Treat `Feature-Master/Feature-Master.csv` as the system of record for feature identity and tracking metadata.
- Treat each `Fxxx-*.md` file as the detailed child artifact for that feature.
- Keep `Feature-Master/Feature-Master.csv` and the feature detail file aligned for every real feature update.
- Most discovery note changes should update the feature detail file first, then sync metadata in `Feature-Master/Feature-Master.csv`.

## SOW Scope Add or Edit

Use `sow-manager` when scope changes at the SOW or planned-scope level.

```text
Use sow-manager.

Source: <Discovery/Meeting/Note-YYYY-MM-DD.txt / Discovery/Mail/Note-YYYY-MM-DD.txt / direct instruction>
Operation: add scope | edit scope | remove scope
SOW section: <section or area>
Change summary: <what changed>
Reason: <why>
Impact expected: <new feature | existing feature update | BRD impact | no downstream impact>

Tasks:
1. Update the SOW scope wording.
2. Identify impacted features.
3. Tell me whether this creates a new feature or changes an existing one.
4. Recommend downstream updates needed in Feature-Master, feature detail files, delta files, and BRD.
5. Prefer Native/Config before Custom.
```

## Add New Feature

Use `feature-master` and `feature-details` together when creating a new feature.

```text
Use feature-master and feature-details.

Operation: add new feature
Source: <discovery note / SOW change / direct request>
Feature name: <name>
Business objective: <objective>
KPI: <kpi>
Phase: <phase>
Status: Draft
SOW reference: <ref if available>

Tasks:
1. Add a new row in `Feature-Master/Feature-Master.csv` with the next `Feature_ID`.
2. Create the matching `Feature-Master/Fxxx-<name>.md` file using `Templates/FRD_Template_Generic.md`.
3. Populate summary, FR, NFR, assumptions, dependencies, and initial fit-gap view.
4. Keep Feature-Master and feature detail file aligned.
5. Leave Delta_Version blank unless this is a formal baseline revision.
```

## Edit Existing Feature

Use `feature-details` first, then `feature-master` for metadata sync.

```text
Use feature-details and feature-master.

Operation: edit existing feature
Feature ID: <Fxxx>
Source: <discovery note / mail / workshop change>
Requested changes:
- <change 1>
- <change 2>

Tasks:
1. Update the feature detail file in `Feature-Master/`.
2. Update `Feature-Master/Feature-Master.csv` metadata if Name, Phase, Status, KPI, or Last_Updated changed.
3. Decide whether the change is minor or material.
4. If minor, do not create a delta version.
5. If material, create the next delta version in `Feature-Master/delta/` and update `Delta_Version` in `Feature-Master/Feature-Master.csv`.
6. Keep wording testable and traceable.
```

## Material Feature Change With Versioning

Use this when a requirement change is material and should be versioned.

```text
Use feature-details and feature-master.

Operation: material feature change
Feature ID: <Fxxx>
Source: <discovery note / stakeholder update>
Current version context: <if known>
Change type: scope add | scope remove | requirement update | KPI update | dependency change | fit-gap change

Tasks:
1. Update the feature detail file in `Feature-Master/` with the new requirements.
2. Create the next delta file in `Feature-Master/delta/`.
3. Update `Delta_Version` and `Last_Updated` in `Feature-Master/Feature-Master.csv`.
4. Summarize Added, Updated, and Removed items.
5. Tell me whether commerce-architect review is required.
6. Tell me whether BRD versioning is required.
```

## Discovery Notes Change Feature Requirements

This is the default path when discovery notes alter feature requirements.

```text
Use discovery-notes, then feature-details and feature-master.

Source note: <Discovery/Meeting/Note-YYYY-MM-DD.txt or Mail note>
Task:
1. Normalize the note.
2. Identify impacted features.
3. Classify each impact as:
   - new feature
   - minor update
   - material change
4. For each impacted existing feature, update the feature detail file.
5. Sync `Feature-Master/Feature-Master.csv` metadata.
6. Create or increment delta version only for material changes.
7. Flag if sow-manager or brd-manager is needed.
```

## Alignment Rules

- No feature row should exist without a matching feature detail file.
- No feature detail file should exist without a matching row in `Feature-Master/Feature-Master.csv`.
- `Feature_ID` is assigned from `Feature-Master/Feature-Master.csv`, not from the detail file.
- `Name` in `Feature-Master/Feature-Master.csv` and the feature detail file should match.
- `Status`, `Phase`, `KPI`, `Delta_Version`, and `Last_Updated` belong in `Feature-Master/Feature-Master.csv`.
- Detailed requirements, fit-gap logic, assumptions, dependencies, and review notes belong in the feature detail file.

## Versioning Rules

- Draft refinement: do not create a delta by default.
- First reviewable or approved baseline: optionally create `v1` if baseline control is needed.
- Any material change after a baseline exists: create or increment the delta version.
- Minor wording, typo, or clarification edits: update the detail file and `Last_Updated`, but do not force a delta.

## Change Classification

### Minor Change

Examples:
- wording cleanup
- typo fix
- non-scope clarification
- small acceptance refinement with no business or solution impact

Action:
- update feature detail file
- update `Last_Updated` if needed
- do not create delta version

### Material Change

Examples:
- scope added or removed
- KPI changed
- fit changed from Native/Config to Extension/Custom
- dependency or integration changed
- acceptance criteria materially changed
- phase or status changed in a way that affects planning or baseline

Action:
- update feature detail file
- create next delta file
- update `Delta_Version` and `Last_Updated`
- consider architect review
- consider BRD versioning

## Recommended Operational Flow

1. Discovery note or stakeholder input arrives.
2. Use `discovery-notes` if raw notes need normalization.
3. Classify the impact as new feature, minor update, or material change.
4. Use `feature-details` to update or create the feature detail file.
5. Use `feature-master` to sync tracking metadata.
6. If scope changed materially, create or increment the delta version.
7. If fit-gap or solution direction changed, request `commerce-architect` review.
8. If SOW scope changed, use `sow-manager`.
9. If an approved baseline changed, use `brd-manager`.
10. If a technical design document is needed, create it in `TSD/` using `Templates/TSD_Template_Generic.md`.

## Quick Decision Guide

- New feature: create `Feature-Master/Feature-Master.csv` row and matching feature detail file.
- Existing feature, minor edit: update detail file and refresh metadata only.
- Existing feature, material change: update detail file, create delta, sync metadata, and assess architect/BRD impact.
- SOW wording or scope changed: use `sow-manager`.
- Discovery note changes requirements: use `discovery-notes`, then update feature artifacts.
