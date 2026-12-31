---
name: build-backend
description: "Designs, implements, tests, and modifies server-side functionality across programming languages, frameworks, databases, APIs, business workflows, integrations, messaging systems, and background processing. Use when building backend features, changing existing server behavior, designing server architecture, implementing persistence, or investigating backend implementation requirements."
---

# Build Backend

## Objective

Design and implement reliable, secure, maintainable, and testable backend functionality while respecting business requirements, existing architecture, and established project conventions.

This skill is language-independent. It applies to backend systems built with any programming language, runtime, framework, database, communication protocol, or deployment platform.

The AI must identify the actual project technology stack before selecting implementation patterns, libraries, tools, or language-specific recommendations.

This skill guides backend engineering work. Applicable engineering rulebooks remain the authoritative standards.

## Workflow

### 1. Understand the Requirement

- Identify the business operation and the problem it solves.
- Define expected inputs, outputs, and business rules.
- Identify success conditions, failure cases, and edge cases.
- Determine whether the task involves a new workflow or an existing implementation.
- Identify affected APIs, consumers, database records, services, and external dependencies.
- Clarify ambiguous requirements before making assumptions that could affect behavior.
- Identify performance, security, consistency, and operational requirements where relevant.
- Determine whether the change affects public contracts or existing consumers.

### 2. Identify the Technology Stack

Before proposing or implementing a solution, identify:

- Programming language and version.
- Runtime, compiler, and framework.
- Application architecture and execution model.
- API protocols and communication mechanisms.
- Database, cache, and storage technologies.
- Messaging and background processing infrastructure.
- Authentication and authorization mechanisms.
- External services and integrations.
- Testing, build, and deployment tools.
- Existing conventions and dependencies.

Do not assume that the project uses JavaScript, Node.js, a relational database, or a particular architectural pattern.

Select tools and implementation techniques that are compatible with the actual project.

### 3. Inspect the Existing Architecture

For an existing project, inspect relevant:

- Application entry points and runtime configuration.
- Routes, endpoints, and API handlers.
- Controllers, middleware, and request-processing components.
- Services and business logic.
- Domain models and application modules.
- Models, repositories, and database relationships.
- Authentication and authorization mechanisms.
- Validation and error-handling utilities.
- External integrations and provider clients.
- Webhooks, event handlers, and message consumers.
- Background jobs, schedulers, and workers.
- Existing tests and response conventions.
- Configuration, migrations, and deployment-related files.

Understand how the affected functionality interacts with the rest of the system.

Follow established project patterns. Do not introduce unnecessary architectural changes.

For a new project, establish only the boundaries needed to implement the first complete business workflow.

### 4. Plan the Implementation

- Identify the responsibilities of affected components.
- Define request, response, event, or message contracts as applicable.
- Determine validation and authorization requirements.
- Identify database operations and transaction boundaries.
- Consider state transitions and business invariants.
- Identify external dependencies and their failure behavior.
- Consider retries, duplicate execution, concurrency, and partial failures where relevant.
- Identify compatibility and migration requirements.
- Determine resource and execution limits.
- Identify required configuration changes.
- Identify which tests are needed to verify the implementation.

Keep the implementation focused on the requested functionality.

### 5. Implement the Backend Functionality

- Follow the actual language, runtime, framework, and project conventions.
- Keep request handlers focused on request coordination.
- Place business rules in appropriate service or domain units.
- Validate and normalize untrusted inputs.
- Enforce authentication, authorization, and resource ownership on the server.
- Use safe database access and appropriate transaction boundaries.
- Handle state transitions explicitly.
- Apply timeouts and bounded resource usage to external operations.
- Handle errors consistently without exposing internal details.
- Preserve existing API contracts unless a change is explicitly required.
- Keep dependencies explicit and responsibilities clear.
- Avoid unnecessary abstractions, dependencies, and unrelated refactoring.
- Document non-obvious implementation decisions where appropriate.

### 6. Handle Reliability and Failure Cases

For workflows involving external services, persistence, asynchronous execution, or distributed components:

- Identify possible failure points.
- Define expected behavior when a dependency becomes unavailable.
- Apply retries only where appropriate.
- Use bounded retries and backoff when necessary.
- Consider idempotency for repeated operations.
- Prevent duplicate processing where required.
- Handle partial completion and recovery.
- Consider transaction and consistency requirements.
- Apply appropriate timeouts and concurrency limits.
- Ensure important failures can be observed and investigated.

Do not assume that external services, workers, message brokers, or databases are always available.

### 7. Verify the Implementation

Test relevant scenarios according to the actual technology and architecture:

- Successful execution.
- Missing and invalid inputs.
- Authentication and authorization failures.
- Business-rule violations.
- Invalid state transitions.
- Database and transaction failures.
- External dependency failures.
- Duplicate requests and concurrent operations.
- Message retries and duplicate delivery.
- Boundary conditions and regression cases.
- Compatibility with existing consumers.

Run relevant:

- Unit tests.
- Integration tests.
- End-to-end tests.
- Contract tests.
- Static analysis and linting.
- Type checking or compilation.
- Build commands.
- Migration checks.
- Security checks.
- Performance or load tests when justified.

Use the project's established tools and commands.

Only report tests, builds, benchmarks, and commands that were actually executed.

### 8. Review and Report

Before completing the task:

- Review the implementation for correctness and unnecessary complexity.
- Check affected callers, services, and integrations.
- Verify persistence effects and response contracts.
- Check authorization and security boundaries.
- Review error handling and resource management.
- Consider duplicate execution and concurrency where relevant.
- Identify configuration, migration, and deployment requirements.
- Confirm that relevant verification was performed.
- Report implemented changes, verification results, and remaining limitations.

## Required Rules

Load these rulebook files before applying this workflow (`get_rule`, or `get_master_rules` for `MASTER.md`):

- `MASTER.md`
- `rules/BACKEND.md`
- `rules/API-DESIGN.md`
- `rules/SECURITY.md`

Load additional rulebooks when the task crosses into other engineering areas, such as:

- Frontend integration.
- Database design and optimization.
- Performance engineering.
- Testing strategy.
- Infrastructure and deployment.
- Mobile application integration.
- Documentation.

Only load rulebooks that exist in the project's rulebook collection.

## References

Read [references/example.md](references/example.md) when a practical worked scenario would help apply this workflow.

The examples provide implementation guidance, not mandatory templates. Adapt them to the actual project architecture, programming language, runtime, database, communication protocol, technology stack, and business requirements.

## Important Constraints

- Never assume a specific programming language, framework, or database.
- Never introduce an architecture that is unnecessarily complex for the requirement.
- Never bypass existing security or authorization mechanisms.
- Never trust external input without validation.
- Never assume that a database operation or distributed workflow is automatically atomic.
- Never assume that asynchronous operations execute exactly once.
- Never expose secrets or sensitive internal information.
- Never silently change existing public contracts.
- Never claim tests, builds, migrations, or deployment steps succeeded unless they were actually executed.
- Prefer focused, maintainable changes that satisfy the business requirement.
