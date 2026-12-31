---

name: design-system-architecture
description: "Designs, evaluates, and evolves software architecture, system boundaries, component responsibilities, data ownership, communication patterns, deployment structures, and architectural tradeoffs. Use for new system design, architecture reviews, ADRs, scalability and reliability planning, technology evaluations, or structural changes to existing systems."
---

# Design System Architecture

## Objective

Produce a clear, evidence-based architecture that satisfies functional requirements and measurable quality attributes while keeping complexity, risks, and tradeoffs explicit.

This skill guides architecture design and evaluation across programming languages, frameworks, runtimes, databases, communication protocols, infrastructure platforms, and deployment models.

It must use the applicable engineering rulebooks as authoritative standards.

The objective is not to introduce the most sophisticated architecture. It is to choose an architecture that solves the actual problem and can be understood, operated, verified, and evolved.

---

## Workflow

### 1. Understand Requirements and Constraints

Identify:

- Business goals and expected outcomes.
- Users, actors, and system responsibilities.
- Core workflows and important business invariants.
- Functional requirements.
- Quality attributes:
  - Availability
  - Latency
  - Throughput
  - Consistency
  - Durability
  - Security
  - Privacy
  - Scalability
  - Maintainability
  - Operability
  - Cost
- Expected workload and growth.
- Compliance and data residency requirements.
- Team size and technical capabilities.
- Delivery timeline and budget.
- Existing platform and integration constraints.

Separate information into:

- Verified facts
- Assumptions
- Constraints
- Unknowns requiring investigation

Do not invent traffic estimates, availability targets, or business requirements.

When quality goals are unclear, state the uncertainty and identify what must be established before making a high-impact decision.

### 2. Inspect the Current System

For an existing system, inspect the actual implementation and deployment architecture before proposing changes.

Review relevant areas:

- Repository structure and application entry points.
- Existing components, modules, and dependency relationships.
- Business-domain boundaries.
- Data ownership, database schemas, and data flows.
- APIs, event contracts, and external integrations.
- Authentication and authorization boundaries.
- Background jobs, queues, and scheduled tasks.
- Deployment configuration and infrastructure.
- Logs, metrics, traces, and operational dashboards.
- Known incidents, bottlenecks, and reliability problems.
- Existing architectural decisions and migration constraints.

For a new system:

- Identify the minimum viable architecture.
- Establish initial domain boundaries.
- Identify critical integrations and data ownership.
- Avoid adding infrastructure before requirements justify it.

Never present an assumed architecture as an inspected fact.

### 3. Model the System

Describe the system at the level needed to make the decision.

Identify:

- External actors and systems.
- Major components and their responsibilities.
- Data stores and authoritative data owners.
- Synchronous communication paths.
- Asynchronous communication paths.
- Trust boundaries.
- Failure domains.
- Deployment boundaries.
- Critical user workflows.

Use appropriate architecture views where they add clarity:

- System context diagram.
- Container or service diagram.
- Component diagram.
- Data-flow diagram.
- Sequence diagram.
- Deployment diagram.
- Domain model.
- Dependency graph.

Keep diagrams consistent with the actual or proposed design.

Do not add components to a diagram simply to make the architecture appear comprehensive.

### 4. Define Boundaries and Data Ownership

For every major component:

- State its responsibility.
- Identify what it owns.
- Identify what it does not own.
- Define its inputs and outputs.
- Identify its dependencies.
- Define its data ownership.
- Define its external contracts.
- Describe failure behavior.

Identify the source of truth for each important business entity.

Distinguish authoritative data from:

- Replicas
- Caches
- Search indexes
- Materialized views
- Event projections
- Derived data

Define consistency requirements and transaction boundaries.

Avoid shared ownership of business facts without explicit coordination rules.

### 5. Select Architecture and Communication Patterns

Evaluate appropriate architecture styles and patterns.

Consider where relevant:

- Modular monolith
- Layered architecture
- Hexagonal architecture
- Clean architecture
- Microservices
- Service-oriented architecture
- Event-driven architecture
- Serverless architecture
- CQRS
- Event sourcing
- Plugin-based architecture
- Distributed systems
- Client-server and peer-to-peer models

Evaluate communication options:

- REST
- GraphQL
- gRPC
- RPC
- WebSockets
- Message queues
- Event streams
- Pub/sub
- Batch processing
- Scheduled synchronization

Compare credible alternatives, including a simpler baseline.

Evaluate:

- Functional fit
- Quality attributes
- Complexity
- Team capability
- Infrastructure requirements
- Operational overhead
- Security
- Cost
- Failure isolation
- Migration impact
- Reversibility

Do not recommend microservices, distributed databases, Kubernetes, event sourcing, or multi-cloud infrastructure without a concrete requirement.

### 6. Design Data Flow and Failure Behavior

For each critical workflow:

- Identify the initiating actor or component.
- Trace the request or event through the system.
- Identify authoritative writes.
- Identify derived data updates.
- Define synchronous and asynchronous steps.
- Identify external dependencies.
- Define transaction boundaries.
- Define idempotency requirements.
- Define timeout and retry behavior.
- Identify possible partial failures.
- Define compensation or recovery behavior.

Consider:

- Outbox and inbox patterns.
- Sagas and compensating actions.
- Circuit breakers.
- Bulkheads.
- Backpressure.
- Dead-letter handling.
- Reconciliation processes.
- Cache invalidation.
- Duplicate event handling.

Use these patterns only where they solve a real problem.

### 7. Design for Quality Attributes

For each important quality attribute, identify the architectural mechanisms that support it.

Examples:

| Quality attribute | Possible design considerations                            |
| ----------------- | --------------------------------------------------------- |
| Availability      | Redundancy, failover, health checks, graceful degradation |
| Latency           | Caching, fewer network hops, asynchronous processing      |
| Throughput        | Concurrency, batching, partitioning, resource pooling     |
| Consistency       | Transaction boundaries, coordination, versioning          |
| Durability        | Persistent storage, replication, backup and restore       |
| Security          | Trust boundaries, least privilege, encryption             |
| Scalability       | Horizontal scaling, partitioning, workload isolation      |
| Maintainability   | Clear boundaries, modularity, documented contracts        |
| Operability       | Logs, metrics, traces, alerts, runbooks                   |
| Cost              | Resource sizing, managed services, workload optimization  |

Do not claim a quality attribute is guaranteed merely because a particular technology is selected.

Explain the mechanisms, limitations, and verification requirements.

### 8. Design for Deployment and Operations

Define:

- Runtime and hosting model.
- Deployment units.
- Network and security boundaries.
- Configuration management.
- Secret management.
- Resource allocation.
- Scaling strategy.
- Health and readiness checks.
- Observability requirements.
- Deployment strategy.
- Rollback or forward-repair plan.
- Backup and restore requirements.
- Disaster recovery expectations.
- Operational ownership.

Consider the capabilities and limitations of the actual deployment platform.

Avoid designing infrastructure that the team cannot reasonably operate.

### 9. Evaluate Risks and Record Decisions

For significant architecture decisions:

- Describe the problem.
- List decision drivers.
- Compare realistic alternatives.
- Include the simplest viable baseline.
- Explain the selected option.
- Document positive and negative consequences.
- Identify security and reliability risks.
- Identify migration and operational costs.
- Define verification evidence.
- Define conditions that would trigger reconsideration.

Create an ADR when the decision has meaningful long-term consequences.

Prefer reversible choices when uncertainty is high.

### 10. Plan Migration and Evolution

For existing systems:

- Identify affected components and consumers.
- Identify compatibility requirements.
- Define old/new coexistence behavior.
- Plan database and contract migrations.
- Define backfills and reconciliation.
- Plan rollout and monitoring.
- Define rollback or forward-repair.
- Define legacy removal criteria.

Use incremental migration when it reduces risk.

Avoid introducing simultaneous breaking changes across dependent components.

### 11. Verify the Architecture

Select verification methods according to the risk.

Possible methods include:

- Proof-of-concept implementation.
- Load and stress testing.
- Capacity modeling.
- Failure injection.
- Recovery testing.
- Security and threat modeling.
- Contract testing.
- Compatibility testing.
- Migration rehearsal.
- Backup restoration.
- Dependency and integration testing.
- Cost estimation.

Compare measured results with quality goals.

Clearly distinguish measured evidence from estimates and assumptions.

### 12. Report the Design

Provide a concise but complete architecture report containing:

1. Problem and goals.
2. Requirements and constraints.
3. Assumptions and unknowns.
4. Current-state findings, if applicable.
5. Proposed architecture.
6. Components and responsibilities.
7. Data ownership and data flow.
8. Communication patterns.
9. Quality attribute considerations.
10. Security and reliability design.
11. Deployment and operational considerations.
12. Alternatives and tradeoffs.
13. Migration and rollout plan.
14. Verification plan.
15. Residual risks.
16. ADRs or decision records where appropriate.

Use diagrams when they materially improve understanding.

Do not claim a design has been implemented or verified unless the relevant work was actually completed.

---

## Required Rules

Load these rulebook files before applying this workflow (`get_rule`, or `get_master_rules` for `MASTER.md`):

- `MASTER.md`
- `rules/SYSTEM-DESIGN.md`
- `rules/PERFORMANCE.md`
- `rules/DEVOPS.md`

Load additional rulebooks when the task crosses into other engineering areas.

Examples:

- API and service contracts: `rules/API-DESIGN.md`
- Backend implementation: `rules/BACKEND.md`
- Frontend architecture: `rules/FRONTEND.md`
- Security and threat modeling: `rules/SECURITY.md`
- Data modeling: `rules/DATABASE.md` or the applicable data rulebook
- Testing strategy: `rules/TESTING.md`
- UI and design systems: `rules/UI-DESIGN.md`

Only load files that exist in the rulebook catalog. Do not assume an unavailable rulebook exists.

---

## References

Read [references/example.md](references/example.md) when practical scenarios, architecture patterns, decision records, or technology-specific references would help apply this workflow.

The examples provide guidance, not mandatory templates.

Adapt them to:

- Actual business requirements.
- Existing system behavior.
- Programming language and runtime.
- Framework and infrastructure.
- Team capabilities.
- Deployment environment.
- Security and compliance requirements.
- Measured workload and operational evidence.

Do not load every external reference automatically. Select the relevant standards and documentation for the architecture being designed.

---

## Completion Criteria

Architecture work is complete when:

- Requirements and constraints are understood.
- Boundaries and ownership are explicit.
- The proposed architecture is justified.
- Important data flows and failure modes are covered.
- Quality attributes are addressed.
- Security and operational requirements are considered.
- Alternatives and tradeoffs are documented.
- Migration and verification plans are clear.
- Residual risks and unknowns are stated.
