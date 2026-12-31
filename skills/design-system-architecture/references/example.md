# System Architecture — Practical Examples and Reference Guide

This document provides practical scenarios demonstrating how to apply the system architecture workflow.

The examples cover architecture selection, system decomposition, data ownership, distributed communication, reliability, scaling, security, deployment, migrations, and architecture decisions.

These examples are guidance, not fixed templates. Adapt them to actual business requirements, existing system behavior, constraints, evidence, and team capabilities.

Architecture is not determined by programming language or framework alone. The same architectural principles can apply to TypeScript, Python, Java, Kotlin, Go, Rust, C#, PHP, Ruby, Swift, Dart, Elixir, Scala, Clojure, and other technologies.

---

# Part 1 — Architecture Design Scenarios

## 1. Choosing a Simple Architecture for a New Product

### Scenario

A small team is building a B2B reporting application with moderate traffic, a limited budget, and a tight delivery deadline.

### Understand

- Users: Internal analysts and business managers.
- Main workflows: Authentication, project management, report generation, and report downloads.
- Quality attributes: Correctness, maintainability, reasonable availability, and predictable response times.
- Constraints: Three engineers, limited operational experience, and a managed cloud database.

### Options

**Option A — Modular monolith**

- One deployable application.
- Clearly separated business modules.
- Managed relational database.
- Background worker for long-running reports.

**Option B — Microservices**

- Separate authentication, reporting, project, and notification services.
- Independent deployments.
- Message broker.
- Multiple service-owned data stores.

### Decision

Choose Option A.

The requirements do not justify the additional deployment, networking, observability, and distributed-data complexity of microservices.

Define module boundaries so that future extraction remains possible if independent scaling or ownership becomes necessary.

### Verification

- Load test critical report queries.
- Confirm database backup and restoration.
- Test report generation under expected concurrency.
- Verify that modules do not depend on each other's internal implementation.
- Document the conditions that would justify service extraction.

### Revisit when

- Reporting requires independent scaling.
- Multiple teams need independent deployment.
- Deployment contention becomes a measurable problem.
- A module develops distinct reliability or security requirements.

---

## 2. Evolving an Existing Monolith Safely

### Scenario

An existing application has slow report generation that increases API response times.

### Inspect

- Trace the report-generation request.
- Measure p50, p95, and p99 latency.
- Identify expensive database queries.
- Inspect memory and CPU usage.
- Determine whether report generation blocks request-handling resources.
- Identify the current report data source and consistency requirements.

### Design

Move expensive report generation into an asynchronous worker while retaining the existing application boundary.

Proposed workflow:

1. Client submits a report request.
2. API validates the request.
3. API creates a report operation.
4. A job is placed on a queue.
5. Worker generates the report.
6. Worker stores the result.
7. Client retrieves the operation status.
8. Client downloads the completed report.

### Migration

1. Add the job and operation data model.
2. Add the worker without changing existing report behavior.
3. Enable the new workflow behind a feature flag.
4. Enable it for selected users or tenants.
5. Compare correctness and latency.
6. Increase adoption.
7. Remove the old synchronous path after verification.

### Verification

- Compare report output against the existing implementation.
- Test duplicate submissions.
- Test worker crashes.
- Test queue delays and retries.
- Measure API latency before and after the change.
- Verify cleanup of expired report files.

---

## 3. Creating an Architecture Decision Record

### Scenario

The team must decide whether report generation should remain synchronous or move to background processing.

### Example ADR

# ADR: Asynchronous Report Generation

**Status:** Accepted

**Date:** 2026-12-31

## Context

Report generation blocks API requests and increases response latency during peak usage.

The current application uses a modular monolith and a managed relational database.

## Decision Drivers

- Protect API response times.
- Support larger reports.
- Keep operational complexity manageable.
- Preserve existing business logic.
- Allow users to check report status.

## Options Considered

1. Keep synchronous report generation.
2. Introduce background jobs inside the existing application.
3. Extract a separate reporting service.

## Decision

Introduce background jobs inside the existing application.

Use a queue, persistent operation status, and an idempotent worker.

## Consequences

Positive:

- API requests return faster.
- Report generation can be retried independently.
- Worker capacity can be scaled separately.
- Existing business modules remain in one deployment.

Negative:

- Additional queue and worker operations.
- Clients need to check report status.
- Job lifecycle and cleanup must be maintained.

## Risks

- Duplicate job processing.
- Queue backlog.
- Worker failure.
- Temporary inconsistency between operation status and generated output.

## Verification

- Load test the worker.
- Test duplicate job execution.
- Test worker recovery.
- Monitor queue depth and processing duration.

## Revisit When

- Reporting requires independent deployment.
- Queue throughput exceeds the current operational model.
- Reporting develops separate data ownership or security requirements.

---

## 4. Defining Component Boundaries in a Modular Monolith

### Scenario

A business application has users, projects, billing, notifications, and reporting modules.

The codebase is becoming difficult to maintain because modules directly access each other's database models and internal functions.

### Proposed boundaries

| Module        | Owns                                  | Does not own                   |
| ------------- | ------------------------------------- | ------------------------------ |
| Identity      | Users, credentials, sessions          | Project business rules         |
| Projects      | Projects, project status, assignments | Invoice calculations           |
| Billing       | Invoices, payments, billing rules     | Authentication credentials     |
| Notifications | Notification delivery and preferences | Business ownership of projects |
| Reporting     | Report generation and projections     | Authoritative business records |

### Design

- Each module owns its business rules.
- Modules expose explicit application interfaces.
- Cross-module operations use defined contracts.
- Shared utilities contain genuinely shared technical functionality, not duplicated business ownership.
- Avoid direct access to another module's private tables.

### Example interaction

The Billing module needs project information.

Instead of directly querying private Project module tables, it uses a defined interface:

```typescript
interface ProjectBillingInformation {
  projectId: string;
  customerId: string;
  billable: boolean;
}

interface ProjectQueryService {
  getBillingInformation(
    projectId: string,
  ): Promise<ProjectBillingInformation | null>;
}
```

### Important considerations

- A modular monolith does not require a network call between modules.
- Internal interfaces can provide isolation without distributed-system overhead.
- Module ownership should be enforced through code organization, dependency rules, and tests.
- Avoid creating an abstraction for every function call.

---

## 5. Designing a Microservice Boundary

### Scenario

A growing platform has several teams working on identity, orders, inventory, and payments.

Order processing and inventory have different scaling and deployment requirements.

### Evaluation

Before extracting services, establish:

- Clear business capabilities.
- Independent ownership.
- Well-defined contracts.
- Data ownership.
- Deployment requirements.
- Failure isolation needs.
- Operational maturity.

### Proposed boundaries

| Service   | Responsibility                      | Authoritative data   |
| --------- | ----------------------------------- | -------------------- |
| Identity  | Authentication and identity         | User identity        |
| Order     | Order lifecycle                     | Orders               |
| Inventory | Stock availability and reservations | Inventory            |
| Payment   | Payment processing                  | Payment transactions |

### Communication

- Synchronous API for operations requiring immediate validation.
- Events for notifications and downstream updates.
- Explicit timeouts and retry policies.
- Idempotent message consumers.

### Important considerations

- Do not create one service per database table.
- Avoid shared databases as a shortcut for service integration.
- Avoid long synchronous dependency chains.
- Define service ownership and on-call responsibility.
- Account for eventual consistency.
- Test service failure independently.

---

## 6. Choosing Between Synchronous and Asynchronous Communication

### Scenario

An order service must coordinate with inventory and notification components.

### Option A — Synchronous

The order service calls inventory and notification services before returning a response.

Advantages:

- Immediate result.
- Simpler request flow.
- Easier immediate feedback for some operations.

Disadvantages:

- Higher latency.
- More runtime dependencies.
- Failure propagation.
- Increased risk of cascading outages.

### Option B — Asynchronous

The order service records the order and publishes events for downstream processing.

Advantages:

- Decoupled processing.
- Better tolerance of temporary downstream outages.
- Independent consumer scaling.

Disadvantages:

- Eventual consistency.
- Duplicate delivery.
- More complex monitoring and debugging.
- Additional message infrastructure.

### Decision

Use synchronous communication when the business operation needs an immediate authoritative answer.

Use asynchronous communication for notifications, analytics, and downstream workflows that can complete later.

Do not make critical business guarantees depend on an event that has not been durably published.

### Verification

- Test dependency timeout.
- Test duplicate event delivery.
- Test consumer restart.
- Test delayed processing.
- Verify that business state remains correct after recovery.

---

## 7. Designing Data Ownership Across Services

### Scenario

An order service and a customer service both need customer information.

### Problem

Both services maintain independent customer records and update them without a defined ownership model.

This creates inconsistent names, addresses, and account states.

### Design

- Customer service owns authoritative customer identity and profile data.
- Order service owns order snapshots and order-specific customer information.
- Order creation records the customer information required for the transaction.
- Changes to the customer profile do not silently rewrite historical order data.

### Example

The Order service stores:

```json
{
  "orderId": "order_123",
  "customerId": "customer_456",
  "customerSnapshot": {
    "displayName": "Manan Patel",
    "billingAddress": {
      "city": "Ahmedabad",
      "country": "India"
    }
  }
}
```

### Important considerations

- A snapshot is not a second authoritative customer profile.
- Define which fields must remain historically accurate.
- Define how current customer information is retrieved.
- Avoid unnecessary synchronization of entire customer records.
- Document retention and privacy requirements.

---

## 8. Choosing a Consistency Model

### Scenario

An e-commerce platform displays inventory availability while multiple customers attempt to purchase the same product.

### Requirements

- A customer must not purchase more units than are available.
- Product listing pages can tolerate slightly stale availability.
- Order confirmation must respect authoritative stock reservations.

### Design

Use different consistency requirements for different workflows.

**Product listing:**

- Cached inventory information.
- Eventual consistency is acceptable.
- Display availability as an estimate when appropriate.

**Stock reservation:**

- Use an authoritative transactional operation.
- Enforce inventory invariants at the data-owning component.
- Use concurrency control.
- Reject reservations when stock is unavailable.

### Important considerations

- Do not rely on a cached inventory count for final purchase validation.
- Use database constraints or atomic updates where appropriate.
- Define reservation expiration.
- Handle payment failure and reservation release.
- Test concurrent reservation attempts.

---

## 9. Designing a Distributed Workflow with a Saga

### Scenario

An order workflow involves:

1. Creating an order.
2. Reserving inventory.
3. Charging payment.
4. Confirming the order.

A single database transaction cannot cover all services.

### Design

Use a saga-style workflow with explicit state transitions and compensating actions.

Example:

| Step | Action               | Compensation                      |
| ---- | -------------------- | --------------------------------- |
| 1    | Create pending order | Cancel order                      |
| 2    | Reserve inventory    | Release reservation               |
| 3    | Charge payment       | Refund or void payment            |
| 4    | Confirm order        | Initiate defined recovery process |

### Important considerations

- Every step should have a defined outcome.
- Compensating actions must be idempotent.
- A compensation is a business operation, not necessarily a perfect rollback.
- Persist workflow state.
- Handle timeout and unknown outcomes.
- Reconcile incomplete workflows.
- Define manual intervention for unrecoverable cases.

### Verification

- Simulate failure after every step.
- Simulate duplicate messages.
- Simulate service downtime.
- Verify compensation behavior.
- Verify that no order remains indefinitely in an invalid intermediate state.

---

## 10. Designing CQRS for a Read-Heavy System

### Scenario

A reporting dashboard performs expensive aggregation across several transactional entities.

The transactional system must remain responsive.

### Design

Evaluate Command Query Responsibility Segregation (CQRS).

- Write operations update authoritative transactional data.
- Events or another reliable change mechanism update read projections.
- Read models are optimized for dashboard queries.
- Read projections are treated as derived data.

### Example

Write model:

```text
Orders
OrderItems
Payments
```

Read model:

```text
MonthlyRevenueSummary
CustomerOrderSummary
ProductSalesSummary
```

### Important considerations

- CQRS does not automatically require separate databases.
- Read models can be tables, documents, materialized views, or search indexes.
- Define projection rebuild behavior.
- Define acceptable projection lag.
- Make event processing idempotent.
- Monitor projection delays.
- Do not use a stale read model for a business operation requiring authoritative state.

---

## 11. Evaluating Event Sourcing

### Scenario

A financial system needs a durable history of business events and the ability to reconstruct account state.

### Evaluate

Event sourcing may be appropriate when:

- Historical changes are essential.
- State reconstruction is a real requirement.
- Auditability requires an event history.
- Business workflows depend on event interpretation.
- The team can operate the additional complexity.

### Possible event model

```json
{
  "eventId": "evt_123",
  "aggregateId": "account_456",
  "sequence": 12,
  "type": "FundsDeposited",
  "occurredAt": "2026-12-31T10:00:00Z",
  "data": {
    "amount": "250.00",
    "currency": "USD"
  }
}
```

### Important considerations

- Events are immutable facts.
- Event schemas need an evolution strategy.
- Consumers must handle duplicate processing.
- Aggregate versioning may be needed for concurrency control.
- Snapshots can reduce replay cost.
- Projections must be rebuildable.
- Retention and privacy requirements require careful design.
- Event sourcing is not a replacement for backups.
- Do not adopt it merely because event history sounds useful.

---

## 12. Designing Caching and Cache Invalidation

### Scenario

A product catalog receives many read requests, but product information changes relatively infrequently.

### Design

Evaluate a cache between the application and authoritative data store.

Possible strategies:

- Cache-aside.
- Read-through.
- Write-through.
- Write-behind, where its data-loss implications are acceptable.
- CDN caching for suitable public content.

### Cache-aside example

1. Application checks cache.
2. If the value exists, return it.
3. If absent, retrieve from the authoritative store.
4. Populate cache with a bounded TTL.
5. Return the result.

### Important considerations

- Define cache ownership and expiration.
- Define invalidation behavior after writes.
- Consider stale reads.
- Prevent cache stampedes.
- Use bounded memory and eviction policies.
- Avoid caching sensitive data without an appropriate isolation strategy.
- Do not assume cache availability is guaranteed.
- Ensure cache failure does not create uncontrolled database overload.

---

## 13. Designing a High-Availability Architecture

### Scenario

A business application has a requirement for high availability, and the current single-instance deployment is a major failure risk.

### Design considerations

Evaluate:

- Multiple application instances.
- Load balancing.
- Health checks.
- Database availability and failover.
- Dependency redundancy.
- Network and availability-zone failure.
- Backup and restore.
- Disaster recovery.

### Define measurable targets

Example targets, to be confirmed with business owners:

- Availability SLO: 99.9%.
- Recovery Time Objective: 60 minutes.
- Recovery Point Objective: 15 minutes.
- API latency target: p95 below 300 ms for selected operations.

These are example values, not universal recommendations.

### Important considerations

- Multiple application instances do not guarantee high availability if they share a single critical database.
- Redundancy can introduce replication lag and failover complexity.
- Test failover behavior.
- Test restoration from backups.
- Document dependencies that remain single points of failure.
- Calculate availability across the complete user-visible workflow.

---

## 14. Designing for Performance and Capacity

### Scenario

An application expects traffic growth and must support a large increase in concurrent users.

### Workload model

Estimate:

- Average requests per second.
- Peak requests per second.
- Burst duration.
- Concurrent sessions.
- Read/write ratio.
- Request and response sizes.
- Database query frequency.
- Background job volume.
- External API usage.

### Design approach

1. Measure the current baseline.
2. Identify bottlenecks.
3. Define capacity targets.
4. Evaluate vertical scaling.
5. Evaluate horizontal scaling.
6. Optimize database queries.
7. Introduce caching where useful.
8. Move suitable work to asynchronous processing.
9. Test the expected peak workload.
10. Monitor saturation and headroom.

### Important considerations

- Do not estimate capacity from CPU count alone.
- Consider database connections, memory, network, and external service quotas.
- Measure end-to-end latency.
- Avoid scaling a component that is not the bottleneck.
- Include cost in capacity decisions.

---

## 15. Designing Multi-Region or Global Architecture

### Scenario

A service must support users in multiple geographic regions with improved latency and regional resilience.

### Evaluate

- Regional user distribution.
- Data residency requirements.
- Latency requirements.
- Read/write patterns.
- Consistency requirements.
- Failover expectations.
- Operational maturity.
- Infrastructure cost.

### Possible architecture

- Global DNS or traffic management.
- Regional application deployments.
- Regional caching and content delivery.
- Replicated data where justified.
- Explicit data ownership and conflict-resolution rules.

### Important considerations

- Multi-region deployment is not automatically multi-region disaster recovery.
- Define the authoritative write region or conflict-resolution model.
- Account for replication lag.
- Define behavior during network partition.
- Define regional failover and failback.
- Test data recovery and consistency.
- Avoid active-active writes without a well-defined conflict strategy.

---

## 16. Designing a Multi-Tenant Architecture

### Scenario

A SaaS application serves many organizations using shared infrastructure.

### Architecture options

**Shared database and shared tables**

- Tenant identifier on records.
- Shared application infrastructure.
- Lower operational overhead.
- Requires strong tenant isolation.

**Separate schemas**

- Logical database separation.
- More operational complexity.
- Useful for some isolation requirements.

**Separate databases**

- Stronger data separation.
- Higher operational and cost overhead.
- Useful when customer isolation or regulatory needs justify it.

### Important considerations

- Define tenant identity propagation.
- Enforce tenant authorization at the data-access boundary.
- Prevent cross-tenant reads and writes.
- Include tenant isolation in background jobs and exports.
- Define backup, retention, and deletion behavior.
- Consider noisy-neighbor effects.
- Test tenant isolation explicitly.
- Do not rely on frontend filtering for tenant security.

---

## 17. Designing a Serverless Architecture

### Scenario

A system receives irregular traffic and performs short-lived processing tasks.

### Evaluate

- Execution duration limits.
- Cold-start latency.
- Concurrency limits.
- Memory and CPU limits.
- Network restrictions.
- Persistent storage requirements.
- Platform lock-in.
- Event delivery guarantees.
- Cost under expected usage.

### Possible structure

- HTTP gateway or platform endpoint.
- Stateless function handlers.
- Managed database.
- Object storage.
- Event-triggered workers.
- Managed queue for asynchronous workloads.

### Important considerations

- Functions should not rely on local memory for durable state.
- Design for repeated invocation.
- Avoid unbounded concurrency.
- Define retry and duplicate-processing behavior.
- Keep secrets in managed secret storage.
- Understand platform-specific timeout and payload limits.
- Evaluate whether long-running workflows need a durable workflow engine.

---

## 18. Designing a Real-Time Architecture

### Scenario

A collaboration application needs to notify users about project changes without requiring constant page refreshes.

### Options

- Polling.
- Server-Sent Events.
- WebSockets.
- Message broker with a real-time gateway.

### Evaluation

| Approach           | Suitable use                               |
| ------------------ | ------------------------------------------ |
| Polling            | Simple systems with low update frequency   |
| Server-Sent Events | Server-to-client event streams             |
| WebSockets         | Bidirectional real-time communication      |
| Message broker     | Internal event distribution and decoupling |

### Important considerations

- Define connection authentication.
- Authorize subscriptions.
- Define heartbeat and reconnect behavior.
- Handle missed events.
- Use sequence numbers or replay cursors where needed.
- Apply backpressure.
- Limit connection and message resources.
- Do not assume an open connection guarantees event delivery.

---

## 19. Designing a Data Pipeline Architecture

### Scenario

An analytics platform collects data from application databases, external APIs, and event streams.

### Design

Identify:

- Data sources.
- Ingestion mechanisms.
- Validation and transformation stages.
- Storage layers.
- Processing frequency.
- Consumer workloads.
- Retention and governance requirements.

### Possible flow

```text
Source Systems
      |
      v
Data Ingestion
      |
      v
Validation and Normalization
      |
      v
Raw Data Storage
      |
      v
Transformation and Processing
      |
      v
Analytics Storage
      |
      v
Dashboards and Reports
```

### Important considerations

- Preserve source lineage.
- Define schema evolution.
- Handle malformed and duplicate records.
- Track processing delays.
- Define replay and backfill procedures.
- Protect sensitive data.
- Separate operational workloads from analytical workloads.
- Define data quality checks.

---

## 20. Designing a Search Architecture

### Scenario

A business application needs full-text search across projects, documents, and customer records.

### Design

Evaluate:

- Database-native search.
- Dedicated search engine.
- Managed search service.
- Search indexing through events or change-data capture.

### Important considerations

- Identify the authoritative data source.
- Treat the search index as derived data unless explicitly designed otherwise.
- Define index update latency.
- Define deletion propagation.
- Apply access control to search results.
- Prevent stale indexes from exposing deleted or unauthorized data.
- Plan full reindexing and recovery.
- Measure search relevance and query performance.

---

## 21. Designing a Secure Architecture Across Trust Boundaries

### Scenario

A platform integrates a public frontend, backend APIs, internal services, and external providers.

### Identify trust zones

- User-controlled clients.
- Public network.
- API gateway.
- Application services.
- Internal infrastructure.
- Databases.
- External providers.
- Administrative interfaces.

### Design considerations

- Authenticate at the appropriate boundary.
- Authorize every protected operation.
- Use service identities for internal communication.
- Apply least privilege.
- Validate untrusted input.
- Encrypt sensitive communication.
- Restrict network access.
- Avoid trusting internal network location alone.
- Audit sensitive actions.
- Protect secrets and credentials.
- Define incident response and credential rotation.

### Verification

- Threat model critical flows.
- Test object-level authorization.
- Test tenant isolation.
- Review secret exposure.
- Test administrative access.
- Inspect logs and traces for sensitive data.

---

## 22. Migrating a Shared Database Toward Service Ownership

### Scenario

Several applications share a database. Teams want independent service ownership.

### Risks

- Hidden cross-service dependencies.
- Shared database transactions.
- Unclear data ownership.
- Duplicate business rules.
- Migration and synchronization errors.

### Migration approach

1. Identify tables and business owners.
2. Map all readers and writers.
3. Select one domain boundary.
4. Define the new service contract.
5. Move writes behind the owning service.
6. Replace direct reads with an explicit interface or derived projection.
7. Backfill and reconcile data.
8. Monitor consistency.
9. Remove legacy access after verification.

### Important considerations

- Do not migrate every table simultaneously.
- Avoid indefinite dual writes.
- Define ownership before moving data.
- Preserve historical data and audit requirements.
- Test rollback and forward-repair paths.

---

## 23. Evaluating Technology Choices

### Scenario

A team is choosing between a relational database, a document database, and a distributed key-value store.

### Evaluation criteria

- Data relationships.
- Transaction requirements.
- Query patterns.
- Consistency requirements.
- Data volume.
- Expected workload.
- Operational maturity.
- Backup and recovery.
- Scaling characteristics.
- Cost.
- Team expertise.
- Migration and vendor lock-in.

### Example decision matrix

| Criterion              | Relational database               | Document database               | Key-value store                    |
| ---------------------- | --------------------------------- | ------------------------------- | ---------------------------------- |
| Relational queries     | Strong fit                        | More limited or model-dependent | Usually limited                    |
| Flexible documents     | Supported with varying approaches | Strong fit                      | Depends on value model             |
| Complex transactions   | Often strong                      | Database-dependent              | Database-dependent                 |
| Key-based lookup       | Strong                            | Strong                          | Primary use case                   |
| Ad hoc reporting       | Often strong                      | Varies                          | Usually requires additional design |
| Operational complexity | Platform-dependent                | Platform-dependent              | Platform-dependent                 |

### Important considerations

- Do not choose a database based only on popularity.
- Model actual queries and transactions.
- Test representative workloads.
- Evaluate consistency and recovery.
- Consider future data access patterns without overengineering for hypothetical scale.

---

## 24. Reviewing an Existing Architecture

### Scenario

A system has frequent incidents, slow deployments, and unclear ownership.

### Review process

1. Identify business-critical workflows.
2. Inspect the component and dependency graph.
3. Map authoritative data ownership.
4. Review synchronous dependency chains.
5. Examine recent incidents.
6. Measure performance bottlenecks.
7. Review deployment and recovery processes.
8. Examine security boundaries.
9. Identify operational ownership.
10. Compare findings against quality goals.

### Example findings

| Finding                               | Impact                                    | Potential action                          |
| ------------------------------------- | ----------------------------------------- | ----------------------------------------- |
| Shared database writes across modules | Tight coupling                            | Define data ownership                     |
| Long synchronous dependency chain     | Increased latency and failure propagation | Introduce async processing where suitable |
| No restore testing                    | Recovery uncertainty                      | Schedule restore exercises                |
| Missing correlation IDs               | Difficult incident investigation          | Standardize trace propagation             |
| Unbounded background jobs             | Resource exhaustion                       | Add concurrency limits and backpressure   |

### Important considerations

- Separate observed problems from architectural preferences.
- Prioritize issues by business impact and risk.
- Do not recommend a complete rewrite without evidence.
- Prefer incremental improvements where they reduce risk.

---

# Part 2 — Reusable Architecture Artifacts

## 25. Architecture Design Document Template

Use this structure when preparing a system architecture proposal.

# System Architecture: [System Name]

## 1. Overview

- Purpose:
- Business problem:
- Primary users:
- Main workflows:
- Scope:
- Out of scope:

## 2. Requirements

### Functional Requirements

- Requirement 1
- Requirement 2
- Requirement 3

### Quality Attributes

| Attribute    | Target   | Measurement                   |
| ------------ | -------- | ----------------------------- |
| Availability | [Target] | [SLI/SLO]                     |
| Latency      | [Target] | [p95/p99]                     |
| Throughput   | [Target] | [Requests or jobs per second] |
| Durability   | [Target] | [Recovery evidence]           |
| Security     | [Target] | [Security controls]           |
| Cost         | [Target] | [Budget or usage limit]       |

## 3. Constraints and Assumptions

### Constraints

- Team:
- Budget:
- Timeline:
- Infrastructure:
- Compliance:
- Existing dependencies:

### Assumptions

- Assumption 1
- Assumption 2

### Unknowns

- Unknown 1
- Unknown 2

## 4. Architecture Overview

- Selected architecture style:
- Main components:
- Deployment units:
- External systems:
- Communication patterns:

## 5. Component Responsibilities

| Component   | Responsibility | Owns          | Dependencies   |
| ----------- | -------------- | ------------- | -------------- |
| [Component] | [Purpose]      | [Data/domain] | [Dependencies] |

## 6. Data Architecture

- Source of truth:
- Derived data:
- Storage systems:
- Transaction boundaries:
- Consistency requirements:
- Retention and deletion:
- Migration strategy:

## 7. Communication Architecture

- Synchronous interfaces:
- Asynchronous interfaces:
- Event contracts:
- Retry behavior:
- Idempotency:
- Timeout behavior:

## 8. Reliability

- Failure domains:
- Redundancy:
- Graceful degradation:
- Recovery strategy:
- Backup and restore:
- Disaster recovery:
- Operational controls:

## 9. Security

- Trust boundaries:
- Authentication:
- Authorization:
- Encryption:
- Secrets:
- Audit:
- Compliance:

## 10. Deployment and Operations

- Hosting model:
- Deployment units:
- Scaling:
- Configuration:
- Observability:
- Alerts:
- Runbooks:
- Rollback:

## 11. Alternatives and Tradeoffs

| Option     | Advantages | Disadvantages | Decision               |
| ---------- | ---------- | ------------- | ---------------------- |
| [Option A] | [Benefits] | [Costs]       | [Selected or rejected] |
| [Option B] | [Benefits] | [Costs]       | [Selected or rejected] |

## 12. Migration and Rollout

- Migration steps:
- Compatibility requirements:
- Backfill:
- Rollout:
- Rollback:
- Completion criteria:

## 13. Verification

- Prototype:
- Benchmark:
- Load test:
- Failure test:
- Security review:
- Migration rehearsal:

## 14. Residual Risks

- Risk:
- Impact:
- Mitigation:
- Owner:

---

## 26. Architecture Decision Record Template

# ADR: [Decision Title]

**Status:** Proposed / Accepted / Rejected / Superseded

**Date:** YYYY-MM-DD

**Decision Owners:** [Team or role]

## Context

Describe the problem, business requirements, existing conditions, and constraints.

## Decision Drivers

- Driver 1
- Driver 2
- Driver 3

## Options Considered

### Option A

Advantages:

- Benefit 1

Disadvantages:

- Cost 1

### Option B

Advantages:

- Benefit 1

Disadvantages:

- Cost 1

### Option C

Advantages:

- Benefit 1

Disadvantages:

- Cost 1

## Decision

Describe the selected option and why it best satisfies the requirements.

## Consequences

### Positive

- Consequence 1

### Negative

- Consequence 1

### Risks

- Risk 1

## Verification

- Verification 1
- Verification 2

## Revisit Triggers

- Condition 1
- Condition 2

---

## 27. Architecture Review Checklist

### Requirements

- [ ] Business workflows are understood.
- [ ] Functional requirements are documented.
- [ ] Quality attributes are measurable where possible.
- [ ] Constraints and assumptions are explicit.

### Architecture

- [ ] Architecture style is justified.
- [ ] Component boundaries are clear.
- [ ] Responsibilities and ownership are defined.
- [ ] Dependencies are documented.
- [ ] Critical workflows are mapped.

### Data

- [ ] Sources of truth are identified.
- [ ] Consistency requirements are defined.
- [ ] Transaction boundaries are understood.
- [ ] Migration and retention strategies are documented.

### Reliability and Performance

- [ ] Failure modes are understood.
- [ ] Timeout and retry policies are defined.
- [ ] Capacity requirements are considered.
- [ ] Recovery procedures are documented.
- [ ] Performance assumptions have verification plans.

### Security

- [ ] Trust boundaries are identified.
- [ ] Authentication and authorization are addressed.
- [ ] Sensitive data flows are understood.
- [ ] Secrets and audit requirements are addressed.

### Operations

- [ ] Deployment model is defined.
- [ ] Observability requirements are clear.
- [ ] Rollout and rollback are planned.
- [ ] Operational ownership is assigned.

### Decisions and Verification

- [ ] Alternatives are compared.
- [ ] Significant decisions have ADRs.
- [ ] Verification evidence is identified.
- [ ] Residual risks are documented.

---

# Part 3 — Further Reading

The following resources cover architecture principles, distributed systems, reliability, scalability, data design, cloud platforms, programming languages, frameworks, infrastructure, and architecture documentation.

These references are not a mandatory technology list. Select the resources that match the actual architecture and stack under consideration.

## 1. Software Architecture Fundamentals

- [Martin Fowler — Software Architecture Guide](https://martinfowler.com/architecture/) — Architecture concepts and practical design discussions.
- [Martin Fowler — Patterns of Enterprise Application Architecture](https://martinfowler.com/books/eaa.html) — Enterprise application architecture patterns.
- [Martin Fowler — Architecture Decision Record](https://martinfowler.com/bliki/ArchitectureDecisionRecord.html) — Documenting architecture decisions.
- [C4 Model](https://c4model.com/) — System context, container, component, and code diagrams.
- [arc42](https://arc42.org/) — Practical software architecture documentation template.
- [SEI Software Architecture](https://www.sei.cmu.edu/our-work/software-architecture/) — Software architecture methods and evaluation.
- [ISO/IEC/IEEE 42010](https://www.iso.org/standard/74393.html) — Architecture description concepts and practices.
- [Fundamentals of Software Architecture](https://www.oreilly.com/library/view/fundamentals-of-software/9781492043447/) — Architecture styles and characteristics.

## 2. Architecture Styles and Patterns

- [Martin Fowler — Microservices](https://martinfowler.com/microservices/) — Microservice architecture principles.
- [Microsoft Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/) — Architecture styles, patterns, and reference designs.
- [Microsoft Cloud Design Patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/) — Common cloud architecture patterns.
- [AWS Architecture Center](https://aws.amazon.com/architecture/) — Cloud architecture patterns and reference architectures.
- [AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/) — Architecture and migration guidance.
- [Google Cloud Architecture Center](https://cloud.google.com/architecture) — Cloud architecture and design guidance.
- [Google Cloud Architecture Framework](https://cloud.google.com/architecture/framework) — Architecture quality considerations.
- [Hexagonal Architecture — Alistair Cockburn](https://alistair.cockburn.us/hexagonal-architecture/) — Ports and adapters architecture.
- [Clean Architecture — Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) — Dependency direction and architectural boundaries.
- [Domain-Driven Design](https://www.domainlanguage.com/ddd/) — Domain modeling and bounded contexts.
- [Microsoft DDD Guidance](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis) — Domain analysis and bounded contexts.

## 3. Distributed Systems

- [Designing Data-Intensive Applications](https://dataintensive.net/) — Distributed data systems and architecture fundamentals.
- [Martin Kleppmann — Distributed Systems Resources](https://martin.kleppmann.com/) — Distributed systems research and educational material.
- [MIT Distributed Systems Course](https://pdos.csail.mit.edu/6.824/) — Distributed systems concepts and implementation.
- [Distributed Systems Lecture Notes — University of Cambridge](https://www.cl.cam.ac.uk/teaching/2324/ConcDisSys/) — Distributed computing concepts.
- [Jepsen](https://jepsen.io/) — Testing distributed system correctness.
- [The CAP Theorem — Gilbert and Lynch](https://users.ece.cmu.edu/~adrian/731-sp04/readings/GL-cap.pdf) — Formal treatment of consistency, availability, and partition tolerance.
- [Google Spanner](https://cloud.google.com/spanner/docs) — Globally distributed database architecture.
- [Apache ZooKeeper](https://zookeeper.apache.org/doc/current/) — Coordination for distributed systems.

## 4. Reliability and Site Reliability Engineering

- [Google Site Reliability Engineering Books](https://sre.google/books/) — SRE principles, availability, monitoring, and incident management.
- [Google SRE — Service Level Objectives](https://sre.google/sre-book/service-level-objectives/) — Defining and using SLOs.
- [Google SRE — Eliminating Toil](https://sre.google/sre-book/eliminating-toil/) — Operational automation and maintainability.
- [Google SRE Workbook](https://sre.google/workbook/table-of-contents/) — Practical reliability engineering.
- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html) — Reliability, security, performance, and cost.
- [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/) — Cloud reliability and architecture guidance.
- [Google Cloud Architecture Framework](https://cloud.google.com/architecture/framework) — Reliability and operational design.
- [Netflix Tech Blog](https://netflixtechblog.com/) — Distributed systems and reliability engineering experiences.
- [Chaos Mesh Documentation](https://chaos-mesh.org/docs/) — Chaos engineering and failure injection.
- [LitmusChaos Documentation](https://litmuschaos.io/docs/) — Kubernetes chaos engineering.

## 5. Performance and Scalability

- [Google Web Performance](https://web.dev/learn/performance/) — Web performance fundamentals.
- [Google Cloud Performance Documentation](https://cloud.google.com/architecture/framework/performance-optimization) — Performance optimization principles.
- [AWS Performance Efficiency Pillar](https://docs.aws.amazon.com/wellarchitected/latest/performance-efficiency-pillar/welcome.html) — Performance architecture.
- [Martin Fowler — Serverless](https://martinfowler.com/articles/serverless.html) — Serverless architecture considerations.
- [Brendan Gregg — Systems Performance](https://www.brendangregg.com/systems-performance-2nd-edition-book.html) — System performance analysis.
- [Linux Performance](https://www.brendangregg.com/linuxperf.html) — Linux performance tools and techniques.
- [k6 Documentation](https://grafana.com/docs/k6/latest/) — Load and performance testing.
- [Gatling Documentation](https://docs.gatling.io/) — Load testing.
- [Locust Documentation](https://docs.locust.io/) — Python-based load testing.

## 6. Data Architecture and Databases

- [PostgreSQL Documentation](https://www.postgresql.org/docs/) — Relational data modeling and transactions.
- [MySQL Documentation](https://dev.mysql.com/doc/) — Relational database architecture.
- [MongoDB Architecture Documentation](https://www.mongodb.com/docs/manual/core/data-modeling-introduction/) — Document data modeling.
- [Redis Documentation](https://redis.io/docs/latest/) — Caching and data structures.
- [Microsoft SQL Server Documentation](https://learn.microsoft.com/en-us/sql/sql-server/) — Relational data architecture.
- [SQLite Documentation](https://www.sqlite.org/docs.html) — Embedded database design.
- [Apache Cassandra Documentation](https://cassandra.apache.org/doc/latest/) — Distributed database architecture.
- [Amazon DynamoDB Developer Guide](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html) — NoSQL data modeling.
- [Neo4j Documentation](https://neo4j.com/docs/) — Graph database architecture.
- [CockroachDB Documentation](https://www.cockroachlabs.com/docs/) — Distributed SQL.
- [ClickHouse Documentation](https://clickhouse.com/docs) — Analytical database design.
- [Elasticsearch Documentation](https://www.elastic.co/guide/index.html) — Search and analytics architecture.
- [Martin Fowler — CQRS](https://martinfowler.com/bliki/CQRS.html) — Command Query Responsibility Segregation.
- [Martin Fowler — Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html) — Event-sourced application design.
- [Martin Fowler — Event-Driven Architecture](https://martinfowler.com/articles/201701-event-driven.html) — Event-driven architecture concepts.

## 7. Messaging and Event-Driven Architecture

- [Apache Kafka Documentation](https://kafka.apache.org/documentation/) — Event streaming architecture.
- [RabbitMQ Documentation](https://www.rabbitmq.com/docs) — Messaging and queues.
- [Apache Pulsar Documentation](https://pulsar.apache.org/docs/) — Distributed messaging.
- [NATS Documentation](https://docs.nats.io/) — Messaging and distributed communication.
- [Redis Streams](https://redis.io/docs/latest/develop/data-types/streams/) — Stream-based messaging.
- [Amazon SQS Documentation](https://docs.aws.amazon.com/sqs/) — Managed message queues.
- [Amazon SNS Documentation](https://docs.aws.amazon.com/sns/) — Pub/sub messaging.
- [Amazon EventBridge](https://docs.aws.amazon.com/eventbridge/) — Event-driven integration.
- [Azure Service Bus](https://learn.microsoft.com/en-us/azure/service-bus-messaging/) — Enterprise messaging.
- [Google Cloud Pub/Sub](https://cloud.google.com/pubsub/docs) — Distributed messaging.
- [AsyncAPI Specification](https://www.asyncapi.com/docs/reference/specification/latest) — Event-driven API contracts.
- [CloudEvents Specification](https://cloudevents.io/) — Standard event envelopes.
- [Transactional Outbox Pattern](https://microservices.io/patterns/data/transactional-outbox.html) — Reliable event publication.
- [Saga Pattern](https://microservices.io/patterns/data/saga.html) — Distributed transaction coordination.

## 8. API and Service Communication

- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html) — HTTP API contracts.
- [Google API Design Guide](https://cloud.google.com/apis/design) — API resource design.
- [Microsoft REST API Guidelines](https://github.com/microsoft/api-guidelines) — REST API conventions.
- [GraphQL Documentation](https://graphql.org/learn/) — GraphQL architecture.
- [gRPC Documentation](https://grpc.io/docs/) — RPC communication.
- [Protocol Buffers](https://protobuf.dev/) — Structured service contracts.
- [WebSocket API Documentation — MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API) — Real-time browser communication.
- [Server-Sent Events — MDN](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events) — Server-to-client event streaming.
- [RFC 9110 — HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110) — HTTP protocol semantics.

## 9. Security and Threat Modeling

- [OWASP Threat Modeling](https://owasp.org/www-community/Threat_Modeling) — Threat identification and mitigation.
- [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/) — Application security requirements.
- [OWASP API Security Top 10](https://owasp.org/API-Security/) — API security risks.
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) — Practical application security guidance.
- [Microsoft Threat Modeling Tool](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool) — Threat modeling assistance.
- [STRIDE Threat Modeling](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats) — Threat classification.
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework) — Cybersecurity risk management.
- [NIST SP 800-207 — Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final) — Zero trust architecture principles.
- [OAuth 2.0 Security Best Current Practice](https://www.rfc-editor.org/rfc/rfc9700) — Modern OAuth security guidance.

## 10. Cloud and Infrastructure Architecture

### AWS

- [AWS Architecture Center](https://aws.amazon.com/architecture/)
- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)
- [AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/)
- [Amazon EKS Documentation](https://docs.aws.amazon.com/eks/)
- [AWS Lambda Documentation](https://docs.aws.amazon.com/lambda/)

### Microsoft Azure

- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)
- [Azure Kubernetes Service](https://learn.microsoft.com/en-us/azure/aks/)
- [Azure Functions](https://learn.microsoft.com/en-us/azure/azure-functions/)

### Google Cloud

- [Google Cloud Architecture Center](https://cloud.google.com/architecture)
- [Google Cloud Architecture Framework](https://cloud.google.com/architecture/framework)
- [Google Kubernetes Engine](https://cloud.google.com/kubernetes-engine/docs)
- [Google Cloud Run](https://cloud.google.com/run/docs)

### Other Platforms

- [Cloudflare Developer Documentation](https://developers.cloudflare.com/)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com/)
- [Fly.io Documentation](https://fly.io/docs/)
- [DigitalOcean Documentation](https://docs.digitalocean.com/)

## 11. Containers and Infrastructure as Code

- [Docker Documentation](https://docs.docker.com/) — Containers and images.
- [Kubernetes Documentation](https://kubernetes.io/docs/home/) — Container orchestration.
- [Helm Documentation](https://helm.sh/docs/) — Kubernetes package management.
- [Terraform Documentation](https://developer.hashicorp.com/terraform/docs) — Infrastructure as code.
- [OpenTofu Documentation](https://opentofu.org/docs/) — Open-source infrastructure as code.
- [Pulumi Documentation](https://www.pulumi.com/docs/) — Infrastructure using general-purpose programming languages.
- [Ansible Documentation](https://docs.ansible.com/) — Configuration management and automation.
- [Crossplane Documentation](https://docs.crossplane.io/) — Cloud infrastructure control planes.
- [NGINX Documentation](https://nginx.org/en/docs/) — Reverse proxy and traffic management.
- [Envoy Documentation](https://www.envoyproxy.io/docs) — Service proxy architecture.
- [Istio Documentation](https://istio.io/latest/docs/) — Service mesh architecture.

## 12. Observability and Operations

- [OpenTelemetry Documentation](https://opentelemetry.io/docs/) — Tracing, metrics, and logs.
- [Prometheus Documentation](https://prometheus.io/docs/) — Metrics monitoring.
- [Grafana Documentation](https://grafana.com/docs/) — Observability dashboards.
- [Jaeger Documentation](https://www.jaegertracing.io/docs/) — Distributed tracing.
- [Zipkin Documentation](https://zipkin.io/) — Distributed tracing.
- [Elastic Observability](https://www.elastic.co/observability) — Logs, metrics, and traces.
- [Sentry Documentation](https://docs.sentry.io/) — Error monitoring.
- [Google SRE Workbook](https://sre.google/workbook/table-of-contents/) — Operational practices.
- [PagerDuty Incident Response](https://response.pagerduty.com/) — Incident management practices.

## 13. Architecture Documentation and Diagrams

- [C4 Model](https://c4model.com/) — Architecture diagramming.
- [Structurizr](https://structurizr.com/) — Architecture diagrams as code.
- [PlantUML](https://plantuml.com/) — UML and architecture diagrams.
- [Mermaid Documentation](https://mermaid.js.org/) — Text-based diagrams.
- [Graphviz Documentation](https://graphviz.org/documentation/) — Graph visualization.
- [Diagrams as Code](https://diagrams.mingrammer.com/) — Infrastructure and architecture diagrams using Python.
- [arc42](https://arc42.org/) — Architecture documentation structure.
- [ADR GitHub Repository](https://adr.github.io/) — Architecture Decision Record resources.

## 14. Programming Language and Runtime Architecture References

Use the language-specific resources relevant to the actual implementation.

### JavaScript and TypeScript

- [Node.js](https://nodejs.org/docs/latest/api/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [NestJS](https://docs.nestjs.com/)
- [Express](https://expressjs.com/)
- [Fastify](https://fastify.dev/docs/latest/)
- [Deno](https://docs.deno.com/)
- [Bun](https://bun.sh/docs)

### Python

- [Python](https://docs.python.org/3/)
- [FastAPI](https://fastapi.tiangolo.com/)
- [Django](https://docs.djangoproject.com/)
- [Flask](https://flask.palletsprojects.com/)
- [Pydantic](https://docs.pydantic.dev/)

### Java and Kotlin

- [Java](https://docs.oracle.com/en/java/)
- [Spring Framework](https://docs.spring.io/spring-framework/reference/)
- [Spring Boot](https://docs.spring.io/spring-boot/index.html)
- [Kotlin](https://kotlinlang.org/docs/home.html)
- [Ktor](https://ktor.io/docs/)
- [Quarkus](https://quarkus.io/guides/)

### Go

- [Go](https://go.dev/doc/)
- [Go net/http](https://pkg.go.dev/net/http)
- [Gin](https://gin-gonic.com/en/docs/)
- [Chi](https://go-chi.io/)
- [Echo](https://echo.labstack.com/)

### Rust

- [Rust](https://doc.rust-lang.org/)
- [Axum](https://docs.rs/axum/latest/axum/)
- [Actix Web](https://actix.rs/docs/)
- [Tokio](https://tokio.rs/)

### C and C++

- [C Documentation](https://en.cppreference.com/w/c)
- [C++ Documentation](https://en.cppreference.com/w/)
- [Boost Documentation](https://www.boost.org/doc/)
- [Drogon](https://github.com/drogonframework/drogon)
- [Crow](https://crowcpp.org/)

### C# and .NET

- [Microsoft .NET](https://learn.microsoft.com/en-us/dotnet/)
- [ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)

### PHP

- [PHP Documentation](https://www.php.net/docs.php)
- [Laravel](https://laravel.com/docs)
- [Symfony](https://symfony.com/doc/current/index.html)

### Ruby

- [Ruby Documentation](https://www.ruby-lang.org/en/documentation/)
- [Ruby on Rails](https://guides.rubyonrails.org/)
- [Grape](https://github.com/ruby-grape/grape)

### Swift and Objective-C

- [Swift Documentation](https://www.swift.org/documentation/)
- [Apple Developer Documentation](https://developer.apple.com/documentation/)
- [Vapor](https://docs.vapor.codes/)

### Dart

- [Dart Documentation](https://dart.dev/guides)
- [Dart Server Development](https://dart.dev/server)
- [Shelf](https://pub.dev/packages/shelf)
- [Dart Frog](https://dartfrog.vgv.dev/)

### Elixir and Erlang

- [Elixir Documentation](https://hexdocs.pm/elixir/)
- [Phoenix Framework](https://hexdocs.pm/phoenix/overview.html)
- [Erlang Documentation](https://www.erlang.org/doc/)

### Scala

- [Scala Documentation](https://docs.scala-lang.org/)
- [Play Framework](https://www.playframework.com/documentation/latest/Home)
- [Akka Documentation](https://doc.akka.io/)

### Clojure

- [Clojure Documentation](https://clojure.org/guides/getting_started)
- [Ring](https://github.com/ring-clojure/ring)
- [Reitit](https://github.com/metosin/reitit)

### R

- [R Documentation](https://www.r-project.org/other-docs.html)
- [Plumber](https://www.rplumber.io/)

## 15. Mobile, Desktop, and Edge Architecture

- [Flutter Architecture Guide](https://docs.flutter.dev/app-architecture) — Flutter application architecture.
- [Flutter Documentation](https://docs.flutter.dev/) — Cross-platform application development.
- [Android Architecture Recommendations](https://developer.android.com/topic/architecture) — Android application architecture.
- [Android Developers](https://developer.android.com/) — Android platform architecture and APIs.
- [Apple Developer Documentation](https://developer.apple.com/documentation/) — iOS, macOS, and Apple platform development.
- [SwiftUI Documentation](https://developer.apple.com/documentation/swiftui) — Declarative Apple application UI architecture.
- [React Native Documentation](https://reactnative.dev/docs/getting-started) — Cross-platform mobile applications.
- [Kotlin Multiplatform](https://kotlinlang.org/docs/multiplatform.html) — Shared application logic across platforms.
- [Tauri Documentation](https://v2.tauri.app/) — Desktop application architecture.
- [Electron Documentation](https://www.electronjs.org/docs/latest/) — Cross-platform desktop application architecture.
- [Cloudflare Workers](https://developers.cloudflare.com/workers/) — Edge application architecture.

---

# Reference Usage Guidelines

When applying these examples and references:

1. Identify the actual business problem before selecting an architecture.
2. Identify the system's programming language, runtime, framework, and deployment platform.
3. Separate verified architecture facts from assumptions.
4. Prefer official documentation and established architecture references.
5. Use protocol specifications for protocol behavior.
6. Use platform documentation for platform-specific limits and capabilities.
7. Do not introduce a framework or infrastructure technology simply because it appears in this document.
8. Compare alternatives using the same requirements and quality attributes.
9. Prefer the simplest architecture that satisfies current requirements.
10. Treat distributed systems, microservices, event sourcing, CQRS, and multi-region deployment as deliberate decisions with measurable benefits and costs.
11. Verify important assumptions through prototypes, benchmarks, load tests, and failure tests.
12. Document significant decisions using ADRs.
13. Keep diagrams and architecture documentation aligned with the actual implementation.
14. Revisit architecture when business requirements, workload, operational evidence, or organizational constraints materially change.

The goal is to create systems that are understandable, reliable, secure, maintainable, cost-conscious, and capable of evolving without unnecessary complexity.