# API-DESIGN — HTTP, REST, GraphQL, Webhooks and Service Contracts

## Adapt to the project stage

- For a new API, identify consumers and their first use cases. Draft a small contract with example requests, responses, and failure behavior before implementing handlers.
- For an existing API, inspect callers and current schemas. Preserve established contracts and plan explicit migrations for breaking changes.

## 1. Contract-first thinking

- Define the consumer need and resource/action semantics before choosing endpoint shape.
- Follow the existing API style and versioning policy.
- Use consistent naming, casing, status codes, media types, and response envelopes.
- Keep request and response schemas explicit and documented.
- Avoid leaking internal database models directly into public contracts.
- Make breaking changes explicit and versioned according to project policy.

## 2. HTTP and REST

- Use HTTP methods according to their semantics and idempotency expectations.
- Use status codes accurately; do not return success for failed operations.
- Keep GET requests safe and free of state-changing side effects.
- Use appropriate status codes for validation, authentication, authorization, conflicts, missing resources, rate limits, and server failures.
- Use consistent error response structures with stable machine-readable codes and safe human-readable messages.
- Support pagination, filtering, sorting, and field selection consistently when needed.
- Bound page size and validate all query parameters.
- Use conditional requests or caching headers where they materially help.

## 3. Authentication and authorization

- Authenticate callers using approved mechanisms.
- Authorize every operation and every referenced object.
- Do not rely on opaque IDs as authorization.
- Apply property-level authorization to prevent mass assignment and excess data exposure.
- Scope tokens and credentials to the minimum required permissions.
- Never put access tokens or secrets in URLs.

## 4. Validation and resource protection

- Validate content type, payload size, field length, format, range, and allowed values.
- Set request and response size limits.
- Apply rate limits and abuse controls to sensitive operations.
- Protect expensive search, export, upload, and workflow endpoints from resource exhaustion.
- Validate and constrain outbound URLs to mitigate SSRF.
- Treat third-party API responses as untrusted input.

## 5. Reliability and compatibility

- Define timeout and retry expectations for clients.
- Make retryable mutations idempotent or provide idempotency keys.
- Use stable pagination semantics.
- Document consistency and eventual-consistency behavior.
- Keep old and new versions interoperable during migrations where required.
- Avoid changing the meaning of an existing field without a migration plan.

## 6. Webhooks and events

- Verify webhook signatures using the provider's recommended algorithm.
- Validate timestamp/replay windows when supported.
- Make event handling idempotent.
- Acknowledge quickly and process asynchronously when appropriate.
- Handle duplicate, delayed, reordered, and missing events.
- Store event identifiers and processing outcomes when needed.
- Do not trust event payloads merely because they arrived from a configured URL.

## 7. Documentation and testing

- Document authentication, parameters, schemas, examples, errors, pagination, limits, and versioning.
- Keep OpenAPI/GraphQL schemas synchronized with implementation.
- Test contract compatibility, authorization, validation, rate limits, idempotency, and error cases.
- Never invent a contract or claim an endpoint exists without verifying the implementation.
