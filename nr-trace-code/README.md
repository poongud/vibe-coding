# Intelligent Trace Code Analyzer

**Intelligent Trace Code Analyzer** — AI-powered New Relic performance correlation. Fetches top 5 slow transactions from New Relic MCP, reviews traces, and generates an MD report. Optionally reviews code in the repo or local files based on your prompt.

## Use Case

1. User runs `nr-pr-correlation` or prompts "check performance"
2. Agent fetches top 5 slow transactions from New Relic MCP
3. Agent reviews traces (spans, slowest segments)
4. Agent generates `reports/nr-pr-correlation-{timestamp}.md` with findings and recommendations
5. **Optional**: If requested, agent reviews code in repo or local files and updates the same report

## Prerequisites

- **New Relic account** with APM and distributed tracing
- **Optional** (for code review): MCP tools such as GitLens, PR Review MCP, etc. — agent discovers and uses available tools at runtime

## Configuration

### MCP Configuration (`.mcp.json`)

Create or edit `.mcp.json` in your project root (or Cursor MCP config) with the New Relic MCP server:

```json
{
  "mcpServers": {
    "newrelic": {
      "command": "node",
      "args": ["mcp-server/dist/index.js"],
      "env": {
        "NEW_RELIC_API_KEY": "YOUR_API_KEY",
        "NEW_RELIC_ACCOUNT_ID": "YOUR_ACCOUNT_ID",
        "NEW_RELIC_APP_NAME": "YOUR_APP_NAME",
        "NEW_RELIC_INSTANCE_PROD": "entity-guid-for-prod",
        "NEW_RELIC_INSTANCE_STAGE": "entity-guid-for-staging",
        "NEW_RELIC_REGION": "us"
      }
    }
  }
}
```

| Variable | Required | Description |
|----------|----------|-------------|
| `NEW_RELIC_API_KEY` | Yes | User API key (token) for NerdGraph |
| `NEW_RELIC_ACCOUNT_ID` | Yes | New Relic account ID |
| `NEW_RELIC_APP_NAME` | Yes | APM application name to filter transactions |
| `NEW_RELIC_INSTANCE_PROD` | No | Entity GUID for production instance |
| `NEW_RELIC_INSTANCE_STAGE` | No | Entity GUID for staging instance |
| `NEW_RELIC_REGION` | No | `eu` for EU endpoint, else `us` |

**Note**: Use an absolute path for `args` if `.mcp.json` is in a different location (e.g., `"/path/to/newrelic-agents/mcp-server/dist/index.js"`).

### Build: Intelligent Trace Code Analyzer (MCP Server + Correlation)

```bash
cd mcp-server
npm install
npm run build
```

The build produces the MCP server; correlation (commands, skills, agents) is included in the workspace.

## Installation

1. Clone or copy this plugin into your workspace
2. Build the MCP server (see above)
3. Add the `.mcp.json` configuration (see Configuration section)
4. Enable the New Relic MCP server in Cursor settings
5. For optional code review: install MCP tools (GitLens, PR Review, etc.) as needed

## Usage

Run the `nr-pr-correlation` command with a message, or invoke the `performance-reviewer` agent.

### Sample: Command + Message

**Report only (no code review):**

```
nr-pr-correlation "check performance"                              # fetch slow transactions, generate report
nr-pr-correlation "analyze slow transactions"                      # same as above
nr-pr-correlation "check prod"                                    # scope to production instance
nr-pr-correlation "check stage"                                   # scope to staging instance
nr-pr-correlation "get top 5 slow transactions and generate report"
nr-pr-correlation "what are the slowest endpoints in production?"   # natural language query
```

**Report + code review (repo/PR):**

```
nr-pr-correlation "check performance and review the code in the repo"
nr-pr-correlation "analyze slow transactions and check the relevant code"
nr-pr-correlation "check prod and review the PR changes"
nr-pr-correlation "get slow transactions, then review the code in the branch"
```

**Report + code review (local files):**

```
nr-pr-correlation "check performance and review the code in my local workspace"
nr-pr-correlation "analyze slow transactions and check the relevant files locally"
nr-pr-correlation "check prod and review the code in app/code"    # e.g. Magento app/code
```

**Environment-specific:**

```
nr-pr-correlation "check prod"    # scope to production instance
nr-pr-correlation "check stage"   # scope to staging instance
```

## Structure

```
newrelic-agents/
├── .mcp.json             # MCP configuration (see Configuration)
├── mcp-server/           # New Relic MCP server
├── .cursor/commands/     # nr-pr-correlation command
├── .cursor/skills/       # nr-correlation, nrql-query skills
├── .cursor/agents/       # performance-reviewer agent
└── README.md
```

## License

MIT
