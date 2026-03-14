# Codex Workflow README

This workspace contains a lightweight AI-assisted workflow for Adobe Commerce discovery, feature planning, fit-gap review, and BRD generation.

This repository is intended to work in workspace-only mode. The local skills in this repo should be used directly from the workspace and do not need to be copied into `~/.codex/skills`.

## What is in this workspace

- `Agent.md`
  Defines the overall operating model for BA and Architect collaboration.
- `.codex/config.toml`
  Registers the project-level subagents `commerce-ba` and `commerce-architect`.
- `AGENTS.md`
  Declares the workspace-local skills and instructs Codex to use them from this repo.
- `agents/`
  Contains the subagent instructions used by the project workflow.
- `brd-manager/`
  Skill for creating and updating versioned BRDs.
- `discovery-notes/`
  Skill for capturing and normalizing discovery inputs.
- `feature-master/`
  Skill for maintaining `Feature-Master.csv`.
- `feature-details/`
  Skill for updating individual feature documents.
- `sow-manager/`
  Skill for orchestrating SOW, feature, and BRD-impact updates.
- `imagegen/`
  Utility skill for writing image-generation prompts.

## Core workflow

1. Capture discovery inputs in `Discovery/Meeting/` or `Discovery/Mail/`.
2. Use `discovery-notes` to normalize notes and identify feature impacts.
3. Use `feature-master` to add or update master feature metadata.
4. Use `feature-details` to create or refine `Fxxx-*.md` feature documents.
5. Use `sow-manager` when SOW scope changes and downstream artifacts must stay aligned.
6. Let `commerce-architect` review fit-gap choices and constrain customization.
7. Use `brd-manager` to create or revise BRD versions once scope is stable.

## How to use the skills

If slash-command autocomplete is active, use:

- `/discovery-notes`
- `/feature-master`
- `/feature-details`
- `/sow-manager`
- `/brd-manager`
- `/imagegen`

If autocomplete is not active, refer to the skill folders directly:

- `brd-manager/SKILL.md`
- `discovery-notes/SKILL.md`
- `feature-master/SKILL.md`
- `feature-details/SKILL.md`
- `sow-manager/SKILL.md`

## How to use the project agents

The project config in `.codex/config.toml` defines:

- `commerce-ba`
- `commerce-architect`

Use them when work needs deeper business-analysis or architecture review, especially in the `sow-manager` flow.

## Recommended operating pattern

- Start with notes, not features.
- Keep `Feature-Master.csv` as the authoritative tracking index.
- Keep feature files implementation-ready and traceable.
- Prefer Native or Config before Extension or Custom.
- Version delta and BRD outputs whenever scope changes materially.

## Expected artifact structure

```text
SOW/
Feature-Master/
Feature-Master/delta/
Discovery/Meeting/
Discovery/Mail/
BRD/
```

## Example sequence

1. Add discovery notes for a workshop.
2. Summarize impacted features.
3. Add or update rows in `Feature-Master.csv`.
4. Update `Fxxx-*.md` with FR, NFR, fit-gap, and review notes.
5. Run architect review for customization control.
6. Generate a BRD version when the feature is ready.

## Capability workflow

For the native-capability and fit-gap decision process, use [CAPABILITY-WORKFLOW.md](/Users/pnatarajan/Library/CloudStorage/OneDrive-Adobe/POC-AI-SDLC%20-%20Documents/Codex-Workflow/CAPABILITY-WORKFLOW.md).
