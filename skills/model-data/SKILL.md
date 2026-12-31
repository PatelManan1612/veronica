---
name: model-data
description: "Designs and maintains persistent data models across relational, document, key-value, graph, time-series, and other database systems. Use when creating or changing schemas, modeling domain entities, designing queries and indexes, implementing migrations, resolving data-integrity issues, or improving database performance and reliability."
---

# Model Data

## Objective

Design safe, consistent, performant, and evolvable data models that preserve business invariants and support real application access patterns.

This skill guides database work from domain analysis and schema design through migrations, implementation, verification, and operational handoff.

It must use the applicable engineering rulebooks as authoritative standards.

## Scope

Use this skill for:

- New database schemas and collections.
- Domain entities and relationship modeling.
- Relational and non-relational data design.
- Primary keys, foreign keys, and constraints.
- Query and repository design.
- Index selection and optimization.
- Pagination and large data retrieval.
- Transactions and concurrency control.
- Idempotency and duplicate prevention.
- Schema migrations and data backfills.
- Data retention and archival.
- Database security and tenant isolation.
- Replication, caching, and distributed data.
- Database performance investigations.
- Backup, restore, and recovery planning.

## Workflow

### 1. Understand the Domain and Requirements

Before designing a schema, identify:

- Business entities and their relationships.
- Ownership and source of truth.
- Important business invariants.
- Entity lifecycle and state transitions.
- Required read and write operations.
- Expected data volume and growth.
- Consistency and durability requirements.
- Retention and deletion requirements.
- Privacy and security constraints.
- Transaction and concurrency requirements.

Clarify ambiguous domain concepts before translating them into database structures.

Do not invent relationships, business rules, or data ownership.

### 2. Inspect the Existing Data System

For an existing system, inspect:

- Database engine and version.
- Schema or collection definitions.
- Primary keys and relationship constraints.
- Existing indexes.
- Migration history and naming conventions.
- ORM or query-builder configuration.
- Models, repositories, and data-access layers.
- Important application read and write paths.
- Existing records and data-quality issues.
- Slow queries and execution plans where available.
- Transaction boundaries and concurrency behavior.
- Backup, retention, and operational conventions.

Search for every relevant use of affected fields and tables before changing them.

For a new system, identify the persistence requirements and select the simplest suitable data model.

Do not assume a database engine, ORM, or schema structure without inspecting the project.

### 3. Choose the Data Model

Define:

- Entities or collections.
- Identifiers and key strategy.
- Relationships and ownership.
- Field types and precision.
- Nullability and defaults.
- Constraints and validation.
- Enums and state transitions.
- Derived and duplicated values.
- Lifecycle and deletion semantics.

Choose normalization or denormalization according to domain correctness and measured access patterns.

For non-relational systems, explicitly consider document boundaries, embedding, referencing, key design, partitioning, and consistency behavior.

### 4. Design Queries and Access Patterns

Identify the actual queries required by application workflows.

For each important query, define:

- Filters.
- Joins or relationship traversal.
- Sorting.
- Pagination.
- Selected fields.
- Expected result size.
- Consistency requirements.
- Performance expectations.

Avoid unbounded reads, unsafe dynamic query construction, N+1 access, and unnecessary round trips.

Use parameterized queries or safe ORM bindings.

### 5. Design Constraints and Indexes

Enforce critical business invariants using suitable database mechanisms.

Review:

- Primary keys.
- Unique constraints.
- Foreign keys.
- Check constraints.
- Required fields.
- Relationship deletion behavior.
- Tenant ownership.
- Composite and partial indexes.
- Query-specific sorting and filtering indexes.

Use actual query patterns and representative execution plans to justify indexes.

Avoid adding indexes without understanding their read benefits and write/storage costs.

### 6. Plan Transactions and Concurrency

Identify operations that must be atomic.

Define:

- Transaction boundaries.
- Isolation requirements.
- Locking strategy.
- Optimistic or pessimistic concurrency controls.
- Retry behavior.
- Idempotency requirements.
- Duplicate-operation handling.
- Deadlock and conflict recovery.

Do not place unnecessary network calls inside database transactions.

For distributed workflows, identify where local transactions end and cross-service consistency mechanisms begin.

### 7. Plan Safe Schema Evolution

For existing systems:

1. Inspect current schema and dependencies.
2. Define the target schema.
3. Identify compatibility requirements.
4. Design versioned migrations.
5. Use expand-and-contract where necessary.
6. Plan data backfills.
7. Validate transformed records.
8. Enforce stricter constraints only after validation.
9. Plan rollout, rollback, and forward recovery.
10. Remove obsolete structures only when old consumers are no longer dependent on them.

Make backfills safe to retry and process large datasets in controlled batches.

Do not perform destructive changes without explicit approval and a recovery strategy.

### 8. Implement According to Project Conventions

Follow the existing project's:

- Database framework.
- ORM or query-builder conventions.
- Model and repository organization.
- Migration tooling.
- Naming conventions.
- Transaction patterns.
- Connection-pooling configuration.
- Error-handling strategy.
- Testing conventions.

Keep persistence concerns separate from unrelated business and presentation logic where the architecture supports that separation.

Avoid introducing a second ORM, migration tool, or database abstraction without a clear reason.

### 9. Verify the Changes

Perform relevant checks:

- Migration execution.
- Schema and constraint validation.
- Existing-data compatibility.
- Backfill correctness.
- Query correctness.
- Query execution plans.
- Pagination stability.
- Transaction commit and rollback.
- Concurrent writes.
- Idempotency and duplicate prevention.
- Security and tenant isolation.
- Application compatibility during rollout.
- Performance on representative data.

Use disposable or isolated environments for destructive testing.

### 10. Report and Prepare Rollout

Provide:

- Domain and schema changes.
- Affected tables, collections, or entities.
- Migration and backfill details.
- Query and index changes.
- Transaction and concurrency implications.
- Compatibility and deployment sequence.
- Verification commands and results.
- Rollback or forward-fix strategy.
- Backup and restore considerations.
- Known risks and operational requirements.

Do not claim that a migration, query optimization, backup, or restore was verified unless it was actually executed.

## Required Rules

Load these rulebook files before applying this workflow using the available rulebook retrieval mechanism:

- `MASTER.md`
- `rules/DATABASE.md`
- `rules/SYSTEM-DESIGN.md`
- `rules/SECURITY.md`

Load additional rulebooks when the task crosses into other engineering areas.

Examples:

- `rules/BACKEND.md` for application persistence and service-layer implementation.
- `rules/API-DESIGN.md` or `rules/API-CONTRACTS.md`, if available, for API-facing data contracts.
- `rules/TESTING.md` for database and migration verification.
- `rules/AI-AGENT-WORKFLOW.md` for general agent execution requirements.

The rules above are authoritative. This skill describes the workflow for applying them.

## Project Adaptation

### New database or application

- Identify core domain entities and ownership.
- Choose persistence technology based on requirements.
- Define constraints and access patterns early.
- Avoid unnecessary abstractions and premature optimization.

### Existing database

- Inspect actual schema, data, and dependencies.
- Preserve established conventions unless there is a justified improvement.
- Assess compatibility before changing shared structures.
- Avoid destructive or broad changes unrelated to the task.

### Production migration

- Evaluate data volume and operational impact.
- Use compatible rollout strategies.
- Make backfills resumable.
- Define validation and recovery procedures.
- Obtain required approval before destructive changes.

### Distributed systems

- Define data ownership and consistency boundaries.
- Consider replication lag and eventual consistency.
- Design idempotent operations.
- Use appropriate outbox, inbox, saga, or reconciliation patterns.
- Do not assume cross-database atomicity.

## Deliverables

Depending on the task, produce one or more of:

- Entity and relationship model.
- Schema or collection definitions.
- Constraint specification.
- Query and access-pattern design.
- Index recommendations.
- Migration scripts.
- Backfill and validation scripts.
- Transaction and concurrency design.
- Data lifecycle and retention plan.
- Database performance findings.
- Rollout and recovery plan.
- Verification report.

Do not create unnecessary documents for a small, localized database change.

## Quality Gate

Before considering the task complete, verify:

- [ ] Domain entities and ownership are understood.
- [ ] Existing schema and dependencies were inspected.
- [ ] Types, nullability, and defaults are appropriate.
- [ ] Constraints enforce important invariants.
- [ ] Queries are safe, bounded, and deterministic.
- [ ] Indexes are justified by access patterns.
- [ ] Transactions and concurrency behavior are defined.
- [ ] Migrations and backfills are safe and repeatable.
- [ ] Deployment compatibility is considered.
- [ ] Security and privacy requirements are addressed.
- [ ] Relevant verification was executed.
- [ ] Rollout, recovery, and remaining risks are documented.

## References

Read [references/example.md](references/example.md) when practical worked scenarios, migration strategies, query examples, or reusable database design templates would help apply this workflow.

The examples provide guidance, not mandatory templates. Adapt them to the actual database engine, ORM, architecture, workload, and business requirements.
