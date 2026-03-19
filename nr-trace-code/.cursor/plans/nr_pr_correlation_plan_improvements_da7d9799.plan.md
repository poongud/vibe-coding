---
name: NR PR Correlation Plan Improvements
overview: "Improve the NewRelic GitHub Correlation plan by: (1) adding NRQL query preparation via SKILL/subagent using newrelic.md knowledge, (2) making nr-pr-correlation check New Relic first then optionally review code via dynamically discovered MCP (not hardcoded PR Review MCP), and (3) supporting user-prompt-driven optional code check (repo vs local)."
todos: []
isProject: false
---

# NR-PR Correlation Plan Improvements

## Summary of Requested Changes

1. **NRQL Query Preparation**: Use SKILL or subagent to properly prepare NRQL queries, referencing knowledge from [newrelic.md](/opt/homebrew/var/www/adani_kcl/src/GDC-cursor/agents/newrelic.md)
2. **nr-pr-correlation Flow**: Check New Relic transactions first → generate report → optionally review code via external MCP (dynamic discovery, not hardcoded PR Review MCP)
3. **Optional Code Check**: Whether to check repo or local file depends on user prompt
4. **No PR Review MCP at Prompt Time**: Agent discovers and uses MCP tools at runtime via function calls, not by embedding PR Review MCP in the prompt

---

## 1. NRQL Query Preparation via SKILL

### Approach: Extend nr-correlation Skill + New nrql-query Skill

**Option A (Recommended)**: Create a dedicated `nrql-query` skill that bundles NRQL syntax and patterns from [newrelic.md](/opt/homebrew/var/www/adani_kcl/src/GDC-cursor/agents/newrelic.md). The nr-correlation skill will reference it when preparing queries.

**New file**: `[.cursor/skills/nrql-query/SKILL.md](.cursor/skills/nrql-query/SKILL.md)`

Content to include (from newrelic.md):

- NRQL syntax fundamentals (SELECT, FROM, WHERE, FACET, ORDER BY, LIMIT, SINCE)
- Transaction data type attributes (`name`, `duration`, `appName`, `trace.id`, etc.)
- Common query patterns for slow transactions, trace IDs, spans
- Natural language → NRQL mapping (e.g., "slowest transactions" → `SELECT average(duration) as avg_duration, name, count(*) FROM Transaction ... ORDER BY avg_duration DESC LIMIT 5`)

**Update**: `[.cursor/skills/nr-correlation/SKILL.md](.cursor/skills/nr-correlation/SKILL.md)` — add section: "Before calling `nrql_query` or `get_slow_transactions`, use the nrql-query skill to construct valid NRQL."

**Subagent alternative**: Use `mcp_task` with `subagent_type: generalPurpose` when complex/custom NRQL is needed — pass newrelic.md context and user intent to generate the query before calling MCP. This is useful when the user asks for non-standard queries (errors, logs, infrastructure).

---

## 2. nr-pr-correlation Command Flow (Revised)

### New Flow

```mermaid
flowchart TD
    subgraph mandatory [Mandatory Steps]
        A[User runs nr-pr-correlation]
        B[1. Fetch slow transactions via get_slow_transactions]
        C[2. Review traces via get_trace_by_id / nrql_query]
        D[3. Generate report to reports/nr-pr-correlation-timestamp.md]
    end

    subgraph optional [Optional - User Prompt Dependent]
        E{User prompt requests code review?}
        F[4a. Discover available MCP tools at runtime]
        G[4b. Use external MCP for code review - e.g. get_pr_analysis_data, repository_get_file_content, or local file read]
        H[4c. Update same report with code findings]
    end

    A --> B --> C --> D
    D --> E
    E -->|Yes| F --> G --> H
    E -->|No| End[End]
```



### Key Changes


| Aspect      | Before                               | After                                                                 |
| ----------- | ------------------------------------ | --------------------------------------------------------------------- |
| Code review | Always use GitHub MCP                | Optional; depends on user prompt                                      |
| MCP usage   | Hardcoded "use GitHub MCP" in prompt | Agent checks available MCP tools and calls appropriate functions      |
| Code source | Repo only                            | Repo OR local file based on user prompt                               |
| Report      | Single generation                    | Generate report, then optionally update same report after code review |


---

## 3. Dynamic MCP Discovery (No PR Review MCP in Prompt)

**Current problem**: [performance-reviewer.md](.cursor/agents/performance-reviewer.md) and [nr-pr-correlation.md](.cursor/commands/nr-pr-correlation.md) explicitly instruct "Use GitHub MCP" and "Use PR Review MCP" in the prompt.

**Change**: Remove hardcoded MCP references. Instead:

- Instruct the agent: "When code review is requested, list available MCP tools and use whichever tools are appropriate (e.g., `get_pr_analysis_data`, `repository_get_file_content`, `git_log_or_diff`, or local file read via workspace)."
- The agent will call `call_mcp_tool` or equivalent at runtime based on what tools exist — no PR Review MCP integration at prompt time.

**Files to update**:

- `[.cursor/commands/nr-pr-correlation.md](.cursor/commands/nr-pr-correlation.md)`
- `[.cursor/agents/performance-reviewer.md](.cursor/agents/performance-reviewer.md)`

---

## 4. Optional Code Check (Repo vs Local)

User prompt drives whether to:

- **Repo**: Use MCP tools (GitLens, PR Review, etc.) for remote repo content
- **Local**: Use workspace file read (e.g., `Read` tool) for local files

**Command instruction**: "If the user asks to 'check code' or 'review code', determine from context whether they mean (a) code in the repo/PR or (b) local files in the workspace. Use the appropriate method: MCP for repo/PR, workspace read for local."

---

## 5. Report Update Flow

- **Initial report**: `reports/nr-pr-correlation-{timestamp}.md` with slow transaction summary, trace analysis, findings, recommendations.
- **If code review is performed**: Append or update the same report file with:
  - Section "Code Review (from repo/local)"
  - File paths and line references
  - Additional findings and recommendations from code analysis

---

## 6. Files to Create or Modify


| File                                                                                                                                     | Action                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `[.cursor/skills/nrql-query/SKILL.md](.cursor/skills/nrql-query/SKILL.md)`                                                               | **Create** — NRQL syntax and patterns from newrelic.md        |
| `[.cursor/skills/nr-correlation/SKILL.md](.cursor/skills/nr-correlation/SKILL.md)`                                                       | **Update** — Reference nrql-query skill for query preparation |
| `[.cursor/commands/nr-pr-correlation.md](.cursor/commands/nr-pr-correlation.md)`                                                         | **Update** — New flow, optional code check, dynamic MCP       |
| `[.cursor/agents/performance-reviewer.md](.cursor/agents/performance-reviewer.md)`                                                       | **Update** — Remove hardcoded MCP; add dynamic discovery      |
| `[.cursor/plans/newrelic_github_correlation_plugin_79caeac9.plan.md](.cursor/plans/newrelic_github_correlation_plugin_79caeac9.plan.md)` | **Update** — Reflect all changes above                        |


---

## 7. NRQL Query Fix (MCP Server)

The current `get_slow_transactions` NRQL in [mcp-server/dist/index.js](mcp-server/dist/index.js) line 145 has a syntax issue: `FACET \`nameLIMIT 5` (missing space). It should be:

```nrql
FROM Transaction WHERE ... SELECT average(duration) as avgDuration, `name`, count(*) as count FACET `name` ORDER BY avgDuration DESC LIMIT 5 SINCE N MINUTES AGO
```

Fix in [mcp-server/src/index.ts](mcp-server/src/index.ts) and rebuild.

---

## 8. Knowledge Context for NRQL

The [newrelic.md](/opt/homebrew/var/www/adani_kcl/src/GDC-cursor/agents/newrelic.md) file is external to this workspace. Options:

- **A**: Copy the NRQL reference sections (syntax, functions, common queries) into `.cursor/skills/nrql-query/SKILL.md` so the plugin is self-contained.
- **B**: Add a symlink or reference in the skill: "For full NRQL reference, see newrelic.md at [path]." (Less portable.)

**Recommendation**: Option A — bundle the essential NRQL patterns in the skill for portability.