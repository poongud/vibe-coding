---
name: nrql-query
description: Prepare valid NRQL queries for New Relic. Use before calling nrql_query or get_slow_transactions. Reference for NRQL syntax, data types, and common query patterns.
---

# NRQL Query Preparation Skill

Use this skill when constructing NRQL queries for the New Relic MCP tools (`nrql_query`, `get_slow_transactions`). Always build valid NRQL before calling these tools.

## When to Use

- Before calling `nrql_query` with custom queries
- When `get_slow_transactions` does not fit the use case (e.g., errors, logs, custom time ranges)
- When translating user intent (e.g., "slowest transactions", "trace IDs") into NRQL

## Syntax Fundamentals

**Core structure**: Every NRQL query must have `SELECT` and `FROM`. NRQL allows starting with either.

**Required clauses**:
- `SELECT` — attributes or aggregators (`average()`, `count(*)`, etc.). Use `AS` for labels.
- `FROM` — data type: `Transaction`, `Span`, `Log`, `TransactionError`, `Metric`, etc.

**Optional clauses** (order matters):
- `WHERE` — filters. Operators: `=`, `!=`, `AND`, `OR`, `IN`, `LIKE`, `IS NULL`
- `FACET` — groups by attribute (up to 5). Use `FACET name` for transaction names.
- `ORDER BY` — `ORDER BY attribute ASC/DESC`. For FACET queries, use `ORDER BY average(duration) DESC`.
- `LIMIT` — max rows. Default 10 (FACET), 100 (SELECT *); max 5,000.
- `SINCE` / `UNTIL` — time range. `SINCE 1 hour ago`, `SINCE 7 days ago`, `SINCE 60 MINUTES AGO`.

**Tip**: Aggregator functions cannot be mixed with `*` in the same SELECT.

## Primary Data Types and Attributes

| Data Type | Key Attributes |
|-----------|----------------|
| **Transaction** | `name`, `duration`, `appName`, `error`, `trace.id`, `appId`, `responseSize`, `port` |
| **Span** | `name`, `duration`, `trace.id`, `parent.id` |
| **TransactionError** | `error.class`, `error.message`, `message` |
| **Log** | `message`, `level`, `level_name`, `hostname`, `timestamp` |

**Transaction** attributes for performance queries: `name` (transaction name), `duration` (seconds), `trace.id` (for trace lookup).

## Common Query Patterns

### Slowest Transactions

```nrql
FROM Transaction WHERE appName = 'YourApp' 
SELECT average(duration) as avgDuration, name, count(*) as count 
FACET name ORDER BY average(duration) DESC LIMIT 5 
SINCE 60 MINUTES AGO
```

### Trace IDs for a Transaction

```nrql
FROM Transaction WHERE name = 'Controller/Module/Controller/Action' 
SELECT trace.id 
LIMIT 5 
SINCE 1 hour ago
```

### Spans for a Trace

```nrql
FROM Span WHERE trace.id = 'trace-guid-here' 
SELECT * 
LIMIT 100
```

### Errors

```nrql
FROM Transaction SELECT count(*) WHERE error = true FACET name SINCE 1 day ago
FROM TransactionError SELECT count(*), message FACET error.class SINCE 1 day ago
```

### Latency / Percentiles

```nrql
FROM Transaction SELECT percentile(duration, 95) FACET name SINCE 1 hour ago
FROM Transaction SELECT average(duration) FACET name ORDER BY average(duration) DESC LIMIT 20
```

## Natural Language → NRQL Mapping

| User Intent | NRQL Pattern |
|-------------|--------------|
| Slowest transactions | `SELECT average(duration), name, count(*) FROM Transaction ... ORDER BY average(duration) DESC LIMIT N` |
| Trace IDs for transaction X | `SELECT trace.id FROM Transaction WHERE name = 'X' LIMIT 5` |
| Spans for trace | `FROM Span WHERE trace.id = '...' SELECT * LIMIT 100` |
| Error count | `SELECT count(*) FROM Transaction WHERE error = true` |
| Most active endpoints | `SELECT count(*) as call_count, name FROM Transaction ... ORDER BY call_count DESC LIMIT 10` |

## Time Ranges

- `SINCE 1 hour ago` | `SINCE 24 hours ago` | `SINCE 7 days ago`
- `SINCE 60 MINUTES AGO` (numeric)
- `UNTIL 1 hour ago` (with SINCE for range)

## Key Aggregator Functions

| Function | Use |
|----------|-----|
| `average(attr)` | Mean duration |
| `count(*)` | Row count |
| `percentile(attr, 50)` | Median; use 95 for p95 |
| `max(attr)`, `min(attr)` | Extremes |
| `filter(count(*), WHERE cond)` | Conditional count |

## Escaping and Reserved Names

- Use backticks for reserved words: `` `name` ``
- Escape single quotes in strings: `'O\'Reilly'` or use different quoting

## References

- NRQL syntax: https://docs.newrelic.com/docs/nrql/nrql-syntax-clauses-functions/
- Transaction attributes: https://docs.newrelic.com/docs/query-your-data/nrql-new-relic-query-language/get-started/nrql-syntax-clauses-functions/
