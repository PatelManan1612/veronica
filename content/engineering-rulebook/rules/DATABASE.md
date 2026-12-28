# DATABASE — Data Modeling and Persistence Rules

## Adapt to the project stage

- For a new data model, start with the domain and access patterns. Choose persistence only when the feature needs it and document initial constraints.
- For an existing model, inspect schemas, queries, and data volume. Plan compatible migrations and verify behavior with representative data.

## 1. Model the domain

- Understand entities, relationships, ownership, lifecycle, and invariants before designing tables or collections.
- Choose normalization or denormalization deliberately based on consistency, query patterns, and scale.
- Use clear names and consistent conventions.
- Represent money, time, quantities, and identifiers with appropriate types and precision.
- Define nullability and defaults intentionally; do not use null as an undocumented catch-all.
- Add constraints for invariants that the database can safely enforce.

## 2. Integrity and concurrency

- Use primary keys, foreign keys, unique constraints, and check constraints where supported and appropriate.
- Do not rely solely on application code for critical uniqueness or integrity.
- Use transactions for multi-step atomic operations.
- Consider isolation levels, lost updates, write skew, and race conditions.
- Use optimistic or pessimistic concurrency controls based on contention and correctness needs.
- Define deletion semantics: hard delete, soft delete, archival, or retention policy.

## 3. Queries and performance

- Avoid N+1 access patterns and unbounded scans.
- Fetch only required columns/fields.
- Paginate large result sets and use stable ordering.
- Design indexes from real query patterns; consider selectivity, write cost, and index size.
- Inspect query plans for slow or high-volume queries.
- Avoid unnecessary indexes and redundant data copies.
- Use connection pooling and bounded concurrency appropriately.

## 4. Migrations and compatibility

- Treat schema migrations as production code.
- Make migrations repeatable or safely guarded where the migration framework supports it.
- Prefer expand-and-contract migrations for systems with rolling deployments.
- Avoid destructive schema changes until old application versions and data dependencies are accounted for.
- Backfill large datasets in controlled batches with monitoring and restartability.
- Define rollback or forward-recovery strategy.
- Never run destructive production migrations without explicit authorization and a recovery plan.

## 5. Data lifecycle and privacy

- Classify sensitive data and minimize collection.
- Apply retention, deletion, archival, and access policies.
- Avoid storing secrets in plaintext.
- Encrypt sensitive data at rest and in transit according to platform requirements.
- Restrict access using least privilege.
- Ensure logs, exports, backups, and replicas follow data protection requirements.
- Do not use real personal data in tests unless explicitly approved and protected.

## 6. Verification

- Test constraints, relationships, transaction behavior, migrations, rollback/recovery, and edge cases.
- Verify query performance with realistic data volume when performance matters.
- Check that application models and database schema agree.
