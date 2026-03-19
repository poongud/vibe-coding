---
name: nr-correlation
description: Correlate New Relic slow transactions and traces with code in the repo. Use when fetching slow transactions, reviewing traces, and finding relevant code for performance analysis.
---

# New Relic Correlation Skill

## NRQL Query Preparation

Before calling `nrql_query` or `get_slow_transactions`, use the **nrql-query** skill to construct valid NRQL. The nrql-query skill provides syntax fundamentals, data type attributes, and common query patterns for slow transactions, trace IDs, and spans.

## When to use

- After fetching slow transactions via `get_slow_transactions`
- When reviewing trace details from `get_trace_by_id`
- When mapping transaction/span names to file paths in the repo
- When analyzing performance issues and suggesting fixes

## Interpreting trace and transaction names

- **Transaction names** often follow framework patterns:
  - Magento: `Controller/ModuleName/ControllerName/ActionName` or `WebTransaction/Controller/ModuleName/ControllerName/ActionName`
  - Generic PHP: `WebTransaction/Controller/...` or `OtherTransaction/...`
  - REST APIs: `Controller/Resource/Method`

- **Span names** may indicate:
  - `Datastore/statement/...` — database queries
  - `External/...` — HTTP or external service calls
  - `Function/...` — application code

## Mapping to file paths

### Magento

- `Controller/Checkout/Index/Index` → `app/code/.../Checkout/Controller/Index/Index.php`
- `Model/...` → `app/code/.../Model/...`
- Search for module name in `app/code/` or `vendor/` for third-party modules

### Generic PHP / Laravel

- Controller/action patterns map to `app/Http/Controllers/...`
- Route names may hint at controller and method

### Search strategy

1. Extract module/controller/action from transaction name
2. Use `grep` or file search for matching class names
3. Use available MCP tools (e.g., `repository_get_file_content`, `get_pr_analysis_data`) or workspace read for local files

## Performance anti-patterns to flag

- **N+1 queries**: Multiple similar DB calls in a loop
- **Slow datastore**: Spans with high `duration` in `Datastore/` category
- **Blocking external calls**: Sequential HTTP/external calls that could be parallelized
- **Missing indexes**: Queries filtering/sorting on non-indexed columns
- **Heavy serialization**: Large payloads or expensive JSON/XML encoding
- **Synchronous processing**: Work that could be deferred to queues

## Output format

When generating the report, use the structure from the plan:

1. Slow Transaction Summary (table)
2. Trace Analysis (trace ID, duration, slowest spans)
3. Relevant Code in Repo (file paths)
4. Findings (issue descriptions with file:line)
5. Recommendations (code suggestions)
