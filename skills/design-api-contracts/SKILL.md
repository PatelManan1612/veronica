---
name: design-api-contracts
description: "Designs, documents, implements, and evolves API contracts across HTTP, REST, GraphQL, gRPC, RPC, webhooks, and event-driven systems. Use when creating endpoints, defining schemas, changing request or response structures, establishing pagination or error conventions, implementing idempotency, or planning API compatibility and versioning."
---

# Design API Contracts

## Objective

Produce clear, consistent, secure, compatible, and verifiable API contracts that consumers can implement safely and service owners can maintain reliably.

This skill guides API contract design across protocols, programming languages, frameworks, and service architectures.

It must use the applicable engineering rulebooks as authoritative standards.

## Workflow

### 1. Understand Consumers and Operations

- Identify every intended consumer:
  - Web and mobile applications.
  - Public API clients and SDKs.
  - Internal services and microservices.
  - Third-party integrations.
  - Webhook providers and receivers.
  - Event producers and consumers.
- Identify the business capabilities and operations being exposed.
- Define resource ownership and trust boundaries.
- Identify required inputs, outputs, side effects, and failure cases.
- Determine which fields are client-controlled and which are server-controlled.
- Identify authentication, authorization, and data-access requirements.
- Understand latency, throughput, payload, pagination, and availability requirements.
- Identify existing consumers and compatibility constraints.
- Clarify retry, idempotency, concurrency, and delivery requirements.

### 2. Inspect Existing Contracts and Architecture

For an existing API, inspect:

- Routes, controllers, handlers, resolvers, and service definitions.
- Request and response schemas, serializers, and validators.
- Existing OpenAPI, GraphQL SDL, Protocol Buffers, AsyncAPI, or equivalent definitions.
- Current naming, error, status-code, and pagination conventions.
- Authentication and authorization mechanisms.
- Client usage, generated SDKs, and external integrations.
- Contract, integration, and compatibility tests.
- Documentation, versioning, and deprecation practices.
- Release, deployment, and migration constraints.

For a new API:

- Identify the appropriate protocol and communication style.
- Establish resource naming, schema, error, pagination, authentication, and versioning conventions.
- Identify the authoritative contract definition.
- Define how the contract will be validated and kept synchronized with implementation.

Follow established project conventions unless there is a clear reason to change them.

### 3. Design the Contract

- Model stable business resources and operations.
- Select appropriate protocol semantics.
- Define operation names, paths, methods, messages, or fields.
- Define request and response schemas.
- Specify required, optional, nullable, read-only, and server-owned fields.
- Define validation rules, defaults, constraints, and accepted formats.
- Define unknown-field and unknown-enum handling.
- Specify pagination, filtering, sorting, and ordering guarantees.
- Define success responses and machine-readable error behavior.
- Specify authentication and authorization expectations.
- Define retry, idempotency, timeout, and concurrency semantics.
- Define webhook or event delivery behavior where relevant.
- Include representative request, response, and error examples.

### 4. Review Safety and Compatibility

- Check authentication, authorization, and object-level access requirements.
- Verify that sensitive and internal fields are not exposed.
- Assess the impact on existing consumers.
- Identify breaking changes and potential strict-client incompatibilities.
- Review enum, nullability, default, and field-semantic changes.
- Consider duplicate delivery, retries, timeouts, concurrency, and rate limits.
- Define versioning and deprecation requirements.
- Document migration, rollout, and rollback procedures.
- Review schema compatibility and generated-client implications.

### 5. Define and Maintain the Contract Source

- Use the project's authoritative schema or contract definition.
- Keep implementation aligned with the contract.
- Generate types, SDKs, validators, or documentation from the source where appropriate.
- Avoid maintaining multiple conflicting definitions.
- Keep examples and documentation synchronized.
- Ensure contract changes are reviewable and version-controlled.

### 6. Verify the Contract

- Validate schemas and contract definitions.
- Test representative successful and unsuccessful operations.
- Verify validation, authentication, authorization, and error behavior.
- Test pagination, filtering, sorting, and ordering guarantees.
- Test idempotency, duplicate delivery, and concurrency where relevant.
- Run backward-compatibility checks.
- Verify provider and consumer expectations.
- Confirm generated clients and documentation match actual behavior.
- Run relevant contract, integration, and regression tests.

### 7. Report

Provide:

- A summary of the designed or modified contract.
- Protocol, resource, and operation details.
- Request and response examples.
- Validation and error behavior.
- Authentication and authorization requirements.
- Pagination and idempotency behavior where relevant.
- Compatibility and versioning impact.
- Verification evidence.
- Open decisions, migration risks, and remaining limitations.

## Required Rules

Load these rulebook files before applying this workflow (`get_rule`, or `get_master_rules` for `MASTER.md`):

- `MASTER.md`
- `rules/API-DESIGN.md`
- `rules/SECURITY.md`

Load additional rulebooks when the task crosses into other engineering areas.

Examples:

- Backend implementation: `rules/BACKEND.md`.
- Frontend or client integration: `rules/FRONTEND.md`.
- Data modeling and persistence: applicable data-modeling rules.
- Performance and scalability: `rules/PERFORMANCE.md`.
- Automated testing: applicable testing rules.

## References

Read [references/example.md](references/example.md) when practical contract-design scenarios, protocol-specific guidance, schema examples, or verification approaches would help apply this workflow.

The examples are guidance, not mandatory templates. Adapt them to the actual project architecture, protocol, programming language, framework, consumers, and compatibility requirements.

Use only the technologies and references relevant to the current task. Do not assume that every listed protocol, specification, library, or tool is installed or required.