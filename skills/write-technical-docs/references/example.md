# Technical Documentation — Practical Examples and Reference Guide

This document provides practical scenarios, document structures, reusable templates, and external references for technical documentation.

These examples are guidance, not fixed templates. Adapt them to the actual project, audience, architecture, technology stack, and operational requirements.

---

# Part 1 — Practical Examples

## 1. README for a Software Service

### Scenario

A team maintains a backend service that other developers need to run locally.

### Recommended structure

```markdown
# Payment Service

## Overview

Briefly explain the service purpose and responsibilities.

## Features

- Payment creation
- Payment status tracking
- Refund processing
- Payment provider integration

## Prerequisites

- Supported runtime version
- Package manager
- Database
- Required external services

## Installation

Explain how to install dependencies.

## Configuration

Document required environment variable names and descriptions.

## Development

Explain how to start the service locally.

## Testing

Document test and validation commands.

## API Documentation

Link to the API reference.

## Deployment

Link to deployment documentation.

## Troubleshooting

Document common setup and runtime issues.

## Ownership

Identify the responsible team.
```

### Verification

- Start from a fresh clone.
- Follow the setup instructions in order.
- Confirm that prerequisites are sufficient.
- Execute the documented commands.
- Confirm that configuration names match the implementation.
- Verify linked documentation.

### Common mistake

Documenting commands from memory without checking the project's actual package scripts or build configuration.

---

## 2. Environment Variable Reference

### Scenario

A service requires database, authentication, and external API configuration.

### Example

| Variable          | Required | Type   | Description                   |
| ----------------- | -------- | ------ | ----------------------------- |
| `APP_ENV`         | Yes      | String | Application environment       |
| `PORT`            | No       | Number | HTTP server port              |
| `DATABASE_URL`    | Yes      | String | Database connection reference |
| `JWT_SECRET`      | Yes      | Secret | Token signing secret          |
| `PAYMENT_API_URL` | Yes      | URL    | Payment provider endpoint     |
| `LOG_LEVEL`       | No       | String | Logging verbosity             |

### Documentation rules

- Match names to actual configuration validation.
- Document defaults accurately.
- Explain valid values.
- Distinguish secrets from ordinary configuration.
- Never publish actual secret values.
- Explain which environments require each variable.
- Document whether a change requires restart or redeployment.

### Example placeholder

```env
APP_ENV=development
PORT=3000
DATABASE_URL=<your-local-database-connection>
JWT_SECRET=<your-local-secret>
LOG_LEVEL=debug
```

The values above are illustrative. They must not be presented as verified project defaults.

---

## 3. API Endpoint Documentation

### Scenario

An application exposes an endpoint for retrieving an order.

### Example documentation

```markdown
# Get Order

Retrieves an order using its identifier.

## Request

GET /api/v1/orders/{orderId}

## Authentication

Requires an authenticated user with permission to access the order.

## Path Parameters

| Parameter | Type   | Required | Description      |
| --------- | ------ | -------- | ---------------- |
| orderId   | String | Yes      | Order identifier |

## Successful Response

HTTP 200

{
"id": "order_123",
"status": "processing",
"total": 1250.00,
"currency": "INR"
}

## Possible Errors

| Status | Meaning                 |
| ------ | ----------------------- |
| 400    | Invalid request         |
| 401    | Authentication required |
| 403    | Insufficient permission |
| 404    | Order not found         |
| 500    | Unexpected server error |
```

### Verification

Confirm:

- The route exists.
- The HTTP method is correct.
- The path parameter matches implementation.
- The authorization requirement is accurate.
- The response fields and types match the actual contract.
- Every documented error is possible under the implementation.

Do not assume every API returns the same error format.

---

## 4. Runbook for a Production Alert

### Scenario

Alert: Checkout API server error rate exceeds the defined threshold.

### Runbook example

```markdown
# Runbook: Checkout API Elevated Error Rate

## Purpose

Investigate and recover from elevated checkout API errors.

## Trigger

The checkout error-rate alert fires.

## Impact

Users may be unable to complete checkout.

## Prerequisites

- Authorized production access.
- Monitoring dashboard access.
- Log and trace access.
- Deployment history access.

## Initial Checks

1. Confirm the alert is still active.
2. Review error-rate trends.
3. Check recent deployments.
4. Inspect application logs.
5. Review database and dependency health.
6. Identify whether the issue affects all users or a subset.

## Safe Remediation

Possible actions, subject to incident approval:

- Disable an affected feature flag.
- Roll back a confirmed faulty release.
- Restore an unhealthy dependency.
- Scale capacity when resource saturation is confirmed.

## Stop Conditions

Stop and escalate if:

- Data corruption is suspected.
- A rollback may cause incompatible database behavior.
- The issue affects financial correctness.
- The required permission is unavailable.
- The remediation procedure does not match the current system.

## Recovery Verification

- Error rate returns to the accepted range.
- Checkout requests succeed.
- No new critical errors appear.
- Monitoring remains stable.

## Escalation

Contact the designated service owner and incident lead.

## Evidence

Record incident timestamps, affected components, actions, and outcomes.
```

### Important

The runbook must not invent dashboard names, production commands, thresholds, or escalation contacts.

Replace generic descriptions with verified project-specific details before operational use.

---

## 5. Architecture Decision Record (ADR)

### Scenario

A project needs to select a pagination strategy for a large order listing.

### Example

```markdown
# ADR-004: Use Cursor-Based Pagination for Orders

## Status

Accepted

## Date

2026-12-31

## Context

The order listing is expected to grow substantially.

Offset pagination can become expensive for large offsets and may produce inconsistent results when records are inserted or deleted during navigation.

## Decision Drivers

- Stable pagination behavior.
- Performance on large datasets.
- Predictable ordering.
- Compatibility with API consumers.

## Options Considered

1. Offset-based pagination.
2. Cursor-based pagination.
3. Keyset pagination.

## Decision

Use cursor-based pagination backed by a stable ordering.

The ordering must include a unique tie-breaker, such as:

- created_at
- id

The actual cursor representation must follow the database and API contract.

## Consequences

### Benefits

- Better behavior for large datasets.
- More stable traversal when records change.
- Avoids scanning large offsets in suitable implementations.

### Trade-offs

- Arbitrary page-number navigation is not naturally supported.
- Cursor validation and encoding must be implemented.
- Ordering fields must be stable and indexed appropriately.

## Related Decisions

Link related API and database ADRs.
```

### Verification

- Confirm the current pagination implementation.
- Confirm ordering fields are deterministic.
- Check index support.
- Confirm the API response contract.
- Validate the selected strategy against expected data volume.

An ADR documents the decision and its reasoning. It should not be treated as a replacement for implementation documentation.

---

## 6. Developer Onboarding Guide

### Scenario

A new developer joins a project and needs a working local environment.

### Recommended structure

```markdown
# Developer Onboarding

## Welcome

Explain the project's purpose and team responsibilities.

## Access Requirements

Document required repository and service access.

## Development Environment

List supported operating systems and tool versions.

## Initial Setup

1. Clone the repository.
2. Install dependencies.
3. Configure local environment variables.
4. Start required dependencies.
5. Initialize local data if needed.
6. Start the application.

## Project Structure

Explain important modules and boundaries.

## Development Workflow

Explain branching, code review, and local validation.

## Testing

Document unit, integration, and other relevant test commands.

## Debugging

Explain logging, debugging, and common local issues.

## Architecture

Link to architecture documents and ADRs.

## Support

Identify the responsible team or support channel.
```

### Verification

Ask a developer unfamiliar with the project to follow the guide.

Observe where they need additional explanation or undocumented access.

---

## 7. Changelog and Release Notes

### Scenario

A new version introduces functionality and changes an API contract.

### Example

```markdown
# Changelog

## [2.4.0] - 2026-12-31

### Added

- Added filtering by order status.
- Added a new order export capability.

### Changed

- Improved order listing performance.

### Fixed

- Fixed an issue where duplicate webhook deliveries could trigger repeated processing.

### Deprecated

- Deprecated the legacy order export endpoint.

### Breaking Changes

- The legacy export endpoint is scheduled for removal in a future major release.

### Migration Notes

- Update integrations to use the replacement export endpoint.
- Verify webhook idempotency behavior before upgrading.

### Known Issues

- Document any verified limitations.
```

### Verification

- Compare release notes with merged changes.
- Confirm version and release date.
- Identify breaking changes.
- Include migration instructions where needed.
- Avoid describing internal changes as user-visible features without a reason.

---

## 8. SDK and Library Documentation

### Scenario

A reusable package supports several configuration options and public methods.

### Recommended structure

```markdown
# Package Name

## Overview

Explain the package purpose and supported use cases.

## Installation

Document supported package managers and versions.

## Requirements

Document supported runtimes and platforms.

## Quick Start

Provide a minimal verified example.

## Configuration

Document all public configuration options.

## API Reference

Document public classes, methods, functions, and types.

## Error Handling

Explain possible errors and recovery behavior.

## Compatibility

Document supported runtime and dependency versions.

## Examples

Provide common integration scenarios.

## Migration Guide

Explain breaking changes between versions.

## Contributing

Link to development and contribution instructions.
```

### Additional considerations

- Document public APIs rather than undocumented internals.
- Explain default behavior.
- Include type information where relevant.
- Keep examples compatible with the published package version.
- Distinguish stable APIs from experimental functionality.
- Explain deprecations and migration paths.

---

## 9. Webhook Integration Documentation

### Scenario

A service receives events from an external provider.

### Required topics

- Event source.
- Supported event types.
- Endpoint configuration.
- Signature verification.
- Request schema.
- Retry behavior.
- Duplicate delivery behavior.
- Idempotency requirements.
- Timeout expectations.
- Failure handling.
- Event ordering guarantees, if any.
- Testing and troubleshooting.

### Example structure

```markdown
# Webhook Integration

## Overview

Explain which events are received and why.

## Configuration

Explain how the provider is configured.

## Security

Document signature verification and secret rotation.

## Supported Events

List event names and their payload contracts.

## Processing Flow

Explain validation, persistence, and processing.

## Retry and Delivery Behavior

Document provider-specific retry semantics.

## Idempotency

Explain how duplicate deliveries are handled.

## Troubleshooting

Explain common failure scenarios and investigation steps.
```

### Important

Do not assume webhook providers guarantee exactly-once delivery or event ordering.

Document only guarantees supported by the provider and actual implementation.

---

## 10. Database Schema Documentation

### Scenario

A system has multiple related tables and developers need to understand data ownership.

### Example

```markdown
# Order Data Model

## Overview

The order domain stores customer purchases and their associated items.

## Entities

### orders

| Field        | Type      | Description         |
| ------------ | --------- | ------------------- |
| id           | UUID      | Primary identifier  |
| customer_id  | UUID      | Customer reference  |
| status       | String    | Current order state |
| total_amount | Decimal   | Order total         |
| created_at   | Timestamp | Creation time       |

### order_items

| Field      | Type    | Description        |
| ---------- | ------- | ------------------ |
| id         | UUID    | Primary identifier |
| order_id   | UUID    | Parent order       |
| product_id | UUID    | Product reference  |
| quantity   | Integer | Purchased quantity |

## Relationships

- One order can contain multiple order items.
- Each order item belongs to one order.
- Customer ownership is defined by the order record.

## Constraints

Document actual uniqueness, foreign-key, and validation rules.

## Indexes

Explain important indexes and the query patterns they support.

## Migrations

Link to the canonical migration history.
```

### Verification

- Inspect the actual schema and migrations.
- Confirm data types and constraints.
- Confirm relationships and delete behavior.
- Do not document ORM-level assumptions as database guarantees.

---

## 11. Configuration and CLI Reference

### Scenario

A command-line tool supports multiple commands and options.

### Recommended structure

```markdown
# CLI Reference

## Global Options

| Option    | Description  | Default |
| --------- | ------------ | ------- |
| --help    | Show help    | N/A     |
| --version | Show version | N/A     |

## Commands

### init

Initializes a new project.

Document arguments, options, and expected output.

### build

Builds the project.

Document supported options and generated artifacts.

### deploy

Deploys an approved build.

Document prerequisites, permissions, and environment constraints.

## Exit Codes

Document supported exit codes and their meaning.

## Examples

Provide verified examples for common workflows.
```

### Verification

Use the actual CLI help output and implementation as the source of truth.

Do not invent options or exit codes.

---

## 12. Troubleshooting Guide

### Scenario

Developers frequently encounter a database connection failure during local setup.

### Recommended structure

```markdown
# Troubleshooting: Database Connection Failure

## Symptoms

- Application cannot establish a database connection.
- Startup fails with a connection error.

## Possible Causes

- Database service is unavailable.
- Incorrect connection configuration.
- Invalid credentials.
- Network connectivity failure.
- Unsupported database version.

## Diagnostic Steps

1. Confirm the database service is running.
2. Check the configured host and port.
3. Verify the database name.
4. Confirm credentials are available and valid.
5. Review the application's connection logs.

## Resolution

Follow the appropriate recovery steps for the identified cause.

## Escalation

Contact the database owner if access or infrastructure is unavailable.
```

### Verification

Do not list speculative causes as confirmed root causes.

Separate likely causes from verified findings.

---

## 13. Documentation for Generated APIs and Schemas

### Scenario

An application generates documentation from source schemas.

Examples include:

- OpenAPI specifications.
- GraphQL schemas.
- Protocol Buffer definitions.
- JSON Schema.
- Database schema documentation.
- Typed SDK references.

### Recommended process

1. Identify the canonical schema or specification.
2. Understand how documentation is generated.
3. Inspect the generated output.
4. Update the canonical source rather than manually editing generated output.
5. Regenerate documentation.
6. Validate the generated result.
7. Include the generation process in contributor documentation.

### Important

Generated documentation is only as accurate as its source and generation process.

Document how to regenerate it and identify generated files clearly.

---

## 14. Security and Restricted Operational Documentation

### Scenario

An internal runbook contains production recovery instructions.

### Documentation requirements

- Identify the intended audience.
- Use an approved access-controlled location.
- Document required permissions.
- Avoid embedding credentials.
- Use references to approved secret-management systems.
- Explain destructive operations.
- Include stop conditions.
- Document escalation and approval requirements.
- Include verification after sensitive actions.

### Example

Instead of documenting an actual production credential:

```text
Retrieve the database credential from the approved secrets manager
using the authorized production access role.
```

Never include the credential itself.

---

# Part 2 — Reusable Documentation Templates

These templates are starting points. Remove irrelevant sections and adapt them to the actual system.

## 15. README Template

```markdown
# Project Name

## Overview

Describe the project and its purpose.

## Features

List major capabilities.

## Prerequisites

List supported runtimes, tools, and dependencies.

## Installation

Document installation steps.

## Configuration

Document required environment variables and configuration.

## Development

Document local execution commands.

## Testing

Document test and validation commands.

## Build

Document build instructions.

## Deployment

Link to deployment documentation.

## Project Structure

Explain important modules when useful.

## Troubleshooting

Document common issues.

## References

Link to architecture, API, and operational documentation.

## Ownership

Identify the responsible team.
```

## 16. ADR Template

```markdown
# ADR-NNN: Decision Title

## Status

Proposed | Accepted | Deprecated | Superseded

## Date

YYYY-MM-DD

## Context

Describe the problem and why a decision is needed.

## Decision Drivers

List important constraints and requirements.

## Options Considered

Describe realistic alternatives.

## Decision

State the selected approach and its boundaries.

## Consequences

### Benefits

List expected advantages.

### Trade-offs

List costs, limitations, and risks.

## Related Decisions

Link related ADRs.
```

## 17. Runbook Template

```markdown
# Runbook: Operational Scenario

## Purpose

Describe the operational problem this runbook addresses.

## Trigger

Describe the alert, symptom, or event.

## Impact

Describe possible user and business impact.

## Ownership

Identify the responsible service or team.

## Prerequisites

List permissions, tools, and access requirements.

## Diagnostic Checks

List safe investigation steps.

## Remediation

Document approved actions in order.

## Stop Conditions

Explain when the operator must stop.

## Escalation

Identify the escalation path.

## Rollback and Recovery

Explain recovery options and risks.

## Verification

Explain how to confirm recovery.

## Evidence

Document what must be recorded.

## Review Information

Owner, last-reviewed date, and next review date.
```

## 18. API Endpoint Template

```markdown
# Endpoint Name

## Overview

Describe the endpoint purpose.

## Request

HTTP_METHOD /path

## Authentication

Document authentication and authorization requirements.

## Parameters

Document path, query, and header parameters.

## Request Body

Document the request schema.

## Successful Response

Document status and response schema.

## Errors

Document possible error responses.

## Example

Provide a verified request and response.

## Notes

Document rate limits, idempotency, pagination, and compatibility.

## Versioning

Document applicable API version and deprecation information.
```

## 19. How-To Guide Template

```markdown
# How to Complete a Task

## Goal

Describe the expected outcome.

## Prerequisites

List requirements and permissions.

## Steps

1. First action.
2. Second action.
3. Third action.

## Expected Result

Explain how success is identified.

## Troubleshooting

Document common failures.

## Cleanup

Document cleanup or rollback when needed.

## Related Documentation

Link related references.
```

## 20. Release Notes Template

```markdown
# Release X.Y.Z

**Release date:** YYYY-MM-DD

## Highlights

Summarize important user-visible changes.

## Added

List new capabilities.

## Changed

List modified behavior.

## Fixed

List resolved issues.

## Deprecated

List functionality scheduled for removal.

## Removed

List removed functionality.

## Security

Document relevant security changes without exposing sensitive details.

## Breaking Changes

Explain compatibility impact.

## Migration Instructions

Document required upgrade steps.

## Known Issues

List verified outstanding limitations.
```

## 21. Documentation Review Report

```markdown
# Documentation Review

## Scope

List reviewed documents and components.

## Findings

### Accurate

List verified information.

### Outdated

List incorrect or stale information.

### Missing

List important documentation gaps.

### Duplicated

List competing or redundant documentation.

## Changes Made

Summarize updates.

## Verification

List commands, examples, links, and procedures tested.

## Unverified Areas

Explain what could not be verified.

## Recommendations

List remaining improvements.
```

---

# Part 3 — Further Reading

The following resources cover documentation standards, API specifications, architecture diagrams, documentation tooling, and technical writing across different ecosystems.

Choose resources according to the project's actual technology stack and documentation requirements. Do not assume every tool or standard applies to every project.

## 22. Technical Writing and Documentation Principles

- [Google Technical Writing Courses](https://developers.google.com/tech-writing)
- [Diátaxis Documentation Framework](https://diataxis.fr/)
- [Write the Docs Guide](https://www.writethedocs.org/guide/)
- [The Documentation System](https://documentation.divio.com/)
- [Microsoft Writing Style Guide](https://learn.microsoft.com/en-us/style-guide/welcome/)
- [Red Hat Documentation Guidelines](https://redhat-documentation.github.io/)
- [Write the Docs Community](https://www.writethedocs.org/)

## 23. API Documentation and Interface Specifications

### OpenAPI and REST

- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)
- [Swagger Documentation](https://swagger.io/docs/)
- [Redocly Documentation](https://redocly.com/docs/)
- [Stoplight Documentation](https://docs.stoplight.io/)
- [Postman API Documentation](https://learning.postman.com/docs/publishing-your-api/documenting-your-api/)

### GraphQL

- [GraphQL Documentation](https://graphql.org/learn/)
- [Apollo Documentation](https://www.apollographql.com/docs/)
- [GraphQL Schema Documentation](https://graphql.org/learn/schema/)

### Event-Driven APIs

- [AsyncAPI Specification](https://www.asyncapi.com/docs/reference/specification/latest)
- [CloudEvents Specification](https://cloudevents.io/)

### RPC and Serialization

- [Protocol Buffers Documentation](https://protobuf.dev/)
- [gRPC Documentation](https://grpc.io/docs/)

## 24. Architecture Documentation and Diagrams

- [C4 Model](https://c4model.com/)
- [Structurizr Documentation](https://docs.structurizr.com/)
- [Mermaid Documentation](https://mermaid.js.org/)
- [PlantUML Documentation](https://plantuml.com/)
- [Graphviz Documentation](https://graphviz.org/documentation/)
- [Architecture Decision Records](https://adr.github.io/)
- [Michael Nygard's ADR Format](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)

## 25. Documentation Platforms and Static Site Generators

### General

- [Docusaurus](https://docusaurus.io/docs)
- [MkDocs](https://www.mkdocs.org/)
- [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/)
- [VitePress](https://vitepress.dev/)
- [VuePress](https://vuepress.vuejs.org/)
- [Astro Starlight](https://starlight.astro.build/)
- [Sphinx](https://www.sphinx-doc.org/)

### API and Developer Portals

- [Redocly](https://redocly.com/)
- [Mintlify](https://mintlify.com/docs)
- [ReadMe](https://docs.readme.com/)
- [Stoplight](https://stoplight.io/)

## 26. Documentation Tooling by Ecosystem

### JavaScript and TypeScript

- [TypeDoc](https://typedoc.org/)
- [JSDoc](https://jsdoc.app/)
- [TSDoc](https://tsdoc.org/)
- [ESLint](https://eslint.org/)
- [Prettier](https://prettier.io/)

### Python

- [Sphinx](https://www.sphinx-doc.org/)
- [MkDocs](https://www.mkdocs.org/)
- [MkDocs Material](https://squidfunk.github.io/mkdocs-material/)
- [pdoc](https://pdoc.dev/)
- [Pydoc](https://docs.python.org/3/library/pydoc.html)

### Java and JVM

- [Javadoc](https://docs.oracle.com/en/java/javase/21/javadoc/)
- [Dokka](https://kotlinlang.org/docs/dokka-introduction.html)
- [Spring REST Docs](https://docs.spring.io/spring-restdocs/docs/current/reference/htmlsingle/)

### .NET and C#

- [DocFX](https://dotnet.github.io/docfx/)
- [Microsoft XML Documentation Comments](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/xmldoc/)
- [Sandcastle](https://github.com/EWSoftware/SHFB)

### PHP

- [phpDocumentor](https://docs.phpdoc.org/)
- [PHP Manual](https://www.php.net/manual/en/)

### Ruby

- [YARD](https://yardoc.org/)
- [RDoc](https://ruby.github.io/rdoc/)

### Go

- [Go Documentation](https://go.dev/doc/)
- [Go Packages](https://pkg.go.dev/)

### Rust

- [Rustdoc Book](https://doc.rust-lang.org/rustdoc/)
- [docs.rs](https://docs.rs/)

### Swift and Apple Platforms

- [Swift-DocC](https://www.swift.org/documentation/docc/)
- [Apple Developer Documentation](https://developer.apple.com/documentation/)

### Android

- [Android Developer Documentation](https://developer.android.com/docs)
- [Kotlin Documentation](https://kotlinlang.org/docs/home.html)

### Flutter and Dart

- [Dart Documentation](https://dart.dev/guides)
- [Dart API Documentation](https://api.dart.dev/)
- [Flutter Documentation](https://docs.flutter.dev/)

## 27. Documentation Quality and Validation

- [Vale — Prose Linter](https://vale.sh/)
- [markdownlint](https://github.com/DavidAnson/markdownlint)
- [Lychee — Link Checker](https://lychee.cli.rs/)
- [Linkinator](https://github.com/JustinBeckwith/linkinator)
- [textlint](https://textlint.org/)
- [LanguageTool](https://languagetool.org/)

## 28. Accessibility and Content Usability

- [W3C Web Accessibility Initiative](https://www.w3.org/WAI/)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [GOV.UK Content Design](https://www.gov.uk/guidance/content-design)

---

# Part 4 — Choosing the Right References

## 29. Select References Based on the Actual Project

Do not load every documentation resource for every task.

Choose references according to the documentation being produced.

| Documentation task       | Relevant references                              |
| ------------------------ | ------------------------------------------------ |
| Project README           | Technical writing and project conventions        |
| API reference            | OpenAPI, AsyncAPI, GraphQL, or RPC specification |
| Architecture document    | C4, Mermaid, PlantUML, or Structurizr            |
| ADR                      | ADR format and architecture decision guidance    |
| Runbook                  | Operational procedures and incident management   |
| SDK documentation        | Language-specific documentation generator        |
| Documentation website    | Docusaurus, MkDocs, VitePress, or equivalent     |
| Documentation validation | Markdown linting, link checking, prose linting   |
| Accessibility review     | WCAG and WAI guidance                            |

## 30. Reference Selection Rules

- Prefer official documentation for the language, framework, platform, or specification.
- Prefer stable documentation over outdated tutorials.
- Match documentation to the supported project version.
- Use community resources as supplementary guidance.
- Verify tool capabilities before recommending them.
- Do not introduce a documentation generator when the existing project already has a suitable workflow.
- Do not duplicate official references when linking to them is sufficient.
- Verify external links when practical.

---

# Final Guidance

Good technical documentation is not measured by its length.

It is measured by whether the intended reader can understand the system, complete the required task, make an informed decision, or operate the system safely.

Always prioritize:

1. Accuracy over assumptions.
2. Clarity over unnecessary complexity.
3. Verified examples over invented commands.
4. Canonical sources over duplicated content.
5. Maintainability over one-time completeness.
6. Reader success over documentation volume.