# Data Modeling — Practical Examples and Reference Guide

This document provides practical scenarios, database design patterns, migration examples, query strategies, and reusable templates for applying the `model-data` workflow.

The examples cover relational databases, document databases, key-value stores, distributed systems, transactions, indexing, security, and data lifecycle.

These examples are guidance, not fixed templates. Adapt them to the actual database engine, ORM, architecture, workload, and business requirements.

---

# 1. Add a Column Safely to an Existing Table

## Scenario

Add `display_name` to an existing production `users` table.

The application already contains users, and the table is actively used.

## Risk

Adding a required column immediately may break existing application versions, inserts, background jobs, or deployment processes.

## Recommended approach: Expand and Contract

### Phase 1: Expand

Add the new column in a backward-compatible way.

Example SQL:

    ALTER TABLE users
    ADD COLUMN display_name VARCHAR(150);

The column is initially nullable.

### Phase 2: Deploy compatible application code

- Support existing records where `display_name` is null.
- Write the new field for newly created or updated users.
- Keep existing application versions compatible during the rollout.

### Phase 3: Backfill existing records

Update records in controlled batches.

Illustrative SQL:

    UPDATE users
    SET display_name = name
    WHERE display_name IS NULL
    LIMIT 1000;

The exact batching syntax depends on the database engine. Use a stable selection strategy and checkpointing for large datasets.

### Phase 4: Validate

Check:

- Number of records processed.
- Remaining null values.
- Invalid or oversized values.
- Application compatibility.
- Database load.

### Phase 5: Enforce constraints

After validation, apply the required constraint using a database-supported safe procedure.

### Phase 6: Contract

Remove old field dependencies only after all application versions and consumers have migrated.

## Verification

- Migration succeeds on a production-like dataset.
- Existing application behavior remains compatible.
- Backfill is restartable.
- No unexpected long-running lock occurs.
- New records populate the field correctly.
- Constraint enforcement succeeds.

**Important:** The exact locking and online migration strategy differs between PostgreSQL, MySQL, SQL Server, Oracle, and other database engines.

---

# 2. Prevent Duplicate Business Records

## Scenario

Payment records are occasionally duplicated because payment-provider events are delivered more than once.

## Risk

Duplicate records may cause incorrect billing, financial reporting, or downstream processing.

## Data model

Assume the application stores provider payment events.

    payment_events
      id
      provider_event_id
      payment_id
      event_type
      received_at
      processed_at

## Recommended approach

1. Identify a stable idempotency identifier.
2. Add a unique constraint on the provider event identifier.
3. Use safe insert or conflict-handling behavior.
4. Ensure business processing is idempotent.
5. Handle duplicate delivery without repeating side effects.

Example SQL:

    CREATE UNIQUE INDEX uq_payment_events_provider_event_id
    ON payment_events (provider_event_id);

Illustrative PostgreSQL insertion:

    INSERT INTO payment_events (
      provider_event_id,
      payment_id,
      event_type
    )
    VALUES (
      $1,
      $2,
      $3
    )
    ON CONFLICT (provider_event_id)
    DO NOTHING;

## Verification

- First delivery creates one logical record.
- Repeated delivery does not create another record.
- Concurrent duplicate insert attempts remain safe.
- Worker restart does not repeat completed business effects.
- Failed processing can be retried safely.

**Important:** A unique event record alone does not guarantee exactly-once external side effects. Design the processing and acknowledgment strategy separately.

---

# 3. Fix a Slow Query

## Scenario

An orders listing endpoint becomes slow as the database grows.

The application frequently retrieves orders for a particular customer, filtered by status and sorted by creation date.

## Step 1: Identify the actual query

Illustrative SQL:

    SELECT
      id,
      customer_id,
      status,
      total_amount,
      created_at
    FROM orders
    WHERE customer_id = $1
      AND status = $2
    ORDER BY created_at DESC, id DESC
    LIMIT 50;

## Step 2: Inspect the query plan

PostgreSQL example:

    EXPLAIN (ANALYZE, BUFFERS)
    SELECT
      id,
      customer_id,
      status,
      total_amount,
      created_at
    FROM orders
    WHERE customer_id = 100
      AND status = 'paid'
    ORDER BY created_at DESC, id DESC
    LIMIT 50;

Inspect:

- Scan type.
- Estimated versus actual rows.
- Rows removed by filters.
- Sort operations.
- Buffer reads.
- Execution time.
- Join behavior.

`EXPLAIN ANALYZE` executes the query. Use care with statements that modify data.

## Step 3: Evaluate an index

Illustrative composite index:

    CREATE INDEX idx_orders_customer_status_created
    ON orders (
      customer_id,
      status,
      created_at DESC,
      id DESC
    );

Do not assume this index is optimal without evaluating the actual workload and database execution plan.

## Step 4: Verify

- Compare before and after query plans.
- Compare latency using representative data.
- Check index usage.
- Evaluate write overhead.
- Evaluate index storage cost.
- Confirm pagination remains deterministic.

---

# 4. Choose Between Offset and Cursor Pagination

## Scenario

An activity listing contains millions of records.

The application currently uses:

    SELECT *
    FROM activities
    ORDER BY created_at DESC
    LIMIT 50 OFFSET 100000;

## Problem

Large offsets may require the database to process and discard many preceding records.

Records inserted during pagination can also make navigation inconsistent.

## Option A: Offset pagination

Suitable when:

- Dataset is relatively small.
- Users need direct page navigation.
- Exact page-number navigation is important.
- Query performance is acceptable.

Example:

    SELECT
      id,
      event_type,
      created_at
    FROM activities
    ORDER BY created_at DESC, id DESC
    LIMIT 50 OFFSET 100;

## Option B: Keyset pagination

Suitable when:

- Dataset is large.
- Users navigate sequentially.
- Stable continuation is important.
- A suitable ordering index exists.

Example:

    SELECT
      id,
      event_type,
      created_at
    FROM activities
    WHERE
      (created_at, id) < ($1, $2)
    ORDER BY created_at DESC, id DESC
    LIMIT 50;

The cursor contains both `created_at` and `id`.

## Verification

- No duplicate records appear across pages.
- Ordering is deterministic.
- Cursor validation is correct.
- Inserts and deletes during traversal follow the documented consistency behavior.
- Performance is acceptable at realistic dataset sizes.

---

# 5. Model One-to-Many and Many-to-Many Relationships

## Scenario

A project-management system contains users, projects, and project memberships.

A user can belong to multiple projects, and each project can contain multiple users.

## Relational model

    users
      id
      name
      email

    projects
      id
      name
      created_at

    project_members
      id
      project_id
      user_id
      role
      joined_at

## Relationship

    users
      |
      | one
      |
      many
    project_members
      many
      |
      | one
      |
    projects

## Suggested constraints

    UNIQUE (project_id, user_id)

    FOREIGN KEY (project_id)
      REFERENCES projects(id)

    FOREIGN KEY (user_id)
      REFERENCES users(id)

## Important considerations

- Membership belongs to the relationship, not necessarily to the user or project.
- Role and joined date are properties of membership.
- Define what happens when a user or project is deleted.
- Verify tenant ownership if projects belong to separate organizations.
- Avoid duplicating membership data in unrelated tables without a clear requirement.

## Verification

- A user can belong to multiple projects.
- A project can have multiple users.
- Duplicate membership is rejected.
- Invalid foreign-key references are rejected.
- Role updates preserve membership integrity.

---

# 6. Model Document-Oriented Data

## Scenario

An application stores customer profiles and their addresses in a document database.

## Possible document structure

    {
      "_id": "customer-100",
      "name": "Alex",
      "email": "alex@example.com",
      "addresses": [
        {
          "type": "billing",
          "city": "Ahmedabad",
          "country": "India"
        },
        {
          "type": "shipping",
          "city": "Vadodara",
          "country": "India"
        }
      ],
      "createdAt": "2026-01-10T10:00:00Z"
    }

## Embedding considerations

Embedding is appropriate when:

- Child data is normally retrieved with the parent.
- Child records have a suitable lifecycle.
- Document size remains within database limits.
- Updates are manageable within the aggregate.

## Referencing considerations

Separate collections or documents may be preferable when:

- Child records are independently queried.
- Child data grows without a practical bound.
- Relationships are shared by multiple entities.
- Independent updates or ownership are required.

## Example reference model

    customers
      _id
      name
      email

    customer_addresses
      _id
      customer_id
      type
      city
      country

## Verification

- Document validation works.
- Required fields are enforced.
- Embedded data cannot grow without appropriate limits.
- References remain valid.
- Updates preserve aggregate consistency.
- Indexes support actual retrieval patterns.

---

# 7. Transactional Data Transfer

## Scenario

A system transfers funds between two accounts.

## Risk

The source account could be debited while the destination account is not credited.

## Required invariants

- Transfer amount must be positive.
- Source and destination accounts must exist.
- Source account must have sufficient available balance.
- Both balance changes must be atomic.
- A transfer must not be applied twice.

## Illustrative relational transaction

    BEGIN;

    UPDATE accounts
    SET balance = balance - $1
    WHERE id = $2
      AND balance >= $1;

    -- Verify exactly one source row was updated.

    UPDATE accounts
    SET balance = balance + $1
    WHERE id = $3;

    -- Verify exactly one destination row was updated.

    INSERT INTO transfers (
      source_account_id,
      destination_account_id,
      amount,
      idempotency_key
    )
    VALUES ($2, $3, $1, $4);

    COMMIT;

This is a conceptual example, not a complete production transfer implementation.

The application must handle failed row updates, idempotency conflicts, transaction errors, and database-specific locking behavior correctly.

## Important considerations

- Use a transaction for the related database changes.
- Use appropriate row locking or atomic update strategies.
- Define a unique idempotency key.
- Avoid floating-point arithmetic for financial values.
- Use appropriate decimal or integer minor-unit representation.
- Define currency and rounding rules.
- Handle deadlocks and retryable conflicts safely.

## Verification

- Successful transfer updates both accounts.
- Insufficient balance causes no partial transfer.
- Invalid accounts cause rollback.
- Duplicate requests do not apply the transfer twice.
- Concurrent transfers cannot violate balance invariants.

---

# 8. Prevent Lost Updates with Optimistic Concurrency

## Scenario

Two administrators edit the same project budget.

Both read the same original value.

The second update unintentionally overwrites the first.

## Recommended model

Add a version field.

    projects
      id
      name
      budget
      version

## Example update

    UPDATE projects
    SET
      budget = $1,
      version = version + 1
    WHERE
      id = $2
      AND version = $3;

If no row is updated, the record has changed since it was read.

The application can then:

- Return a conflict.
- Refresh the latest data.
- Ask the user to review the change.
- Retry only when the business operation is safe to repeat.

## Verification

- First update succeeds.
- Stale update is rejected.
- Current version can be retrieved.
- No silent overwrite occurs.
- Conflict handling is understandable to the user.

---

# 9. Safe Database Deletion and Soft Deletes

## Scenario

An organization wants to deactivate a user without immediately deleting historical project and billing records.

## Possible model

    users
      id
      name
      email
      deleted_at

## Soft-delete behavior

A deleted user receives a non-null `deleted_at` timestamp.

Ordinary queries exclude deleted users where appropriate.

Illustrative SQL:

    SELECT
      id,
      name,
      email
    FROM users
    WHERE deleted_at IS NULL;

## Important considerations

- Define whether deleted users can authenticate.
- Define whether historical records remain visible.
- Define foreign-key behavior.
- Define whether the email address can be reused.
- Define whether deletion can be reversed.
- Ensure every relevant query applies the correct deletion semantics.
- Consider privacy and legal deletion requirements.
- Do not assume soft deletion satisfies a request for permanent data erasure.

## Verification

- Deleted users are excluded from normal listings.
- Historical references remain consistent.
- Access is revoked as required.
- Uniqueness rules behave correctly.
- Restoration works if supported.
- Permanent deletion and retention processes are documented.

---

# 10. Design Indexes for Multi-Tenant Queries

## Scenario

An application lists projects belonging to a particular organization.

Typical query:

    SELECT
      id,
      name,
      status,
      created_at
    FROM projects
    WHERE organization_id = $1
      AND status = $2
    ORDER BY created_at DESC, id DESC
    LIMIT 50;

## Design approach

1. Identify the most frequent filters.
2. Identify the ordering requirements.
3. Review existing indexes.
4. Inspect execution plans.
5. Evaluate a composite index.
6. Verify query performance.
7. Evaluate write and storage costs.

Illustrative PostgreSQL index:

    CREATE INDEX idx_projects_org_status_created
    ON projects (
      organization_id,
      status,
      created_at DESC,
      id DESC
    );

## Security consideration

The organization filter must come from a trusted authorization context.

Do not rely on a user-provided organization ID alone to enforce tenant isolation.

## Verification

- Queries use the intended access path where appropriate.
- Cross-tenant data is not returned.
- Pagination remains deterministic.
- Index overhead is acceptable.
- Other important query patterns are not unintentionally degraded.

---

# 11. Safe Data Backfill

## Scenario

A legacy application stores a full name in one field.

The new schema requires `first_name` and `last_name`.

## Migration strategy

### Step 1: Expand

Add the new nullable fields.

    ALTER TABLE users
    ADD COLUMN first_name VARCHAR(100);

    ALTER TABLE users
    ADD COLUMN last_name VARCHAR(100);

### Step 2: Deploy compatible application code

- Read new fields when available.
- Continue supporting legacy values.
- Write new fields for new and updated records.
- Avoid assuming every old record has already been migrated.

### Step 3: Backfill

Process records in controlled batches.

Define how ambiguous names, multiple spaces, single-word names, and localized names should be handled.

Do not assume splitting on the first space correctly models every person's name.

### Step 4: Validate

Compare source and target records.

Identify:

- Records with missing values.
- Ambiguous transformations.
- Invalid lengths.
- Unprocessed records.
- Records updated during the backfill.

### Step 5: Contract

Remove the old field only after every application consumer has migrated and the transformed data has been validated.

## Verification

- Backfill is restartable.
- Transformation rules are documented.
- Ambiguous records have a defined handling policy.
- Data quality checks succeed.
- Application compatibility is maintained.

---

# 12. Database Migration with a Large Table

## Scenario

A production table contains tens of millions of records.

A new index is required.

## Risk

A blocking index operation may cause long-running locks or degrade production availability.

## Recommended workflow

1. Identify the database engine and version.
2. Review index creation capabilities.
3. Estimate table size and index storage.
4. Check disk and I/O capacity.
5. Choose an online or concurrent index strategy where supported.
6. Monitor progress and database load.
7. Verify the resulting index.
8. Review query plans after deployment.

## PostgreSQL example

    CREATE INDEX CONCURRENTLY idx_orders_created_at
    ON orders (created_at);

Important:

- PostgreSQL concurrent index creation has transaction restrictions.
- Migration tools may wrap migrations in transactions by default.
- Failed concurrent builds may leave invalid indexes that require cleanup.
- Operational behavior must be checked against the PostgreSQL version.

## Verification

- Index creation completes successfully.
- Index validity is confirmed.
- Production query performance improves where expected.
- Write performance remains acceptable.
- No unexpected operational impact occurs.

---

# 13. Cache and Database Consistency

## Scenario

An application caches user profiles in Redis while storing authoritative profile data in PostgreSQL.

## Risk

The cache may return stale data after an update.

## Define ownership

    PostgreSQL:
      Authoritative profile data

    Redis:
      Derived cached profile data

## Example cache-aside flow

**Read:**

1. Check cache.
2. If present, return cached value.
3. If absent, retrieve from database.
4. Populate cache.
5. Return result.

**Write:**

1. Validate update.
2. Persist database change.
3. Invalidate or refresh cache.
4. Return result.

## Important considerations

- Define cache TTL.
- Define invalidation behavior.
- Prevent tenant-specific data leakage.
- Consider concurrent updates.
- Consider cache stampedes.
- Consider failure between database commit and cache invalidation.
- Use outbox or reconciliation mechanisms when stronger reliability is required.
- Never treat an ephemeral cache as the only source of critical persistent state.

## Verification

- Database remains authoritative.
- Stale values are handled according to policy.
- Cache failure does not corrupt persistent data.
- Cache keys preserve authorization boundaries.
- Invalidation and recovery behavior are tested.

---

# 14. Multi-Tenant Data Isolation

## Scenario

A SaaS platform stores data for multiple organizations.

## Possible relational model

    organizations
      id
      name

    users
      id
      organization_id
      email

    projects
      id
      organization_id
      name

## Integrity requirements

- A project belongs to a valid organization.
- A user belongs to a valid organization.
- A user cannot access another organization's project.
- Relationship creation validates organization ownership.

## Possible enforcement mechanisms

- Application authorization.
- Composite foreign keys where appropriate.
- Database row-level security where supported.
- Separate schemas or databases where justified.
- Restricted database roles.

## Important considerations

- Verify tenant ownership on every relevant access path.
- Avoid trusting client-supplied tenant identifiers.
- Check background jobs and administrative operations.
- Check exports, reports, search indexes, and caches.
- Consider tenant isolation in composite uniqueness rules.
- Ensure database connection context is correctly managed when using row-level security.

## Verification

- Tenant A cannot read Tenant B data.
- Tenant A cannot update Tenant B records.
- Cross-tenant relationships are rejected.
- Background processing respects tenant ownership.
- Reporting and exports preserve isolation.

---

# 15. Database Backup and Restore Verification

## Scenario

A business-critical database has scheduled backups.

The team needs confidence that the data can actually be recovered.

## Recovery requirements

Define:

- Recovery Point Objective (RPO).
- Recovery Time Objective (RTO).
- Backup frequency.
- Retention period.
- Encryption requirements.
- Backup access controls.
- Restore ownership.

## Verification procedure

1. Select an appropriate backup.
2. Restore into an isolated environment.
3. Validate schema and migration state.
4. Check record counts and critical relationships.
5. Run application-level integrity checks.
6. Verify required indexes and permissions.
7. Measure recovery time.
8. Document failures and corrective actions.

## Important considerations

- Do not restore over production during an ordinary test.
- Verify encryption keys and recovery credentials are available.
- Include relevant configuration and metadata.
- Test point-in-time recovery where required.
- Do not treat successful backup creation as proof of recoverability.

---

# 16. Data Retention and Archival

## Scenario

An application stores activity records for several years.

The primary database is becoming increasingly expensive to query and maintain.

## Design considerations

- Define legal and business retention requirements.
- Identify records eligible for archival.
- Separate active and historical access patterns.
- Consider partitioning, archival tables, or object storage.
- Define how archived records can be retrieved.
- Define deletion and expiration behavior.
- Preserve required audit information.
- Ensure retention jobs are safe to retry.

## Example lifecycle

    Active
      |
      v
    Eligible for archival
      |
      v
    Archived
      |
      v
    Retention period expires
      |
      v
    Approved deletion

## Verification

- Archival preserves required information.
- Historical records remain retrievable as specified.
- Repeated archival runs are safe.
- Retention rules are applied correctly.
- Deletion is auditable where required.

---

# 17. Database-Specific Design Considerations

## PostgreSQL

Consider:

- Relational constraints.
- MVCC and transaction isolation.
- Composite and partial indexes.
- JSONB where appropriate.
- Concurrent index creation.
- EXPLAIN and EXPLAIN ANALYZE.
- Partitioning and vacuum behavior.
- Replication and point-in-time recovery.

Documentation:
https://www.postgresql.org/docs/current/

## MySQL

Consider:

- Storage engine behavior, especially InnoDB.
- Transaction and locking semantics.
- Foreign-key behavior.
- Composite indexes.
- Online DDL support and limitations.
- Isolation levels.
- EXPLAIN and optimizer behavior.
- Replication and backup strategy.

Documentation:
https://dev.mysql.com/doc/

## Microsoft SQL Server

Consider:

- Primary and foreign keys.
- Clustered and nonclustered indexes.
- Transaction isolation.
- Execution plans.
- Query Store.
- Online index operations where supported.
- Temporal tables and partitioning where suitable.

Documentation:
https://learn.microsoft.com/en-us/sql/sql-server/

## Oracle Database

Consider:

- Schema ownership.
- Constraints and indexes.
- Transaction and locking behavior.
- Execution plans.
- Partitioning.
- Online schema operations.
- Backup and recovery through supported tooling.

Documentation:
https://docs.oracle.com/en/database/

## MongoDB

Consider:

- Document boundaries.
- Embedding versus referencing.
- Schema validation.
- Compound and multikey indexes.
- Aggregation pipelines.
- Document-size constraints.
- Transactions and write concerns.
- Replica sets and sharding.

Documentation:
https://www.mongodb.com/docs/

## Redis

Consider:

- Key design.
- Data structures.
- TTL and expiration.
- Eviction policy.
- Persistence configuration.
- Replication.
- Atomic operations and scripts.
- Cluster behavior.
- Memory limits.

Documentation:
https://redis.io/docs/latest/

## SQLite

Consider:

- Embedded database lifecycle.
- Transaction behavior.
- Write concurrency limitations.
- WAL mode.
- Foreign-key enforcement.
- Migration strategy.
- Backup and file-integrity procedures.

Documentation:
https://www.sqlite.org/docs.html

## DynamoDB

Consider:

- Partition-key and sort-key design.
- Access-pattern-first modeling.
- Secondary indexes.
- Conditional writes.
- Transactions.
- Capacity and throttling.
- TTL and streams.
- Hot partition risks.

Documentation:
https://docs.aws.amazon.com/amazondynamodb/

## Cassandra

Consider:

- Query-driven table design.
- Partition keys and clustering columns.
- Replication strategy.
- Consistency levels.
- Tombstones.
- Compaction.
- Lightweight transactions where required.
- Repair and operational maintenance.

Documentation:
https://cassandra.apache.org/doc/latest/

## Elasticsearch and OpenSearch

Consider:

- Index mappings.
- Analyzers.
- Shard and replica configuration.
- Query and aggregation patterns.
- Refresh and indexing behavior.
- Reindexing and alias-based migration.
- Eventual consistency.
- The authoritative source of data outside the search index.

Documentation:

- https://www.elastic.co/guide/index.html
- https://docs.opensearch.org/

## Neo4j

Consider:

- Node and relationship modeling.
- Constraints and indexes.
- Traversal depth.
- Query plans.
- Cypher query behavior.
- Transaction boundaries.
- Graph growth and access patterns.

Documentation:
https://neo4j.com/docs/

---

# 18. ORM and Migration Tool References

ORMs and migration tools introduce their own conventions and limitations. Follow the project's existing ecosystem.

## JavaScript and TypeScript

- [Sequelize](https://sequelize.org/docs/v6/)
- [Prisma](https://www.prisma.io/docs)
- [TypeORM](https://typeorm.io/)
- [Drizzle ORM](https://orm.drizzle.team/)
- [Knex.js](https://knexjs.org/)
- [MikroORM](https://mikro-orm.io/)

## Python

- [SQLAlchemy](https://docs.sqlalchemy.org/)
- [Django ORM](https://docs.djangoproject.com/en/stable/topics/db/)
- [Django Migrations](https://docs.djangoproject.com/en/stable/topics/migrations/)
- [Alembic](https://alembic.sqlalchemy.org/)
- [Django QuerySets](https://docs.djangoproject.com/en/stable/ref/models/querysets/)

## Java and JVM

- [Hibernate ORM](https://hibernate.org/orm/documentation/)
- [Jakarta Persistence](https://jakarta.ee/specifications/persistence/)
- [Spring Data](https://spring.io/projects/spring-data)
- [Flyway](https://documentation.red-gate.com/flyway)
- [Liquibase](https://docs.liquibase.com/)

## .NET

- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)
- [EF Core Migrations](https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/)
- [Dapper](https://github.com/DapperLib/Dapper)

## PHP

- [Laravel Eloquent](https://laravel.com/docs/eloquent)
- [Laravel Migrations](https://laravel.com/docs/migrations)
- [Doctrine ORM](https://www.doctrine-project.org/projects/orm.html)

## Ruby

- [Active Record](https://guides.rubyonrails.org/active_record_basics.html)
- [Active Record Migrations](https://guides.rubyonrails.org/active_record_migrations.html)
- [Sequel](https://sequel.jeremyevans.net/)

## Go

- [GORM](https://gorm.io/docs/)
- [Ent](https://entgo.io/docs/getting-started/)
- [sqlc](https://docs.sqlc.dev/)
- [Go database/sql](https://pkg.go.dev/database/sql)

## Rust

- [Diesel](https://diesel.rs/guides/)
- [SQLx](https://docs.rs/sqlx/latest/sqlx/)
- [SeaORM](https://www.sea-ql.org/SeaORM/docs/index/)

## Database Migration Tools

- [Flyway](https://documentation.red-gate.com/flyway)
- [Liquibase](https://docs.liquibase.com/)
- [Alembic](https://alembic.sqlalchemy.org/)
- [Prisma Migrate](https://www.prisma.io/docs/orm/prisma-migrate)
- [Knex Migrations](https://knexjs.org/guide/migrations.html)
- [Atlas](https://atlasgo.io/)

---

# 19. Database Design and Performance References

## Database Design Fundamentals

- [Martin Fowler — Evolutionary Database Design](https://martinfowler.com/articles/evodb.html)
- [Martin Fowler — Database Refactoring](https://martinfowler.com/books/refactoringDatabases.html)
- [Use The Index, Luke](https://use-the-index-luke.com/)
- [Database Normalization](https://en.wikipedia.org/wiki/Database_normalization)
- [CMU Database Systems Course](https://15445.courses.cs.cmu.edu/)

## Query Optimization

- [PostgreSQL — Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- [MySQL — EXPLAIN](https://dev.mysql.com/doc/refman/8.4/en/explain.html)
- [SQL Server — Execution Plans](https://learn.microsoft.com/en-us/sql/relational-databases/performance/execution-plans)
- [Use The Index, Luke](https://use-the-index-luke.com/)

## Transactions and Distributed Data

- [PostgreSQL — Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
- [Martin Fowler — Patterns of Distributed Systems](https://martinfowler.com/articles/patterns-of-distributed-systems/)
- [AWS — Transactional Outbox Pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
- [Microsoft — Database Transactions](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/transactions-transact-sql)

## Data Modeling and Architecture

- [Martin Fowler — Domain-Driven Design](https://martinfowler.com/tags/domain%20driven%20design.html)
- [Microsoft — Data Architecture Guide](https://learn.microsoft.com/en-us/azure/architecture/data-guide/)
- [AWS — Database Selection](https://docs.aws.amazon.com/whitepapers/latest/migration-best-practices-database-selection-guide/welcome.html)

## Security and Privacy

- [OWASP SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
- [OWASP Database Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html)
- [OWASP Cryptographic Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)
- [NIST Privacy Framework](https://www.nist.gov/privacy-framework)

## Backup and Recovery

- [PostgreSQL — Backup and Restore](https://www.postgresql.org/docs/current/backup.html)
- [MySQL — Backup and Recovery](https://dev.mysql.com/doc/refman/8.4/en/backup-and-recovery.html)
- [MongoDB — Backup Methods](https://www.mongodb.com/docs/manual/core/backups/)
- [AWS — Backup and Recovery](https://docs.aws.amazon.com/aws-backup/)

---

# 20. Reusable Data Model Specification Template

Use this template when designing a new entity or changing an existing model.

    # Data Model: [Entity or Domain]

    ## 1. Purpose

    [What business concept does this model represent?]

    ## 2. Ownership

    - Source of truth:
    - Owning service or module:
    - Tenant or organization scope:

    ## 3. Entities

    | Entity | Responsibility |
    |---|---|
    | | |

    ## 4. Fields

    | Field | Type | Nullable | Default | Description |
    |---|---|---|---|---|
    | | | | | |

    ## 5. Relationships

    - One-to-one:
    - One-to-many:
    - Many-to-many:

    ## 6. Constraints

    - Primary keys:
    - Foreign keys:
    - Unique constraints:
    - Check constraints:
    - Other invariants:

    ## 7. Access Patterns

    - Frequent reads:
    - Frequent writes:
    - Filters:
    - Sorting:
    - Pagination:

    ## 8. Indexes

    | Index | Query pattern | Reason |
    |---|---|---|
    | | | |

    ## 9. Lifecycle

    - Creation:
    - Update:
    - Archival:
    - Deletion:
    - Retention:

    ## 10. Consistency and Concurrency

    - Transaction boundaries:
    - Isolation requirements:
    - Locking or versioning:
    - Idempotency:

    ## 11. Security

    - Access controls:
    - Tenant isolation:
    - Sensitive fields:
    - Audit requirements:

    ## 12. Migration Strategy

    - Schema changes:
    - Backfill:
    - Compatibility:
    - Rollback or forward-fix:

    ## 13. Verification

    - Integrity tests:
    - Query tests:
    - Migration tests:
    - Concurrency tests:

---

# 21. Reusable Database Migration Plan

    # Migration Plan: [Migration Name]

    ## 1. Objective

    [Why is this migration required?]

    ## 2. Affected Structures

    - Tables:
    - Collections:
    - Indexes:
    - Constraints:
    - Views:
    - Other dependencies:

    ## 3. Existing State

    [Current schema and relevant data characteristics]

    ## 4. Target State

    [Expected schema and data structure]

    ## 5. Migration Strategy

    - Expand:
    - Deploy compatible application code:
    - Backfill:
    - Validate:
    - Enforce:
    - Contract:

    ## 6. Operational Considerations

    - Estimated data volume:
    - Locking risk:
    - Storage requirements:
    - Replication impact:
    - Runtime estimate:

    ## 7. Compatibility

    - Older application versions:
    - Background workers:
    - External consumers:
    - Deployment sequence:

    ## 8. Recovery

    - Rollback:
    - Forward-fix:
    - Backup:
    - Restore:

    ## 9. Verification

    - Schema checks:
    - Data checks:
    - Application checks:
    - Performance checks:

    ## 10. Approval and Status

    - Required approval:
    - Execution status:
    - Remaining risks:

---

# 22. Database Change Report Template

    # Database Change Report: [Change Name]

    ## Summary

    [What changed and why?]

    ## Schema Changes

    - [Affected tables, collections, fields, or constraints]

    ## Query and Index Changes

    - [Query improvements or new indexes]

    ## Migration

    - Migration name:
    - Backfill required:
    - Compatibility:
    - Execution status:

    ## Verification

    | Check | Result |
    |---|---|
    | Migration | |
    | Data integrity | |
    | Query behavior | |
    | Performance | |
    | Concurrency | |

    ## Deployment

    - Rollout sequence:
    - Compatibility requirements:
    - Rollback or forward-fix:

    ## Risks and Limitations

    - [Known risks]
    - [Unverified assumptions]

    ## Final Assessment

    [Evidence-based summary of the database change]

---

# 23. Further Reading Usage Guidelines

1. Identify the actual database engine and version before selecting database-specific techniques.
2. Prefer official database documentation for SQL syntax, constraints, transactions, indexing, and migration behavior.
3. Follow the project's existing ORM and migration conventions when they are appropriate.
4. Use database-native execution plans for query optimization.
5. Do not assume the same SQL syntax or locking behavior works across different database engines.
6. Choose relational or non-relational modeling according to the actual domain and access patterns.
7. Verify migration strategies against representative data volume.
8. Treat backup creation and restore verification as separate operational requirements.
9. Use performance measurements rather than speculative index recommendations.
10. Avoid introducing additional database technologies without a clear architectural reason.
11. Verify framework and database versions before applying documentation examples.
12. Document assumptions, operational risks, and recovery requirements for important database changes.