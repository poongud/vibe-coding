#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, } from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
const API_KEY = process.env.NEW_RELIC_API_KEY;
const ACCOUNT_ID = process.env.NEW_RELIC_ACCOUNT_ID;
const APP_NAME = process.env.NEW_RELIC_APP_NAME;
const INSTANCE_PROD = process.env.NEW_RELIC_INSTANCE_PROD;
const INSTANCE_STAGE = process.env.NEW_RELIC_INSTANCE_STAGE;
const REGION = process.env.NEW_RELIC_REGION;
const BASE_URL = REGION === "eu"
    ? "https://api.eu.newrelic.com/graphql"
    : "https://api.newrelic.com/graphql";
async function nerdGraphQuery(query, variables) {
    if (!API_KEY || !ACCOUNT_ID) {
        throw new Error("Missing NEW_RELIC_API_KEY or NEW_RELIC_ACCOUNT_ID. Configure these in .mcp.json env.");
    }
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "API-Key": API_KEY,
        },
        body: JSON.stringify({ query, variables }),
    });
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`NerdGraph request failed: ${res.status} ${text}`);
    }
    const json = (await res.json());
    if (json.errors?.length) {
        throw new Error(`NerdGraph errors: ${json.errors.map((e) => e.message).join(", ")}`);
    }
    if (!json.data) {
        throw new Error("No data in NerdGraph response");
    }
    return json.data;
}
async function runNrql(nrql) {
    const query = `
    query NrqlQuery($accountId: Int!, $nrql: Nrql!) {
      actor {
        account(id: $accountId) {
          nrql(query: $nrql) {
            results
          }
        }
      }
    }
  `;
    const data = await nerdGraphQuery(query, {
        accountId: parseInt(ACCOUNT_ID, 10),
        nrql: { query: nrql },
    });
    return data.actor.account.nrql.results;
}
const server = new Server({
    name: "newrelic-mcp-server",
    version: "1.0.0",
}, {
    capabilities: {
        tools: {},
    },
});
server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [
        {
            name: "get_slow_transactions",
            description: "Fetch top 5 slow transactions from New Relic APM, scoped by app name and optional environment (prod/stage). Uses configured NEW_RELIC_APP_NAME and instance IDs.",
            inputSchema: {
                type: "object",
                properties: {
                    environment: {
                        type: "string",
                        enum: ["prod", "stage"],
                        description: "Optional: scope to production or staging instance",
                    },
                    sinceMinutes: {
                        type: "number",
                        description: "Time window in minutes (default: 60)",
                        default: 60,
                    },
                },
            },
        },
        {
            name: "get_trace_by_id",
            description: "Fetch distributed trace details by trace ID. Returns spans, duration, entities, and span connections.",
            inputSchema: {
                type: "object",
                properties: {
                    traceId: {
                        type: "string",
                        description: "The trace ID (GUID) to fetch",
                    },
                },
                required: ["traceId"],
            },
        },
        {
            name: "nrql_query",
            description: "Run a custom NRQL query against New Relic. Use for trace IDs, custom transaction queries, etc.",
            inputSchema: {
                type: "object",
                properties: {
                    query: {
                        type: "string",
                        description: "The NRQL query string (e.g., SELECT trace.id FROM Transaction WHERE name = '...' LIMIT 5)",
                    },
                },
                required: ["query"],
            },
        },
    ],
}));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    try {
        if (name === "get_slow_transactions") {
            const schema = z.object({
                environment: z.enum(["prod", "stage"]).optional(),
                sinceMinutes: z.number().optional().default(60),
            });
            const { environment, sinceMinutes } = schema.parse(args ?? {});
            if (!APP_NAME) {
                return {
                    content: [
                        {
                            type: "text",
                            text: JSON.stringify({
                                error: "NEW_RELIC_APP_NAME is not configured. Set it in .mcp.json env.",
                            }),
                        },
                    ],
                };
            }
            let whereClause = `appName = '${APP_NAME.replace(/'/g, "\\'")}'`;
            if (environment === "prod" && INSTANCE_PROD) {
                whereClause += ` AND entity.guid = '${INSTANCE_PROD}'`;
            }
            else if (environment === "stage" && INSTANCE_STAGE) {
                whereClause += ` AND entity.guid = '${INSTANCE_STAGE}'`;
            }
            const nrql = `FROM Transaction WHERE ${whereClause} SELECT average(duration) as avgDuration, \`name\`, count(*) as count FACET \`name\` ORDER BY average(duration) DESC LIMIT 5 SINCE ${sinceMinutes} MINUTES AGO`;
            const results = await runNrql(nrql);
            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify({ transactions: results, query: nrql }, null, 2),
                    },
                ],
            };
        }
        if (name === "get_trace_by_id") {
            const schema = z.object({ traceId: z.string() });
            const { traceId } = schema.parse(args ?? {});
            const nrqlSpans = `FROM Span WHERE trace.id = '${traceId}' SELECT * LIMIT 100`;
            const nrqlTx = `FROM Transaction WHERE trace.id = '${traceId}' SELECT * LIMIT 10`;
            const [spans, transactions] = await Promise.all([
                runNrql(nrqlSpans),
                runNrql(nrqlTx),
            ]);
            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify({
                            traceId,
                            spans: spans,
                            transactions: transactions,
                            spanCount: spans.length,
                            transactionCount: transactions.length,
                        }, null, 2),
                    },
                ],
            };
        }
        if (name === "nrql_query") {
            const schema = z.object({ query: z.string() });
            const { query } = schema.parse(args ?? {});
            const results = await runNrql(query);
            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify({ results }, null, 2),
                    },
                ],
            };
        }
        return {
            content: [{ type: "text", text: `Unknown tool: ${name}` }],
            isError: true,
        };
    }
    catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return {
            content: [{ type: "text", text: `Error: ${message}` }],
            isError: true,
        };
    }
});
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
}
main().catch(console.error);
