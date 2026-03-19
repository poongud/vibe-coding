---
name: NewRelic GitHub Correlation Plugin
overview: Build a Cursor plugin that fetches top 5 slow transactions from New Relic MCP, reviews traces, finds relevant code in the repo, and generates an MD report with fix recommendations.
todos: []
isProject: false
---

# NewRelic-GitHub Correlation Cursor Plugin

## Use Case Flow

**Input**: User sends a single prompt (e.g., "check performance" or "analyze slow transactions and suggest fixes").

**Flow**: Agent fetches top 5 slow transactions from MCP → reviews traces → finds relevant code in repo.

```mermaid
flowchart LR
    subgraph input [Input]
        Prompt[User Prompt]
    end

    subgraph agent [Agent Workflow]
        F1[1. Fetch top 5 slow transactions from MCP]
        F2[2. Review traces - get trace details spans]
        F3[3. Find relevant code in repo]
        F4[4. Suggest fix]
        F5[5. Generate MD report]
    end

    Prompt --> F1
    F1 --> F2 --> F3 --> F4 --> F5
```



**Example**: User prompts "check performance" → agent fetches top 5 slow transactions from MCP → reviews traces (spans, slowest segments) → maps to file paths → finds relevant code in repo → outputs MD report with recommendations.

---

## Architecture

### 1. Custom MCP Server (New Relic)

Create a Node.js MCP server that exposes tools for New Relic data. Since the workspace is empty, scaffold with `npx @modelcontextprotocol/create-server` or similar.

**Tools to implement:**


| Tool                    | Purpose                                                                                        | API                                                                                                                                            |
| ----------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `get_slow_transactions` | **Primary**: Top 5 slow transactions (fixed limit), scoped by app name + instance (prod/stage) | NRQL: `FROM Transaction WHERE appName = '${APP_NAME}' [AND entity.guid = '${INSTANCE_ID}'] SELECT ... ORDER BY average(duration) DESC LIMIT 5` |
| `get_trace_by_id`       | **Required for step 2**: Fetch trace details (spans, duration)                                 | NerdGraph trace query                                                                                                                          |
| `nrql_query`            | Optional: Run custom NRQL (e.g., get trace IDs for transactions)                               | NerdGraph `actor.account.nrql`                                                                                                                 |


Agent workflow: prompt → `get_slow_transactions` → `get_trace_by_id` (review traces) → find relevant code in repo. **Repo/PR context**: Use installed GitHub MCP (e.g., GitLens, GitHub MCP) for repo info, PR data, and file content.

**MCP configuration** (`.mcp.json` env vars):


| Config                     | Required | Description                                       |
| -------------------------- | -------- | ------------------------------------------------- |
| `NEW_RELIC_API_KEY`        | Yes      | User API key (token) for NerdGraph authentication |
| `NEW_RELIC_ACCOUNT_ID`     | Yes      | New Relic account ID                              |
| `NEW_RELIC_APP_NAME`       | Yes      | APM application name to filter transactions       |
| `NEW_RELIC_INSTANCE_PROD`  | No       | Entity GUID or instance ID for production         |
| `NEW_RELIC_INSTANCE_STAGE` | No       | Entity GUID or instance ID for staging            |
| `NEW_RELIC_REGION`         | No       | `eu` for EU endpoint, else US                     |


Tools accept optional `environment` param (`prod`  `stage`) to scope queries. NRQL filters: `WHERE appName = '${APP_NAME}'` and optionally `AND entity.guid = '${INSTANCE_ID}'` when environment is specified.

**Endpoints**: US `https://api.newrelic.com/graphql`, EU `https://api.eu.newrelic.com/graphql`

### 2. Trace Review and Code Lookup

- **Step 1**: Top 5 slow transactions from `get_slow_transactions` (scoped by app name and optional prod/stage instance).
- **Step 2**: Review traces — for each transaction, use `get_trace_by_id` or NRQL to fetch trace IDs, then get trace details (spans, slowest segments, entity info).
- **Step 3**: Find relevant code in repo — map transaction/span names to file paths. Use **GitHub MCP** for repo info, PR data, file content.

### 3. Cursor Plugin Structure

```
newrelic-agents/
├── .cursor-plugin/
│   └── plugin.json
├── mcp-server/                    # Custom New Relic MCP server
│   ├── package.json
│   ├── src/
│   │   └── index.ts
│   └── tsconfig.json
├── .mcp.json                     # References mcp-server
├── commands/
│   └── nr-pr-correlation.md      # Main workflow command
├── skills/
│   └── nr-correlation/
│       └── SKILL.md              # Correlation analysis instructions
├── agents/
│   └── performance-reviewer.md    # Agent for this use case
├── assets/
│   └── logo.svg
└── README.md
```

### 4. Command: `nr-pr-correlation`

**Input**: Just a prompt (no parameters). User types e.g. "check performance" or "analyze slow transactions".

Command instructs the agent to:

1. **Fetch slow transactions**: Call `get_slow_transactions` MCP tool → receives top 5 slow transactions.
2. **Review traces**: For each transaction, fetch trace details via `get_trace_by_id` (or NRQL to get trace IDs first). Analyze spans, slowest segments, entities.
3. **Find relevant code in repo**: Map transaction/span names to file paths. Use **GitHub MCP** for repo context, file content, PR data.
4. **Review and suggest fix**: Read the relevant code, analyze for performance issues.
5. **Report**: Generate `reports/nr-pr-correlation-{timestamp}.md` with findings and recommendations.

### 5. Skill: `nr-correlation`

Skill content:

- When to use: after fetching slow transactions, reviewing traces, and finding code in repo
- How to interpret trace spans and transaction names
- Mapping rules for common frameworks (Magento controller/action → path, generic PHP, etc.)
- How to search repo for relevant code files
- Performance anti-patterns to flag (N+1, slow DB, external calls, etc.)

### 6. Agent: `performance-reviewer`

Agent prompt that combines:

- Use New Relic MCP tools: `get_slow_transactions`, then `get_trace_by_id` to review traces
- Use GitHub MCP (installed separately) for repo context, file content, PR data
- Map trace/transaction data to file paths; find and read relevant code
- Output structured MD report with findings and recommendations

---

## Key Files to Create


| File                                                             | Purpose                                                                    |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------- |
| [mcp-server/package.json](mcp-server/package.json)               | Dependencies: `@modelcontextprotocol/sdk`, `zod`, `node-fetch` or `undici` |
| [mcp-server/src/index.ts](mcp-server/src/index.ts)               | MCP server with `get_slow_transactions`, `get_trace_by_id`, `nrql_query`   |
| [.mcp.json](.mcp.json)                                           | MCP config: `command`, `args`, `env` for New Relic API key                 |
| [.cursor-plugin/plugin.json](.cursor-plugin/plugin.json)         | Plugin manifest with `mcpServers`, `commands`, `skills`, `agents`          |
| [commands/nr-pr-correlation.md](commands/nr-pr-correlation.md)   | Workflow command with frontmatter                                          |
| [skills/nr-correlation/SKILL.md](skills/nr-correlation/SKILL.md) | Correlation rules and performance patterns                                 |
| [agents/performance-reviewer.md](agents/performance-reviewer.md) | Agent definition                                                           |


---

## Dependencies

- **New Relic**: NerdGraph API (GraphQL), requires User API Key
- **Workspace**: Must be the application repo (to find relevant code from trace/transaction names)
- **Repo connection**: MCP receives `WORKSPACE_ROOT` so `get_repo_connection` can run git commands in the correct directory

---

## Report Output Format (MD)

```markdown
# New Relic - Performance Analysis Report
**Generated**: {timestamp}

## 1. Slow Transaction Summary
| Transaction | Avg Duration | Count |
|-------------|--------------|-------|

## 2. Trace Analysis
- Trace ID, duration, entities
- Slowest spans and segments

## 3. Relevant Code in Repo
- File paths that match transaction/span
- Code locations identified from trace review

## 4. Findings
- Issue 1: [description], file:line
- Issue 2: ...

## 5. Recommendations
- Fix 1: [code suggestion]
- Fix 2: ...
```

---

## Open Questions

1. **Trace ID lookup**: NRQL can return trace IDs for a transaction — add `get_trace_ids_for_transaction` tool, or use `nrql_query` with `SELECT trace.id FROM Transaction WHERE name = '...'`?
2. **Magento-specific**: Add Magento-specific mapping (e.g., `Controller/Checkout/Index/Index` → `app/code/.../Controller/Index/Index.php`) as default, or keep generic?
3. **WORKSPACE_ROOT**: Cursor plugin MCP — does Cursor pass workspace path automatically, or use `process.cwd()` when MCP is invoked from plugin directory?

