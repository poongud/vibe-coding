# Capability Workflow

This guide explains how to evaluate Adobe Commerce capabilities before committing to customization.

## Goal

Map business requirements to Adobe Commerce native capabilities first, then isolate only the real gaps that need Extension or Custom work.

## Principles

- Prefer Native first.
- Use Config before Extension.
- Use Extension before Custom.
- Treat Custom as the last option, not the default.
- Record rationale for every non-native decision.

## Workflow

1. Start from a clear business requirement.
2. Identify the target domain:
   `catalog`, `pricing`, `inventory`, `checkout`, `customer`, `content`, `integration`, or `operations`.
3. Check whether Adobe Commerce already supports the outcome natively.
4. If not native, check whether configuration can achieve it without code.
5. If not configuration-only, evaluate whether an extension point or module is enough.
6. Only then classify the requirement as a true custom gap.
7. Record impact on upgrade, maintenance, security, and downstream systems.
8. Feed the result back into the feature file, SOW decision, and BRD scope.

## Decision model

Use one of these fit-gap labels in feature documents:

- `Native`
- `Config`
- `Extension`
- `Custom`

## Required questions

Ask these questions for each requirement:

- Is this business behavior mandatory or just preferred?
- Is it regulatory, contractual, or operationally optional?
- Can process change solve part of the need?
- Can Adobe Commerce achieve this with configuration?
- Is the requested customization worth the long-term upgrade cost?
- What cross-domain impacts will this create?

## Inputs

Typical inputs for capability review:

- discovery meeting notes
- stakeholder mail notes
- SOW scope statements
- feature requirements
- KPI or business outcome targets

## Outputs

Capability analysis should produce:

- a fit-gap classification
- short rationale
- assumptions and constraints
- risk notes
- recommendation for next step

## Recommended handoff pattern

1. `discovery-notes` identifies impacted features.
2. `feature-details` captures FR/NFR and fit-gap candidates.
3. `commerce-ba` sharpens business intent and traceability.
4. `commerce-architect` validates the chosen path and challenges unnecessary customization.
5. `sow-manager` or `brd-manager` updates downstream artifacts if the decision changes scope.

## What good output looks like

For each requirement, capture:

- requirement ID
- business intent
- fit-gap label
- rationale
- dependencies
- risk
- recommended implementation path

## Escalate when

Escalate for deeper review when:

- multiple domains are affected
- checkout or payment flows are impacted
- ERP, CRM, OMS, or third-party integrations are involved
- performance or security risk increases
- the recommendation moves from Config or Extension to Custom

## Success criteria

- Most requirements land in `Native` or `Config`.
- Customization is explicit, justified, and traceable.
- Each feature file clearly explains why the chosen path was selected.
- BRD scope reflects validated capability decisions rather than raw stakeholder requests.
