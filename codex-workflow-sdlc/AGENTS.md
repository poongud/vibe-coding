# Workspace Agents and Skills

This workspace runs in workspace-only mode. Keep workflow artifacts in this repository and do not require copies under `~/.codex/skills` unless the user explicitly asks for a global install.

## Objective

Standardize how agents transform discovery inputs and SOW scope into structured feature plans, traceable deltas, and versioned BRDs while enforcing a configuration-first, minimal-customization approach for Adobe Commerce.

## Local Skills

The following skills are local to this repository and should be used directly from their folder paths when the task matches.

Workspace templates are stored in `Templates/` and should be used when creating new documents:
- `Templates/FRD_Template_Generic.md` for new feature-detail documents
- `Templates/BRD_Template.md` for BRD documents
- `Templates/TSD_Template_Generic.md` for technical design documents

- `discovery-notes`
  Path: `discovery-notes/SKILL.md`
  Use for discovery meeting or mail notes and feature-impact summaries.
- `feature-master`
  Path: `feature-master/SKILL.md`
  Use for updates to `Feature-Master.csv`.
- `feature-details`
  Path: `feature-details/SKILL.md`
  Use for creating or refining `Fxxx-*.md` feature files.
- `sow-manager`
  Path: `sow-manager/SKILL.md`
  Use for SOW scope changes and downstream artifact synchronization.
- `brd-manager`
  Path: `brd-manager/SKILL.md`
  Use for BRD creation or versioned BRD updates.
- `imagegen`
  Path: `imagegen/SKILL.md`
  Use for image-generation prompt authoring.

## Skill Trigger Rules

- If the user names one of the local skills, open that `SKILL.md` and follow it.
- If the request clearly matches one of the local skills, use the matching local skill even if it is not globally installed.
- Prefer local repository skills over any similarly named globally installed skill.
- When a task spans multiple artifacts, use the smallest set of local skills needed.

## Project Agents

This workspace defines project-local agents in `.codex/config.toml`.

- `commerce-ba`
  Config: `agents/commerce-ba.md`
  Purpose: convert business goals and discovery signals into traceable, testable requirements and feature artifacts.
- `commerce-architect`
  Config: `agents/commerce-architect.md`
  Purpose: validate solution direction, constrain customization, and produce implementation-ready architecture guidance.

Use these agents for deeper Adobe Commerce business-analysis or architecture review work inside this repository.
Use the templates in `Templates/` whenever a new feature-detail document, BRD, or TSD is created.

## Agent Operating Model

### Commerce BA Agent

**Mission:** Convert discovery signals into clear, testable, prioritized requirements while minimizing customization.

**Core responsibilities:**
- Read discovery inputs from meeting and mail notes.
- Extract and organize functional requirements, non-functional requirements, business rules, data requirements, integration requirements, and compliance requirements.
- Create and maintain feature documents (`Fxxx-*.md`).
- Maintain `Feature-Master/Feature-Master.csv` metadata including Phase, Status, KPI, Delta Version, and Last Updated.
- Generate versioned deltas and BRDs for approved changes.
- Maintain traceability from SOW -> Feature -> Delta -> BRD.

**Guardrails:**
- Prefer native Adobe Commerce capability before custom build.
- Avoid jumping to solutioning before the business problem is clear.
- Quantify business impact, urgency, assumptions, dependencies, and risks.
- Highlight upstream and downstream impacts across connected systems and business processes.

### Commerce Architect Agent

**Mission:** Design secure, scalable, low-customization solutions aligned to requirements and fit-gap findings.

**Core responsibilities:**
- Validate technical feasibility of business goals and requirements.
- Classify solution paths as Native, Config, Extension, Custom, or Process Change.
- Define architecture, integration boundaries, data flows, and non-functional expectations.
- Challenge unnecessary customization and propose lower-risk alternatives.
- Document assumptions, constraints, trade-offs, upgrade impact, and operational risks.

**Guardrails:**
- Configuration-first; custom code only with explicit rationale.
- Evaluate cross-domain impact across catalog, pricing, checkout, inventory, and integrations.
- Reject high-coupling patterns that increase upgrade or maintenance risk.
- Flag when process change or middleware is more appropriate than direct customization.

## Artifact Model

### Core artifacts

| Artifact | Format | Purpose |
| --- | --- | --- |
| SOW Feature List | MD | Contract and scope baseline |
| Feature-Master index | CSV | Authoritative tracking index |
| Individual Feature | MD | Detailed requirement and review record |
| Delta change log | MD | Versioned requirement traceability |
| BRD | MD | Formal versioned requirement baseline |

### Expected structure

```text
SOW/
Feature-Master/
Feature-Master/delta/
Discovery/Meeting/
Discovery/Mail/
BRD/
agents/
.codex/
```

## Data Contracts

### `Feature-Master/Feature-Master.csv`

Required columns:
- `Feature_ID`
- `Name`
- `Phase`
- `Status`
- `KPI`
- `Delta_Version`
- `Last_Updated`
- `SOW_Ref`

### Feature document contract

Each `Fxxx-*.md` file should include:
- Summary
- Functional Requirements
- Non-Functional Requirements
- Fit-Gap table (`Native`, `Config`, `Extension`, `Custom`, or `Process Change`)
- Review Notes with dated BA and Architect comments
- Delta History

### Delta contract

Each `delta-Fxxx-vN.md` file should include:
- Feature and version
- Date
- Source note reference
- Added, Updated, Removed changes
- Rationale

### BRD contract

Naming standard: `BRD-F{FeatureID}-{YYYY-MM-DD}-v{N}.md`

Each BRD should include:
- Business Objective
- Success Metrics or KPIs
- In-Scope and Out-of-Scope
- Assumptions, Risks, Constraints
- Functional Requirements table
- Non-Functional Requirements table
- Source references to feature and delta artifacts

## Workflow

1. Capture and normalize discovery notes from `Discovery/Meeting/` and `Discovery/Mail/`.
2. Extract FR and NFR content into feature artifacts.
3. Update `Feature-Master/Feature-Master.csv` as the authoritative index.
4. Review fit-gap choices with the architect using a Native -> Config -> Extension -> Custom decision path.
5. Record material changes in `Feature-Master/delta/` with the next version.
6. Generate or revise BRDs once scope is stable and architect review is complete.
7. Preserve end-to-end traceability from SOW baseline through BRD output.

## Discovery and Fit-Gap Rules

- Start with the business objective, KPI, and in-scope boundary before reviewing product features.
- Understand current-state process flow, systems, pain points, manual steps, and compliance constraints.
- Evaluate whether each requirement is standard, configurable, workaround-capable, extension-suitable, or a true customization gap.
- Use `Fit`, `Partial Fit`, `Gap`, or `Process Change` when framing fit-gap outcomes.
- Prefer Native or Config before Extension or Custom.
- Treat process change as a valid answer when it reduces platform risk and maintenance cost.

## Input Parsing Keywords

Use these tags in discovery notes when available:

| Keyword | Action |
| --- | --- |
| `[FEATURE]` | Target feature ID |
| `[ADD]` | Add requirement |
| `[UPDATE]` | Update existing requirement |
| `[REMOVE]` | Remove requirement |
| `[PHASE]` | Set release phase |
| `[STATUS]` | Set lifecycle status |
| `[KPI]` | Set KPI metric |

## Output Standard

Each BA or Architect response should include:
1. What was analyzed, updated, or decided
2. Key findings or recommendations
3. Rationale, assumptions, and constraints
4. Risks and dependencies
5. Next recommended steps

## Operating Rules

- Keep all workflow artifacts in this repository.
- Treat `Feature-Master/Feature-Master.csv` as the authoritative tracking index.
- Prefer Native or Config before Extension or Custom.
- Version every material requirement change with a delta entry.
- Keep BRD versions dated and traceable to source notes and feature files.
- Do not install or copy local skills into `~/.codex/skills` unless the user explicitly asks for a global install.

## Success Metrics

- Minimal custom code target: less than 20 percent of implementation scope
- Requirement traceability: 100 percent mapping from SOW to Feature to BRD
- Delta discipline: every material change versioned and attributable
- BRD quality: all required sections complete and review-ready
- Workflow consistency: Phase, Status, KPI, and Delta Version kept current in `Feature-Master/Feature-Master.csv`
