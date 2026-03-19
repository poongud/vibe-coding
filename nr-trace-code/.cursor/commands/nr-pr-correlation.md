---
name: nr-pr-correlation
description: Check New Relic transactions, generate performance report, and optionally review code in repo or local files based on user prompt
---

# New Relic Performance Correlation

Execute this workflow to check New Relic slow transactions and generate a performance report. Code review is optional and depends on the user prompt.

## Mandatory Steps

1. **Fetch slow transactions**: Call `get_slow_transactions` MCP tool (optionally with `environment`: `prod` or `stage`) to receive top 5 slow transactions from New Relic.

2. **Review traces**: For each transaction, use `nrql_query` to get trace IDs (use the nrql-query skill to construct valid NRQL, e.g., `SELECT trace.id FROM Transaction WHERE name = '...' LIMIT 5`), then call `get_trace_by_id` for each trace ID to fetch span details, slowest segments, and entity info.

3. **Report**: Generate `reports/nr-pr-correlation-{timestamp}.md` with:
   - Slow transaction summary table
   - Trace analysis (trace ID, duration, slowest spans)
   - Findings and recommendations from trace data

## Optional Steps (User Prompt Dependent)

If the user asks to "check code", "review code", or similar:

4. **Discover MCP tools**: At runtime, check which MCP tools are available. Do not hardcode any specific MCP (e.g., PR Review MCP) in the prompt. Use `call_mcp_tool` or equivalent to invoke whichever tools exist.

5. **Code source**: Determine from the user prompt whether they mean:
   - **Repo/PR**: Use available MCP tools (e.g., `get_pr_analysis_data`, `repository_get_file_content`, `git_log_or_diff`) for remote repo content
   - **Local**: Use workspace file read for local files in the project

6. **Find relevant code**: Map transaction and span names to file paths. For Magento: `Controller/Module/ControllerName/ActionName` maps to `app/code/.../Module/Controller/ControllerName/ActionName.php`.

7. **Update report**: Append to the same report file (`reports/nr-pr-correlation-{timestamp}.md`):
   - Section "Code Review (from repo/local)"
   - File paths and line references
   - Additional findings and recommendations from code analysis

## Prerequisites

- New Relic MCP configured with API key, account ID, app name, and optional instance IDs (prod/stage)
- For optional code review: MCP tools (e.g., GitLens, PR Review, etc.) if installed and available at runtime
