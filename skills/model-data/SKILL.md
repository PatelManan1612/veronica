---
name: model-data
description: "Models persistent data and plans schema changes. Use when designing entities, relationships, queries, migrations, or changes to an existing data model."
---

# Model Data

## Workflow

1. Identify entities, ownership, invariants and the queries the application needs.
2. For new storage, choose types and constraints from the domain. For existing storage, inspect current schemas, data volumes and callers.
3. Plan changes in stages when compatibility matters. Define how existing rows will be populated and how the result will be checked.
4. Verify representative reads and writes, including concurrent changes where relevant. Report migration assumptions.

## Example

Read [references/example.md](references/example.md) when a worked scenario would help apply this workflow.
