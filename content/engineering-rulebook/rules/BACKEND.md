# BACKEND — Server-Side Engineering Rules

**Scope:** Business logic, services, jobs, integrations, server runtime, and application boundaries.

## Adapt to the project stage

- For a new service, identify the first business workflow and its inputs and outputs. Implement one complete path with clear boundaries before adding layers.
- For an existing service, trace the workflow through handlers, business logic, and storage. Extend the established boundaries and verify affected callers.

## 1. Layering and responsibility

- Follow the existing architecture; keep transport/controller concerns separate from business rules and persistence where appropriate.
- Keep business logic in testable units with explicit inputs and outputs.
- Avoid controllers/handlers that contain large workflows or database orchestration.
- Avoid unnecessary layers that only forward calls without adding value.
- Keep external integrations behind clear adapters or service boundaries when useful.
- Make dependencies explicit and avoid hidden global state.

## 2. Input and validation

- Validate all untrusted input at the server boundary: request bodies, params, query strings, headers, files, messages, and third-party responses.
- Use allowlists and explicit schemas where practical.
- Normalize input consistently and reject ambiguous or invalid values.
- Enforce size, count, range, format, and content limits.
- Do not trust client-provided roles, ownership, prices, totals, status, or permissions.
- Distinguish missing, null, empty, and invalid values intentionally.

## 3. Business logic and transactions

- Enforce business invariants in the trusted server/domain layer.
- Use database transactions for operations that must succeed or fail together.
- Design retries and duplicate requests carefully; use idempotency where appropriate.
- Make state transitions explicit and reject invalid transitions.
- Avoid race conditions in concurrent updates; use appropriate locking, constraints, or optimistic concurrency.
- Use a single source of truth for calculations and status changes.
- Do not silently change rounding, timezone, currency, or precision behavior.

## 4. Error handling and observability

- Use consistent error categories and safe external error responses.
- Do not expose stack traces, SQL, secrets, internal hostnames, or sensitive records to clients.
- Preserve useful internal context in structured logs without recording secrets or unnecessary personal data.
- Log meaningful events with correlation/request identifiers where appropriate.
- Distinguish expected operational errors from programming defects.
- Do not catch and ignore errors.
- Ensure background jobs expose retry, failure, and dead-letter behavior where appropriate.

## 5. Reliability and resilience

- Set timeouts for network calls and external dependencies.
- Use bounded retries with backoff and jitter only for retryable operations.
- Avoid retrying non-idempotent operations without an idempotency strategy.
- Apply rate limits and resource limits based on risk and expected usage.
- Use circuit breakers or bulkheads where failure isolation is valuable.
- Handle graceful shutdown and in-flight work appropriately.
- Avoid unbounded queues, unbounded concurrency, and unbounded memory growth.
- Define behavior for partial dependency outages.

## 6. Data access

- Use parameterized queries or safe ORM APIs.
- Avoid N+1 queries and unbounded result sets.
- Select only required fields where practical.
- Use pagination for collections that can grow.
- Use indexes based on query patterns and measured evidence.
- Keep schema changes backward-compatible during rolling deployments where possible.
- Do not perform expensive database operations in request paths without understanding their impact.

## 7. Security and privacy

- Apply authentication and authorization on every protected operation.
- Enforce object-level and function-level authorization.
- Use least-privilege service/database credentials.
- Protect secrets using approved secret management.
- Avoid logging credentials, tokens, payment data, or sensitive personal information.
- Apply secure file upload and download controls.
- Protect against SSRF, injection, deserialization abuse, path traversal, and resource exhaustion.
- Use secure defaults and explicit configuration validation.

## 8. Configuration and operations

- Keep environment-specific values out of source code.
- Validate required configuration at startup and fail clearly.
- Separate development, test, staging, and production settings.
- Expose health/readiness checks appropriate to deployment architecture.
- Make migrations, scheduled jobs, and workers observable and operationally safe.

## 9. Verification

- Test success, validation failure, authorization failure, dependency failure, and boundary cases.
- Test transaction rollback and concurrency behavior when relevant.
- Verify response contracts and persistence effects.
- Run unit/integration tests, static checks, and build commands.
