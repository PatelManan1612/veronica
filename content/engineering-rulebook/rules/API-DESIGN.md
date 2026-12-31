# API-DESIGN — Interface Contract Rules

**Scope:** HTTP and service APIs, request/response contracts, schema design, versioning, pagination, errors, idempotency, webhooks, event-driven interfaces, and compatibility.

These rules define standards for designing, implementing, evolving, documenting, and verifying API contracts across protocols and technology stacks.

---

## 1. Contract and Resource Design

- Design APIs around stable business resources and operations, not internal database tables or UI screens.
- Use clear, consistent, predictable naming for paths, fields, query parameters, operations, and enums.
- Keep resource representations consistent across endpoints and versions.
- Define required, optional, nullable, and read-only fields explicitly.
- Separate public contract models from internal persistence models when coupling would expose implementation details.
- Maintain one authoritative source for the contract, such as OpenAPI, Protocol Buffers, GraphQL SDL, AsyncAPI, JSON Schema, or an equivalent schema.
- Keep implementation, generated clients, tests, and documentation aligned with the authoritative contract.
- Do not expose internal IDs, flags, implementation details, or fields clients do not need.
- Define ownership of fields and identify which values are client-controlled versus server-controlled.
- Specify how unknown fields and unknown enum values are handled.
- Use stable identifiers and consistent representations for dates, timestamps, currencies, and numeric values.
- Document assumptions that affect client behavior.

**Project-stage adaptation:**

- For a new API, establish naming, error, pagination, authentication, and versioning conventions before adding many operations.
- For an existing API, preserve established contracts and evolve them additively unless a breaking change is explicitly approved.
- For internal APIs, still define clear contracts; internal consumers can become long-lived dependencies.
- For public APIs, consider SDK generation, external consumer compatibility, deprecation communication, and support windows from the beginning.

## 2. Protocol and Communication Semantics

- Select a communication protocol that fits the use case, consumers, operational environment, and compatibility requirements.
- Follow the semantics of the selected protocol rather than forcing one protocol's conventions onto another.

**HTTP APIs:**

- Use HTTP methods according to their semantics:
  - `GET` and `HEAD` for safe retrieval.
  - `POST` for creation or operations that do not naturally fit other methods.
  - `PUT` for full replacement.
  - `PATCH` for partial updates with explicitly defined patch semantics.
  - `DELETE` for removal.
- Do not use `GET` for state-changing operations.
- Use appropriate status codes consistently, including `200`, `201`, `202`, `204`, `400`, `401`, `403`, `404`, `409`, `412`, `422`, `429`, and relevant `5xx` responses.
- Use `201 Created` with a resource identifier or `Location` header when a resource is created.
- Use `202 Accepted` for work accepted for asynchronous processing.
- Make `GET`, `HEAD`, `PUT`, and `DELETE` idempotent according to HTTP semantics.
- Document retry and duplicate-handling behavior for operations whose effects may be repeated.
- Support conditional requests such as `ETag`, `If-Match`, and `If-None-Match` where concurrency control or caching matters.

**RPC and service APIs:**

- Define service boundaries, operation names, request types, response types, and error behavior explicitly.
- Document deadlines, cancellation, metadata, authentication, and retry behavior.
- Use typed contracts and schema evolution rules where supported.
- Avoid leaking internal service implementation details into public interfaces.

**GraphQL APIs:**

- Define clear schema types, fields, inputs, mutations, and nullability.
- Distinguish query operations from mutations.
- Define authorization at the appropriate object and field boundaries.
- Consider pagination, query complexity, depth limits, and resource consumption.
- Document schema deprecation and field-removal policies.

**Event-driven APIs:**

- Define event names, payload schemas, event identity, timestamps, and producer ownership.
- Document delivery guarantees, ordering, duplicate handling, and replay behavior.
- Distinguish commands, events, and notifications.
- Treat event schemas as long-lived contracts.

## 3. Requests, Validation, and Responses

- Validate all input at the contract boundary.
- For HTTP, validate path parameters, query parameters, headers, body, content type, and payload size.
- For other protocols, validate messages against the declared schema and protocol constraints.
- Reject unknown or unsupported fields and values according to project policy.
- Do not silently coerce ambiguous input.
- Define required fields, optional fields, nullability, defaults, constraints, and accepted formats.
- Use consistent response envelopes or consistent resource responses; do not mix styles within the same API without a documented reason.
- Return only fields required by consumers.
- Avoid over-fetching and accidental sensitive-data exposure.
- Use standard representations for common types:
  - RFC 3339 timestamps.
  - Explicit time zones.
  - ISO 4217 currency codes.
  - Stable identifiers.
  - Documented numeric precision and units.
- Define empty, missing, and null behavior separately.
- Specify how partial responses and unknown response fields are handled.
- Document content negotiation and supported media types where applicable.

## 4. Pagination, Filtering, and Sorting

- Paginate every endpoint or operation that can return an unbounded or growing collection.
- Choose a pagination strategy based on collection size, consistency requirements, and access patterns.
- Use limit/offset with documented defaults and maximums where suitable.
- Prefer cursor/keyset pagination for large or frequently changing datasets where offset pagination becomes inefficient or inconsistent.
- Document ordering guarantees and tie-breaker behavior.
- Validate pagination, filter, and sort parameters against allowlists.
- Never accept arbitrary SQL, field paths, or executable expressions from clients.
- Keep filtering and sorting behavior deterministic and documented.
- Return appropriate pagination metadata, such as next cursors, continuation links, or page information.
- Include total counts only when they are required and operationally reasonable.
- Ensure caching behavior accounts for parameters that change the result set.
- Document whether items can move between pages as underlying data changes.

## 5. Errors and Problem Details

- Return a consistent machine-readable error format.
- Use stable error codes, safe human-readable messages, and actionable field-level details where appropriate.
- Distinguish client errors from server errors.
- Never return `500` for ordinary validation failures.
- Do not expose stack traces, SQL, secrets, internal hostnames, or implementation details.
- Include a correlation or request ID where operationally useful.
- Document retryable and non-retryable errors.
- Define rate-limit responses and `Retry-After` behavior.
- Distinguish authentication failures from authorization failures.
- Use protocol-appropriate error representations:
  - HTTP: consistent error envelopes or RFC 9457 Problem Details.
  - GraphQL: structured errors and appropriate extension fields.
  - gRPC: standard status codes and structured error details where supported.
  - Messaging: documented rejection, retry, dead-letter, and failure behavior.
- Avoid requiring clients to parse human-readable messages to determine program behavior.

## 6. Versioning and Compatibility

- Choose a versioning strategy appropriate to the protocol and platform.
- Apply the selected strategy consistently.
- Treat additive changes as compatible only when existing consumers can safely tolerate them.
- Treat changes to field meaning, type, nullability, defaults, validation, ordering, or error semantics as potentially breaking.
- Treat new enum values carefully because strict clients may reject unknown values.
- Avoid removing or renaming fields without an explicit migration plan.
- Provide deprecation notices, migration guidance, and a support window before removing behavior.
- Keep old and new versions behaviorally isolated where required.
- Maintain compatibility for generated clients, SDKs, and schema consumers.
- Use schema compatibility checks in CI when supported.
- Document rollout, migration, and rollback strategies.

## 7. Security, Reliability, and Operations

- Require authentication and authorization for protected resources.
- Enforce object-level and operation-level authorization.
- Never assume that possession of an identifier grants access to a resource.
- Apply rate limits, payload-size limits, and timeouts appropriate to the workload and risk.
- Protect against injection, mass assignment, SSRF through user-controlled URLs, and insecure direct object references.
- Do not expose secrets or sensitive data through responses, errors, logs, or schema descriptions.
- Design retryable operations to tolerate repeated delivery.
- Use idempotency keys or natural idempotency for unsafe operations where needed.
- Define timeout, retry, backoff, and circuit-breaking behavior for service-to-service communication.
- For webhooks:
  - Verify signatures using the provider's documented scheme.
  - Validate payloads and event identifiers.
  - Handle duplicate and out-of-order events.
  - Acknowledge quickly after durable acceptance.
  - Process expensive work asynchronously where appropriate.
- For event-driven contracts:
  - Define delivery and ordering guarantees.
  - Provide deduplication and replay strategies.
  - Handle poison messages and dead-letter behavior.
- Log contract-relevant events without exposing sensitive data.
- Monitor latency, traffic, error rates, saturation, retry rates, and compatibility indicators.

## 8. Documentation and Discoverability

- Maintain an authoritative and accessible contract definition.
- Document operations, fields, constraints, examples, and error behavior.
- Include authentication, authorization, rate limits, and relevant operational requirements.
- Provide representative success and failure examples.
- Document pagination, filtering, sorting, and idempotency behavior.
- Document versioning, deprecation, and migration procedures.
- Keep generated documentation aligned with the source contract.
- Avoid examples containing real credentials, personal data, or production secrets.
- Identify undocumented behavior rather than allowing it to become an accidental contract.

## 9. Verification and Testing

- Test contract examples against schemas and implementation.
- Verify successful and unsuccessful request/response behavior.
- Test authentication, authorization, validation, not-found, conflict, rate-limit, and server-failure cases.
- Verify pagination boundaries, filtering, sorting, and ordering.
- Test idempotency, duplicate delivery, retries, and concurrent updates where applicable.
- Validate schema and contract definitions.
- Run backward-compatibility checks where supported.
- Test consumer/provider compatibility when multiple services or clients are involved.
- Verify webhook signature handling and event deduplication.
- Confirm generated SDKs and documentation match the authoritative contract.
- Run relevant tests in CI before releasing contract changes.

---

## Final API Quality Checklist

Before considering API work complete, verify:

- [ ] The contract is explicit, consistent, and aligned with implementation.
- [ ] Resources, operations, fields, and naming are predictable.
- [ ] The selected protocol's semantics are respected.
- [ ] HTTP methods and status codes are appropriate where HTTP is used.
- [ ] Required, optional, nullable, and server-owned fields are defined.
- [ ] Inputs are validated and outputs exclude sensitive or unnecessary fields.
- [ ] Pagination, filtering, and sorting are bounded and deterministic.
- [ ] Errors use stable machine-readable codes and safe messages.
- [ ] Idempotency, retries, and duplicate delivery are handled where relevant.
- [ ] Compatibility impact, versioning, and deprecation are addressed.
- [ ] Authentication, authorization, rate limits, and payload limits are enforced.
- [ ] Webhooks and events handle signatures, duplicates, and ordering where applicable.
- [ ] Contract tests and compatibility checks were executed.
- [ ] Documentation and examples match actual behavior.
