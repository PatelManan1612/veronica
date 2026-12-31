# DATABASE — Data Modeling and Persistence Rules

**Scope:** Data modeling, schema design, constraints, queries, indexing, transactions, concurrency, migrations, data integrity, security, performance, and data lifecycle across relational, document, key-value, graph, time-series, and other persistence systems.

These rules define standards for designing, implementing, changing, and operating persistent data systems.

---

## 1. Domain Modeling and Data Ownership

- Model persistent data around business entities, relationships, invariants, and actual access patterns.
- Identify the source of truth for every important data element.
- Define ownership boundaries between services, modules, tenants, and external systems.
- Use explicit field types, nullability, defaults, and validation rules.
- Document the meaning of important fields, enums, status values, and state transitions.
- Distinguish missing, null, empty, zero, unknown, and not-applicable values.
- Prefer simple models that satisfy current requirements and foreseeable evolution.
- Avoid premature denormalization and unnecessary abstraction.
- Avoid storing the same authoritative value independently in multiple places.
- When duplication is necessary, define synchronization and consistency responsibilities.
- Use stable identifiers appropriate to the domain.
- Define entity lifecycle, creation, update, archival, and deletion behavior.
- Model relationships explicitly rather than relying on undocumented application assumptions.

**Project-stage adaptation:**

- **New systems:** Start with the simplest model that supports core workflows and integrity requirements.
- **Existing systems:** Inspect schemas, data, queries, migrations, and application dependencies before changing structures.
- **Distributed systems:** Define ownership, consistency expectations, and synchronization boundaries.
- **Legacy systems:** Preserve compatibility and document existing behavior before attempting structural improvements.

## 2. Database Technology Selection

Choose persistence technology according to data shape, access patterns, consistency requirements, operational constraints, and team capabilities.

Consider:

- Relational databases for structured relationships, constraints, and transactional workloads.
- Document databases for suitable aggregate-oriented and flexible document workloads.
- Key-value stores for direct key-based access and caching.
- Wide-column databases for large distributed workloads with known query patterns.
- Graph databases for relationship traversal and graph-oriented queries.
- Time-series databases for time-oriented measurements and events.
- Search engines for indexing and retrieval rather than automatically treating them as the authoritative data store.
- Object storage for large binary assets and files.
- In-memory stores for caching, ephemeral state, and workloads supported by their durability guarantees.

Rules:

- Do not select a database solely because it is familiar or popular.
- Understand consistency, durability, availability, transaction, indexing, and scaling characteristics.
- Evaluate operational maturity, backup and restore support, tooling, hosting, and cost.
- Avoid introducing multiple persistence technologies without a justified requirement.
- Do not assume two database products provide identical semantics.

## 3. Schema and Collection Design

- Define primary identifiers and relationship semantics.
- Use explicit types and suitable precision.
- Select timestamp types and time-zone conventions deliberately.
- Define nullability and defaults according to business meaning.
- Use enums or reference tables where appropriate.
- Document units for numeric values such as currency, duration, and measurements.
- Define precision and rounding behavior for financial and scientific values.
- Avoid storing derived values unless there is a clear performance or historical requirement.
- If derived values are persisted, define their source, refresh strategy, and consistency guarantees.
- Avoid excessively large records or documents that create update and retrieval problems.
- Define field naming conventions consistently.
- Avoid ambiguous names and undocumented overloaded fields.
- Consider schema validation for document-oriented databases.
- Define versioning for externally exchanged or persisted event formats where required.

## 4. Integrity and Constraints

Enforce important invariants as close to the authoritative data boundary as practical.

Use appropriate mechanisms:

- Primary keys.
- Foreign keys.
- Unique constraints.
- Not-null constraints.
- Check constraints.
- Exclusion constraints where supported.
- Referential integrity rules.
- Document validation.
- Conditional writes.
- Application-level domain validation.

Rules:

- Prevent duplicate business records using database-enforced uniqueness where possible.
- Use foreign keys deliberately and understand cascade, restrict, set-null, and deferred behavior.
- Ensure constraints match actual domain rules.
- Do not rely exclusively on frontend or application validation for critical invariants.
- Avoid constraints that contradict legitimate lifecycle states.
- Define how soft deletion affects uniqueness and relationships.
- Ensure tenant ownership and access boundaries cannot be bypassed through persistence operations.
- Treat constraint failures as expected domain outcomes where appropriate.

## 5. Queries and Data Access Patterns

- Design queries around real application access patterns.
- Select only required columns in production paths.
- Avoid unbounded reads.
- Use pagination for potentially large result sets.
- Define deterministic ordering, including a stable tie-breaker.
- Avoid N+1 query patterns.
- Use joins, batching, eager loading, or separate queries according to measured behavior.
- Use parameterized queries or safe ORM bindings.
- Never interpolate untrusted input into executable query expressions.
- Validate dynamic sort fields, column names, and query operators against allowlists.
- Avoid unnecessary round trips.
- Review query plans for important and expensive paths.
- Use transactions when related operations require atomicity.
- Consider consistency and freshness requirements when reading replicas, caches, or materialized views.
- Keep data-access logic understandable and aligned with domain ownership.

## 6. Pagination and Large Data Retrieval

- Define page-size limits.
- Use deterministic ordering.
- Consider offset pagination for small or shallow datasets.
- Consider cursor/keyset pagination for large datasets or frequently changing records.
- Ensure cursor values contain sufficient ordering information.
- Define behavior when records are inserted or deleted during traversal.
- Prevent duplicate or missing records where the pagination contract requires stable traversal.
- Do not expose unbounded database result sets through public APIs.
- Avoid expensive total-count calculations when they are not necessary.
- Document whether counts are exact, approximate, or unavailable.

## 7. Indexing and Query Optimization

- Index primary keys and frequently accessed relationship columns where needed.
- Design indexes from actual filter, join, and sort patterns.
- Consider composite, partial, unique, covering, and expression indexes when supported and justified.
- Respect column order and selectivity in composite indexes.
- Avoid excessive indexes because they increase storage and write costs.
- Remove redundant or unused indexes only after verification.
- Name indexes consistently.
- Review query plans using database-native tools such as EXPLAIN or equivalent.
- Benchmark using representative data volume and distribution.
- Consider write amplification, index maintenance, and cache behavior.
- Use online or concurrent index creation where supported and appropriate.
- Do not add indexes solely because a column appears in a query.

## 8. Transactions and Atomicity

- Use transactions for operations that must succeed or fail as a logical unit.
- Define transaction boundaries around business invariants.
- Keep transactions short.
- Avoid external network calls, long computations, or user interaction inside database transactions.
- Understand transaction isolation and locking behavior.
- Handle deadlocks and serialization failures according to the database's retry semantics.
- Ensure retries do not repeat non-idempotent external side effects.
- Use transactional outbox or equivalent patterns when coordinating database writes with event publication.
- Do not assume a transaction spans multiple independent databases or services unless the architecture explicitly supports it.
- Verify rollback behavior and partial failure handling.

## 9. Concurrency and Idempotency

- Identify race conditions in concurrent writes.
- Prevent lost updates, double spending, duplicate inserts, and invalid state transitions.
- Use appropriate mechanisms such as unique constraints, optimistic locking, row locks, atomic updates, or serializable transactions.
- Use version fields or equivalent concurrency tokens when appropriate.
- Define retry behavior for conflicts and transient failures.
- Make retryable operations idempotent.
- Use durable idempotency keys for operations that may be submitted repeatedly.
- Ensure idempotency records and business effects have a safe persistence relationship.
- Avoid relying exclusively on in-memory locks for distributed workloads.
- Define behavior for duplicate, delayed, and out-of-order events.
- Verify concurrent behavior with realistic tests.

## 10. Migrations and Schema Evolution

- Use version-controlled, ordered migrations.
- Never modify production schema outside an approved and controlled migration process.
- Inspect existing migration conventions before introducing new ones.
- Make changes backward compatible during rolling deployments where required.
- Prefer expand-and-contract migrations for breaking changes.
- Add new fields in a compatible state before enforcing stricter constraints.
- Backfill existing records in controlled batches.
- Make backfills restartable and idempotent.
- Validate data before enforcing constraints.
- Avoid long-running locks on heavily used tables.
- Use online or concurrent migration features where supported.
- Separate schema changes from large data transformations when appropriate.
- Define rollback, forward-fix, and recovery strategies.
- Require explicit approval for destructive changes.
- Verify migration behavior against production-like data volume and distribution.
- Consider compatibility with older application versions and background workers.

## 11. Data Backfills and Transformation

- Define the source, transformation, target, and validation rules.
- Estimate workload and operational impact.
- Process large datasets in controlled batches.
- Use checkpoints or resumable progress tracking.
- Make repeated execution safe.
- Track failed records and provide a recovery strategy.
- Avoid holding large transactions for the entire backfill.
- Validate row counts, checksums, aggregates, or domain invariants as appropriate.
- Monitor database load and replication impact.
- Define how writes occurring during backfill are handled.
- Do not mark a backfill complete until validation succeeds.

## 12. Data Lifecycle and Retention

- Define creation, update, archival, retention, and deletion behavior.
- Distinguish logical deletion from physical deletion.
- Document soft-delete semantics and their effect on queries and uniqueness.
- Define retention periods according to business and legal requirements.
- Avoid retaining sensitive data longer than necessary.
- Consider archival and partitioning for large historical datasets.
- Define cleanup jobs with safe batching and observability.
- Ensure deletion propagates to dependent data and external systems where required.
- Define behavior for orphaned records and expired references.
- Consider backup retention separately from application-level retention.
- Document restore and deletion implications.

## 13. Security and Privacy

- Apply least-privilege database roles.
- Separate application, migration, reporting, and administrative privileges where practical.
- Protect sensitive data using appropriate encryption, access controls, masking, and key management.
- Never store passwords in plaintext.
- Use established password hashing algorithms when storing authentication credentials.
- Do not store secrets in database records unless explicitly required and protected.
- Avoid exposing raw database errors to clients.
- Protect query paths against injection.
- Restrict access to production data.
- Avoid copying real customer data into development or testing environments without approved protection.
- Audit access to sensitive records where required.
- Define tenant isolation at the appropriate enforcement boundary.
- Ensure backups and exports receive protection equivalent to the source data.
- Follow applicable privacy, retention, and compliance requirements.

## 14. Caching and Derived Data

- Define whether cached data is authoritative or derived.
- Specify cache keys, expiration, invalidation, and consistency expectations.
- Prevent cache entries from crossing tenant or authorization boundaries.
- Avoid treating cache availability as guaranteed persistence.
- Consider stale reads and cache stampedes.
- Use appropriate invalidation or refresh strategies.
- Document materialized views, search indexes, and denormalized projections.
- Define how derived data is rebuilt or reconciled.
- Ensure background refresh jobs are safe to retry.
- Avoid storing business-critical state only in an ephemeral cache.

## 15. Distributed Data and Replication

- Understand replication mode, lag, consistency, and failover behavior.
- Define which operations require authoritative reads.
- Consider stale reads when using replicas.
- Define ownership and conflict-resolution rules for multi-writer systems.
- Avoid assuming cross-service atomicity.
- Use outbox, inbox, saga, or reconciliation patterns when suitable.
- Define recovery behavior after partial failure.
- Monitor replication lag and synchronization failures.
- Ensure backup and restore procedures account for replication architecture.
- Document consistency guarantees visible to application users.

## 16. Performance and Operations

- Monitor slow queries, locks, deadlocks, storage growth, connection usage, and replication lag.
- Configure connection pooling appropriately.
- Avoid connection storms and unbounded connection creation.
- Configure statement, lock, idle-transaction, and connection timeouts where supported.
- Monitor CPU, memory, disk, cache efficiency, and I/O pressure.
- Review table and index bloat where relevant.
- Plan partitioning and archival based on actual workload.
- Establish capacity and growth expectations.
- Use safe operational procedures for maintenance and failover.
- Ensure production database changes are observable and auditable.
- Avoid performance changes without representative measurement.

## 17. Backup, Restore, and Disaster Recovery

- Establish backup frequency and retention according to recovery requirements.
- Define recovery point objective (RPO) and recovery time objective (RTO).
- Protect backups using encryption and access controls.
- Verify backup completeness.
- Test restores regularly in an isolated environment.
- Validate restored data and application compatibility.
- Document point-in-time recovery where supported.
- Include relevant schemas, metadata, configuration, and encryption-key recovery requirements.
- Do not assume a successful backup job guarantees a successful restore.
- Record recovery procedures and ownership.

## 18. Database-Specific Adaptation

Apply these principles according to the actual database engine and data model.

**Relational databases:**

- Use relational constraints and transactions deliberately.
- Understand isolation, locking, indexes, and query plans.
- Follow the database's migration and online schema-change capabilities.

**Document databases:**

- Model documents around aggregate ownership and access patterns.
- Define validation and schema-versioning strategies.
- Understand embedding versus referencing.
- Consider document-size and update limitations.
- Verify transaction and consistency guarantees.

**Key-value and cache systems:**

- Define key structure, expiration, serialization, and eviction behavior.
- Understand persistence and replication guarantees.
- Avoid treating ephemeral cache state as durable business truth.

**Graph databases:**

- Define node and relationship semantics.
- Optimize traversal patterns.
- Avoid uncontrolled traversal depth and expensive graph expansions.
- Enforce domain constraints where supported.

**Time-series and analytical systems:**

- Define timestamp precision and time-zone semantics.
- Plan retention, partitioning, aggregation, and downsampling.
- Understand ingestion and query workload trade-offs.
- Distinguish analytical consistency from transactional requirements.

**Search and indexing systems:**

- Define the authoritative source of truth.
- Document indexing delay and eventual consistency.
- Provide reindexing and reconciliation procedures.
- Avoid using a search index as the only source of critical transactional data without explicit justification.

## 19. Verification and Testing

Verify relevant database behavior before considering a change complete.

Test:

- Schema creation and constraints.
- Required and optional fields.
- Unique and referential integrity.
- Invalid data rejection.
- Migration execution.
- Backfill correctness.
- Rollback or forward-fix behavior.
- Transaction commit and rollback.
- Concurrent writes and conflict handling.
- Idempotency and duplicate operations.
- Query correctness and pagination.
- Query plans and performance.
- Authorization and tenant isolation.
- Retention and deletion behavior.
- Backup and restore procedures for critical systems.

Use realistic data volume and distribution for important performance and migration verification.

Do not claim a migration, query, backup, or restore has been verified unless the relevant operation was actually executed.

## 20. Documentation and Change Reporting

For significant database changes, document:

- Business purpose.
- Affected tables, collections, or data structures.
- Schema and constraint changes.
- Query and index changes.
- Migration sequence.
- Backfill and validation strategy.
- Deployment compatibility.
- Transaction and concurrency implications.
- Security and privacy implications.
- Rollback or forward-fix strategy.
- Backup and restore considerations.
- Verification commands and results.
- Remaining risks and operational requirements.

## Final Database Checklist

- [ ] Domain entities, ownership, and source of truth are clear.
- [ ] Schema types, nullability, and defaults are appropriate.
- [ ] Database constraints enforce important invariants.
- [ ] Queries are safe, bounded, and deterministic.
- [ ] Indexes are justified by real access patterns.
- [ ] Transactions and concurrency behavior are correct.
- [ ] Retryable operations are idempotent where necessary.
- [ ] Migrations are versioned and compatible with deployment strategy.
- [ ] Backfills are safe, restartable, and validated.
- [ ] Data lifecycle and retention are defined.
- [ ] Security and privacy controls are applied.
- [ ] Performance and operational impact are considered.
- [ ] Backup and restore requirements are addressed.
- [ ] Verification evidence and remaining risks are documented.