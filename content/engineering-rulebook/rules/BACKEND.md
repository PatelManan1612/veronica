# BACKEND — Server-Side Engineering Rules

**Scope:** Backend architecture, business logic, application services, APIs, databases, persistence, authentication, authorization, integrations, messaging, background processing, server runtimes, and operational behavior.

These rules define engineering standards for designing, implementing, modifying, testing, and maintaining backend systems across programming languages, frameworks, architectures, and deployment environments.

They apply to monolithic applications, modular monoliths, microservices, serverless functions, event-driven systems, distributed applications, and other server-side architectures.

The rules are technology-independent unless a specific technology is explicitly mentioned. Apply the principles using the conventions and capabilities of the actual project stack.

---

## 1. Engineering Principles

- Build backend functionality around clearly defined business requirements.
- Prioritize correctness, security, reliability, maintainability, and observability.
- Keep responsibilities clear between application boundaries, business logic, persistence, and infrastructure.
- Prefer simple solutions that satisfy the actual requirements.
- Follow established project architecture and conventions.
- Avoid introducing unnecessary abstractions, dependencies, services, or infrastructure.
- Preserve existing behavior and compatibility unless a change is explicitly required.
- Make important assumptions, limitations, and tradeoffs explicit.
- Design for failure, not only successful execution.
- Do not optimize or introduce complexity without a justified requirement or measurable problem.

**Project-stage adaptation:**

- For new projects, establish only the architecture and boundaries needed to support the first complete business workflows.
- For existing projects, understand the current implementation before proposing structural changes.
- For mature systems, prioritize compatibility, controlled migrations, operational safety, and incremental improvements.
- For prototypes, avoid premature infrastructure while maintaining basic security and correctness.

---

## 2. Architecture and Responsibility Boundaries

- Organize backend code around meaningful business responsibilities.
- Keep request handling separate from business rules and persistence where the architecture supports these boundaries.
- Keep controllers, route handlers, endpoints, and transport adapters focused on coordinating requests.
- Place business decisions in appropriate domain or application services.
- Keep database-specific operations within suitable persistence boundaries.
- Isolate external integrations behind clear interfaces when doing so provides meaningful separation.
- Avoid tightly coupling business logic to a particular HTTP framework, database client, or external provider without a valid reason.
- Use dependency injection or explicit dependency passing where appropriate.
- Avoid circular dependencies and unclear ownership of shared functionality.
- Do not create unnecessary layers that only forward calls without adding meaningful responsibility.
- Keep modules cohesive and limit unrelated responsibilities within a single component.
- Make dependencies and execution flow understandable.

**Architecture selection:**

Choose an architecture based on actual complexity and operational requirements.

Possible approaches include:

- Layered architecture.
- Modular monolith.
- Hexagonal architecture.
- Clean architecture.
- Domain-driven design.
- Microservices.
- Event-driven architecture.
- Serverless architecture.

Do not introduce microservices, distributed messaging, repositories, or complex domain abstractions merely because they are popular patterns.

---

## 3. API and Request Handling

- Define clear and consistent request and response contracts.
- Use appropriate transport protocols and conventions for the system, including HTTP, RPC, GraphQL, messaging, or other interfaces.
- Validate request structure, content types, required fields, and supported values.
- Use appropriate status codes and error responses for HTTP APIs.
- Keep response structures consistent across related endpoints.
- Avoid exposing internal database structures directly when doing so creates unwanted coupling.
- Use explicit API versioning or compatibility strategies when required.
- Document externally consumed interfaces.
- Avoid returning unnecessary data.
- Apply pagination, filtering, sorting, and limits to collection endpoints where appropriate.
- Define behavior for missing resources, invalid operations, and conflicting state.
- Avoid leaking internal implementation details through responses.
- Consider backward compatibility when changing public contracts.
- Apply request size and execution limits where appropriate.

**Protocol-specific considerations:**

- REST: use HTTP methods, status codes, and resource semantics consistently.
- GraphQL: control query complexity, depth, authorization, and resolver efficiency.
- RPC: define stable service contracts, deadlines, and error semantics.
- WebSockets: manage connection lifecycle, authentication, message validation, and resource limits.
- Message-based interfaces: define message schemas, delivery expectations, and failure handling.

---

## 4. Input Validation and Data Normalization

- Treat all external input as untrusted.
- Validate input at the application boundary.
- Validate type, format, length, range, structure, and allowed values.
- Reject invalid input before it reaches sensitive business operations.
- Normalize data consistently where required.
- Distinguish validation errors from business-rule violations.
- Avoid relying on frontend validation for backend security.
- Validate uploaded files, external identifiers, webhook payloads, and imported data.
- Apply limits to nested structures, arrays, strings, and request payloads.
- Use allowlists where possible instead of relying exclusively on blocklists.
- Avoid silently modifying invalid input unless normalization is explicitly intended.
- Ensure validation rules remain consistent across entry points that perform the same operation.

Use the validation facilities appropriate to the language and framework, but keep validation behavior explicit and testable.

---

## 5. Business Logic and Domain Integrity

- Implement business rules explicitly and consistently.
- Keep business decisions separate from transport-specific concerns.
- Identify and preserve domain invariants.
- Model state transitions deliberately.
- Define valid and invalid operations for each relevant state.
- Prevent impossible or inconsistent business states.
- Avoid duplicating business rules across controllers, jobs, event handlers, and integrations.
- Reuse established domain operations where multiple entry points perform the same action.
- Distinguish technical failures from legitimate business outcomes.
- Avoid embedding business rules in database queries, frontend code, or infrastructure configuration when they belong in the domain.
- Keep calculations deterministic where possible.
- Handle dates, time zones, currencies, rounding, and numeric precision explicitly when relevant.

**State management:**

For workflows involving state changes:

- Identify valid initial and target states.
- Define allowed transitions.
- Prevent invalid transitions.
- Consider concurrent state changes.
- Make state changes atomic where necessary.
- Define behavior for repeated or out-of-order operations.
- Preserve an auditable history when the business requires it.

---

## 6. Database Access and Persistence

- Use the database and persistence mechanisms appropriate to the project.
- Keep database operations consistent with the established data-access architecture.
- Use parameterized queries or safe query-building mechanisms.
- Never concatenate untrusted input into executable database queries.
- Retrieve only the data required by the operation.
- Avoid N+1 query patterns and unnecessary round trips.
- Use indexes based on real query patterns and execution evidence.
- Apply pagination or bounded retrieval to large datasets.
- Define appropriate constraints, relationships, and uniqueness rules.
- Consider transaction boundaries for operations involving multiple related changes.
- Keep transactions as short as practical.
- Handle transaction failures and rollback behavior correctly.
- Consider isolation levels, locking, and concurrency requirements.
- Avoid assuming that application-level checks alone guarantee uniqueness or consistency.
- Use database constraints for critical invariants where appropriate.
- Handle connection lifecycle and pool configuration responsibly.
- Avoid unbounded database connections or queries.
- Consider replication lag and consistency requirements when using replicated systems.
- Use migrations for controlled schema changes.
- Make destructive migrations and data transformations reversible or recoverable where practical.
- Consider backup and recovery requirements for important data.

**Database selection considerations:**

Choose persistence technology according to data relationships, consistency, query patterns, scale, operational constraints, and business needs.

This may include:

- Relational databases.
- Document databases.
- Key-value stores.
- Wide-column databases.
- Graph databases.
- Search engines.
- Time-series databases.
- Object storage.
- Embedded databases.

Do not force relational or non-relational modeling without considering actual access patterns and consistency requirements.

---

## 7. Transactions, Concurrency, and Consistency

- Identify operations that must behave atomically.
- Use appropriate database transactions or equivalent consistency mechanisms.
- Prevent lost updates and invalid concurrent state transitions.
- Consider optimistic or pessimistic locking based on workload and contention.
- Avoid holding locks longer than necessary.
- Define behavior when two operations attempt to modify the same resource.
- Use unique constraints or atomic operations for critical duplicate prevention.
- Avoid assuming that sequential application code guarantees consistency across multiple processes.
- Consider distributed transaction limitations when multiple services or systems are involved.
- Prefer explicit consistency strategies over implicit assumptions.
- Use compensating operations or saga-style workflows when appropriate.
- Make partial failure behavior explicit.

---

## 8. Authentication, Authorization, and Security

- Authenticate requests using an appropriate, established mechanism.
- Authorize every protected operation on the server.
- Verify resource ownership and tenant boundaries.
- Apply least-privilege access.
- Do not treat authentication as proof of authorization.
- Protect credentials, tokens, keys, and secrets.
- Never hardcode production secrets in source code.
- Use secure password hashing mechanisms when managing passwords.
- Apply appropriate session and token expiration policies.
- Validate token signatures, issuers, audiences, and relevant claims.
- Protect against injection, broken access control, request forgery, and other applicable threats.
- Use secure transport for sensitive communication.
- Validate redirects, callback URLs, and external destinations.
- Protect file uploads and downloads.
- Avoid exposing sensitive information in logs, error responses, or URLs.
- Apply rate limits and abuse protections to sensitive endpoints.
- Keep dependencies and runtime components updated.
- Follow the project's security rulebook and relevant security standards.

Security requirements must be applied regardless of language, framework, database, or deployment model.

---

## 9. Error Handling and Observability

- Handle errors deliberately at appropriate application boundaries.
- Distinguish expected business outcomes from unexpected technical failures.
- Use consistent error structures for externally exposed interfaces.
- Preserve useful diagnostic information internally.
- Avoid swallowing exceptions or failures without a defined reason.
- Avoid exposing stack traces, credentials, SQL details, or internal configuration to external callers.
- Include relevant context in logs without exposing sensitive data.
- Use appropriate log levels.
- Include correlation or trace identifiers where useful.
- Monitor failures, latency, throughput, resource usage, and dependency health where relevant.
- Use distributed tracing when diagnosing cross-service workflows.
- Ensure errors can be investigated without relying exclusively on reproducing them locally.
- Avoid logging the same failure repeatedly at multiple layers without adding useful context.

**Observability should support:**

- Identifying what happened.
- Understanding where it happened.
- Determining why it happened.
- Measuring its impact.
- Establishing whether the system recovered.

---

## 10. External Integrations and Dependencies

- Treat external services as unreliable dependencies.
- Define timeouts for outbound requests and remote operations.
- Handle connection failures, timeouts, invalid responses, and service unavailability.
- Validate data received from external systems.
- Avoid assuming external APIs always return the expected structure.
- Handle authentication and credential renewal securely.
- Respect provider rate limits and usage policies.
- Use retries only for appropriate failure conditions.
- Apply bounded retries with backoff and jitter where suitable.
- Avoid retrying non-idempotent operations without a safe duplicate-prevention strategy.
- Use circuit breakers or bulkheads when dependency failures could cascade.
- Keep provider-specific behavior isolated where practical.
- Document important provider assumptions and limitations.
- Avoid making unnecessary external calls inside critical transactions.

---

## 11. Background Jobs and Asynchronous Processing

- Use background processing when work should not block the primary request or execution path.
- Define clear job inputs, outputs, and responsibilities.
- Keep job execution bounded and observable.
- Design jobs to handle duplicate delivery when the delivery model permits repetition.
- Use idempotency mechanisms for operations that may execute more than once.
- Define retry limits and failure policies.
- Distinguish transient failures from permanent failures.
- Use dead-letter handling or equivalent recovery mechanisms where appropriate.
- Avoid infinite retry loops.
- Prevent unbounded queue growth.
- Control worker concurrency and resource usage.
- Handle job timeouts and cancellation where supported.
- Make job progress and final outcomes observable.
- Define behavior for partially completed workflows.
- Consider ordering requirements and delivery guarantees.
- Do not assume message delivery is exactly once unless the underlying system provides a verified guarantee.

---

## 12. Messaging and Event-Driven Systems

- Define stable event and message schemas.
- Distinguish commands, events, and notifications.
- Define ownership of event production and consumption.
- Consider delivery semantics such as at-most-once, at-least-once, and effectively-once processing.
- Make consumers safe against duplicate delivery when required.
- Validate messages before processing.
- Define compatibility and schema evolution strategies.
- Consider message ordering and partitioning requirements.
- Handle poison messages and repeated failures.
- Avoid publishing events before the corresponding business state is safely committed.
- Use transactional outbox or equivalent patterns when reliable publication is required.
- Monitor consumer lag, queue depth, and processing failures.
- Define recovery and replay behavior where applicable.

---

## 13. File Processing and Object Storage

- Validate file type, size, content, and allowed operations.
- Do not trust file extensions or client-provided MIME types alone.
- Generate safe storage names rather than trusting user-provided paths.
- Prevent path traversal and unsafe file access.
- Store uploads outside executable application paths where appropriate.
- Apply access controls to private files.
- Use signed URLs or equivalent mechanisms for controlled access when appropriate.
- Avoid loading very large files entirely into memory.
- Stream or process large files in bounded chunks.
- Handle interrupted uploads and partial writes.
- Define cleanup behavior for temporary and abandoned files.
- Consider malware scanning and content validation where required.
- Avoid exposing internal storage locations or credentials.
- Define retention and deletion policies for stored data.

---

## 14. Configuration and Environment Management

- Separate environment-specific configuration from application logic.
- Use explicit configuration for ports, hosts, credentials, limits, timeouts, and service endpoints.
- Validate required configuration during startup.
- Fail clearly when essential configuration is missing or invalid.
- Keep secrets in appropriate secret-management systems.
- Avoid committing production credentials.
- Use safe defaults for non-sensitive configuration.
- Avoid relying on undocumented machine-specific behavior.
- Make environment differences explicit.
- Document required runtime versions and operational dependencies.
- Ensure configuration changes do not silently weaken security or reliability.

---

## 15. Performance and Resource Management

- Set reasonable limits for request sizes, execution times, concurrency, and resource consumption.
- Avoid blocking execution models when they are inappropriate for the runtime.
- Avoid unnecessary memory allocation and repeated computation in hot paths.
- Use streaming for large payloads where appropriate.
- Prevent unbounded caches, queues, worker pools, and connection creation.
- Use caching only with explicit keys, expiration, and invalidation behavior.
- Avoid N+1 queries and excessive network round trips.
- Profile before introducing complex optimizations.
- Consider backpressure and overload behavior.
- Monitor resource utilization and saturation.
- Preserve correctness and consistency when optimizing.

---

## 16. Runtime and Process Lifecycle

- Handle startup and shutdown deliberately.
- Validate required configuration and dependencies during initialization.
- Expose appropriate health and readiness information.
- Stop accepting new work during graceful shutdown where supported.
- Allow in-flight operations a reasonable completion period.
- Close database connections, message consumers, and other resources.
- Handle termination signals according to the runtime and deployment environment.
- Avoid starting duplicate background workers unintentionally.
- Ensure the application can recover from expected process restarts.
- Do not assume local development lifecycle behavior matches production.

---

## 17. Testing and Verification

- Test business logic independently where practical.
- Test externally visible behavior through appropriate integration tests.
- Verify success and failure cases.
- Test validation, authorization, and ownership boundaries.
- Test database constraints and transaction behavior.
- Test duplicate requests and concurrency where relevant.
- Test external dependency failures using suitable isolation or simulation.
- Test message retries and duplicate delivery where applicable.
- Verify migrations and schema changes.
- Include regression tests for corrected defects.
- Use contract tests when independently developed systems communicate.
- Use performance and load tests when workload or risk warrants them.
- Keep tests deterministic and avoid unnecessary dependence on live external services.
- Run the relevant test suite, static analysis, and build checks.

Never claim a test, build, benchmark, or verification step succeeded unless it was actually executed.

---

## 18. Deployment and Operational Readiness

- Ensure required configuration and secrets are available in the target environment.
- Verify runtime and dependency compatibility.
- Apply database migrations using an appropriate deployment strategy.
- Consider backward compatibility during rolling deployments.
- Define health checks and readiness behavior.
- Ensure logs and monitoring are available.
- Consider rollback and recovery procedures.
- Avoid destructive deployment operations without an appropriate recovery plan.
- Verify external integrations and required permissions.
- Consider scaling, concurrency, resource limits, and cost.
- Document operational requirements that are not obvious from the implementation.

---

## 19. Maintainability and Documentation

- Use clear naming that reflects business responsibilities.
- Keep functions and modules focused.
- Avoid duplicated business logic.
- Avoid unnecessary abstractions and dependencies.
- Document non-obvious decisions and important tradeoffs.
- Document public APIs, events, configuration, and operational behavior.
- Keep examples and documentation consistent with actual implementation.
- Remove obsolete code only when its impact is understood.
- Prefer incremental changes over unrelated rewrites.
- Keep implementation conventions consistent within the project.

---

## 20. Final Backend Engineering Checklist

Before considering backend work complete, verify:

- [ ] Requirements and expected behavior are understood.
- [ ] Existing architecture and conventions were inspected.
- [ ] Responsibilities and boundaries are clear.
- [ ] Inputs are validated and normalized.
- [ ] Business rules and state transitions are enforced.
- [ ] Database access and transactions are appropriate.
- [ ] Concurrency and duplicate execution are considered where relevant.
- [ ] Authentication and authorization are enforced.
- [ ] Sensitive information is protected.
- [ ] External dependency failures are handled.
- [ ] Background jobs and messages have appropriate retry and failure behavior.
- [ ] Errors and important operations are observable.
- [ ] Resource usage is bounded where necessary.
- [ ] Relevant tests and checks were executed.
- [ ] API and data compatibility were considered.
- [ ] Configuration and deployment requirements are understood.
- [ ] Remaining limitations and risks are documented.
