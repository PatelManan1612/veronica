# SYSTEM-DESIGN — Architecture and System Design Rules

**Scope:** System boundaries, component responsibilities, data flows, quality attributes, architectural styles, tradeoffs, reliability, scalability, security, evolution, and architecture decisions.

These rules define standards for designing new systems, evaluating existing architectures, and making structural changes. They apply across programming languages, frameworks, deployment platforms, databases, communication protocols, and infrastructure technologies.

---

## 1. Requirements and Quality Attributes

- Separate functional requirements from quality attributes.
- Identify the actors, business workflows, system responsibilities, and expected outcomes.
- Evaluate quality attributes including:
  - Availability
  - Latency
  - Throughput
  - Consistency
  - Durability
  - Scalability
  - Security
  - Privacy
  - Reliability
  - Maintainability
  - Operability
  - Interoperability
  - Portability
  - Cost efficiency
- Make quality goals measurable wherever possible.
- Define SLOs, latency budgets, capacity targets, RPO, and RTO where relevant.
- Identify technical and organizational constraints:
  - Team size and experience
  - Delivery deadlines
  - Existing systems and dependencies
  - Compliance and regulatory requirements
  - Infrastructure and platform limitations
  - Budget and operational capabilities
  - Data residency and retention requirements
- Separate verified facts, assumptions, constraints, and unknowns.
- Do not choose architecture based on trends, popularity, or technology preference alone.
- Prioritize business requirements and measurable quality attributes.

**Project-stage adaptation:**

- For a new system, choose the simplest architecture that satisfies known requirements and allows reasonable evolution.
- For an existing system, understand its current behavior, dependencies, operational history, and constraints before proposing structural changes.
- For small systems, avoid distributed-system complexity unless a concrete requirement justifies it.
- For prototypes, optimize for learning and validation without presenting prototype decisions as production-ready architecture.
- For mature systems, prioritize compatibility, migration safety, operational stability, and incremental improvement.

---

## 2. Architecture Styles and Structural Decisions

- Choose an architectural style according to system requirements rather than convention.
- Evaluate relevant options, including:
  - Modular monolith
  - Layered architecture
  - Hexagonal architecture
  - Clean architecture
  - Onion architecture
  - Microservices
  - Service-oriented architecture
  - Event-driven architecture
  - Serverless architecture
  - Client-server architecture
  - Peer-to-peer architecture
  - CQRS
  - Event sourcing
  - Data-oriented architecture
  - Plugin-based architecture
  - Distributed systems
  - Hybrid architectures
- Understand the operational and organizational cost of each option.
- Avoid introducing microservices solely to organize code into smaller units.
- Avoid unnecessary abstraction layers and architectural patterns.
- Prefer modularity and explicit boundaries before introducing distributed deployment.
- Distinguish logical architecture from physical deployment architecture.
- Document why a selected architecture is appropriate.
- Define conditions that would justify changing the architecture later.

**Project-stage adaptation:**

- A modular monolith is a valid long-term architecture when it meets business and operational requirements.
- Microservices are justified when independent deployment, scaling, ownership, fault isolation, or domain boundaries provide measurable benefits.
- Serverless architectures should account for execution limits, cold starts, concurrency, platform dependencies, and cost.
- Event-driven architectures should account for eventual consistency, duplicate delivery, ordering, and operational complexity.

---

## 3. Boundaries, Responsibilities, and Ownership

- Define clear component boundaries and responsibilities.
- Give each component a focused and understandable purpose.
- Assign ownership for business capabilities and authoritative data.
- Identify what each component owns and what it explicitly does not own.
- Keep interfaces explicit:
  - Inputs
  - Outputs
  - Data contracts
  - Error behavior
  - Authentication and authorization
  - Versioning expectations
  - Timeout and retry behavior
- Minimize unnecessary coupling between components.
- Prefer stable contracts over shared internal implementation details.
- Avoid circular dependencies.
- Avoid shared mutable state across unrelated components.
- Do not allow multiple components to independently own conflicting versions of the same business fact.
- Keep business rules close to the domain or component responsible for enforcing them.
- Distinguish domain boundaries from deployment boundaries.
- Evaluate whether a boundary should be a module, package, process, service, or independently deployed system.

**Boundary review:**

- Can the component's responsibility be explained clearly?
- Does it have a clear owner?
- Are its dependencies explicit?
- Can its behavior be tested independently?
- Can its contract evolve without exposing internal implementation?
- Does the boundary reduce complexity rather than introduce it?

---

## 4. Data Ownership and Consistency

- Identify the authoritative source of truth for every important business fact.
- Distinguish:
  - Primary data
  - Derived data
  - Cached data
  - Replicated data
  - Search indexes
  - Materialized views
  - Event history
  - Temporary state
- Define which component is responsible for creating, updating, and deleting each data domain.
- Choose the consistency model according to business impact.
- Understand the difference between strong consistency, eventual consistency, causal consistency, and other relevant models.
- Define transaction boundaries and business invariants.
- Avoid distributed transactions unless their complexity is justified.
- Consider sagas, compensating actions, and outbox patterns when workflows cross service boundaries.
- Plan schema evolution, migrations, backfills, and data repair.
- Define rollback and forward-repair strategies.
- Design event handlers and background jobs to tolerate retries and duplicate delivery.
- Define retention, archival, deletion, and audit requirements.
- Consider data ownership when introducing caches, replicas, or multiple databases.
- Do not use caches as authoritative storage unless the architecture explicitly supports that model.

**Data lifecycle:**

- Creation
- Validation
- Persistence
- Replication
- Transformation
- Consumption
- Archival
- Retention
- Deletion

Every stage should have clear ownership and expected failure behavior.

---

## 5. Communication and Integration Patterns

- Select communication patterns based on latency, coupling, reliability, and business requirements.
- Evaluate:
  - Synchronous HTTP APIs
  - GraphQL
  - gRPC and RPC
  - WebSockets
  - Message queues
  - Event streams
  - Pub/sub
  - Shared storage
  - Batch exchange
  - Scheduled synchronization
- Use synchronous communication when an immediate result is required and the dependency is appropriate for the critical path.
- Use asynchronous communication when work can be decoupled or processed independently.
- Avoid chatty synchronous dependencies across critical workflows.
- Define contracts independently from implementation details where practical.
- Document request and response schemas, message envelopes, and error behavior.
- Define timeouts and cancellation behavior.
- Establish retry policies and idempotency requirements.
- Avoid synchronous dependency chains that amplify latency and failure.
- Define how incompatible contract versions are handled.
- Use an anti-corruption layer when integrating systems with incompatible domain models.
- Avoid sharing internal database tables between independently owned services.

---

## 6. Reliability and Failure Design

- Design for partial failure rather than assuming every dependency is always available.
- Identify failure domains and critical dependencies.
- Define user-visible failure behavior.
- Establish timeouts for network and external dependency calls.
- Use bounded retries with exponential backoff and jitter where appropriate.
- Avoid retrying non-idempotent operations without safeguards.
- Use circuit breakers where repeated dependency failure could amplify outages.
- Use bulkheads to isolate critical resources when justified.
- Apply backpressure when incoming work exceeds processing capacity.
- Define overload behavior and graceful degradation.
- Consider redundancy only when it improves the required availability.
- Avoid creating unnecessary single points of failure.
- Define health checks and readiness checks according to actual service responsibilities.
- Plan backup, restore, failover, and disaster recovery procedures.
- Test recovery procedures instead of assuming they work.
- Define safe operational controls:
  - Feature flags
  - Rate limits
  - Kill switches
  - Maintenance modes
  - Queue pausing
  - Traffic shifting
  - Runbooks
- Consider cascading failures caused by shared dependencies, thread pools, connection pools, queues, or resource exhaustion.

---

## 7. Scalability and Performance

- Model expected workload before selecting scaling strategies.
- Consider:
  - Average and peak traffic
  - Burst behavior
  - Read/write distribution
  - Request and response sizes
  - Concurrent users
  - Background workload
  - Data volume
  - Growth expectations
  - Geographic distribution
- Identify bottlenecks through measurements and profiling.
- Distinguish vertical scaling from horizontal scaling.
- Consider workload characteristics before choosing:
  - Caching
  - Queues
  - Partitioning
  - Sharding
  - Replication
  - Read replicas
  - CDN distribution
  - Asynchronous processing
  - Database indexing
  - Resource pooling
- Avoid premature optimization.
- Evaluate end-to-end latency, not just individual component latency.
- Consider network overhead, serialization, database access, and queue delays.
- Plan capacity headroom and saturation signals.
- Understand the scaling limits of selected databases, runtimes, platforms, and third-party services.
- Ensure scaling does not violate data consistency or business invariants.
- Include cost implications in scaling decisions.

---

## 8. Security, Privacy, and Compliance

- Identify trust boundaries and sensitive data flows.
- Perform threat modeling for critical workflows.
- Apply least privilege across users, services, infrastructure, and automation.
- Define authentication and authorization boundaries.
- Encrypt sensitive data in transit and at rest where appropriate.
- Minimize sensitive information shared between components.
- Avoid exposing secrets and personal data through logs, metrics, traces, or error messages.
- Define service-to-service authentication.
- Consider network segmentation and isolation where justified.
- Define key and secret management.
- Consider data residency, retention, deletion, and regulatory obligations early.
- Define audit requirements for security-sensitive operations.
- Protect administrative interfaces and internal APIs.
- Include supply-chain and dependency risks in architecture reviews.
- Consider the security implications of third-party integrations and hosted services.

---

## 9. Deployment, Infrastructure, and Operational Architecture

- Distinguish application architecture from deployment and infrastructure architecture.
- Define runtime environments and deployment boundaries.
- Choose hosting and infrastructure according to workload, reliability, security, and cost.
- Consider:
  - Traditional servers
  - Virtual machines
  - Containers
  - Kubernetes
  - Serverless platforms
  - Platform-as-a-Service
  - Edge computing
  - Hybrid infrastructure
  - Multi-cloud deployments
- Avoid multi-cloud complexity unless a concrete requirement justifies it.
- Define environment-specific configuration.
- Keep secrets outside source code and deployment artifacts.
- Use infrastructure as code where appropriate.
- Define network boundaries, DNS, ingress, egress, and service discovery.
- Plan resource limits and autoscaling behavior.
- Define deployment strategies:
  - Rolling deployment
  - Blue-green deployment
  - Canary release
  - Feature-flagged rollout
  - Immutable deployment
- Define rollback or forward-fix procedures.
- Ensure application architecture remains compatible with deployment constraints.

---

## 10. Observability and Operability

- Design observability into the architecture rather than adding it after incidents occur.
- Define the required:
  - Logs
  - Metrics
  - Distributed traces
  - Audit events
  - Health signals
  - Alerts
- Use correlation and trace identifiers across service boundaries.
- Measure user-visible service outcomes.
- Define SLIs and SLOs for critical capabilities.
- Alert on meaningful symptoms and actionable conditions.
- Monitor dependency health and saturation.
- Track queue depth, processing delay, error rate, and retry volume for asynchronous workflows.
- Ensure operational dashboards support investigation.
- Avoid excessive cardinality in metric labels.
- Avoid logging sensitive data.
- Define ownership for alerts and incident response.
- Document operational procedures and recovery steps.

---

## 11. Architecture Evolution and Migration

- Design for evolution without introducing unnecessary future complexity.
- Prefer reversible decisions when uncertainty is high.
- Make significant architectural changes incrementally where possible.
- Identify dependencies and consumers before changing boundaries.
- Plan data migration, compatibility, and rollback.
- Use expand-and-contract migration patterns when appropriate.
- Avoid simultaneous incompatible changes across dependent services.
- Define how old and new components coexist during migration.
- Use feature flags or traffic routing when they reduce rollout risk.
- Plan backfills and reconciliation for derived data.
- Monitor migration correctness and operational impact.
- Define completion criteria for removing legacy components.
- Avoid permanent dual-write arrangements without a clear consistency strategy.

---

## 12. Architecture Decision Records

Use Architecture Decision Records (ADRs) for significant decisions that affect boundaries, technology choices, data ownership, reliability, deployment, or long-term maintenance.

An ADR should include:

- Title
- Status
- Date
- Context
- Requirements and constraints
- Decision drivers
- Considered options
- Decision
- Positive consequences
- Negative consequences
- Risks
- Verification plan
- Revisit triggers

Do not create an ADR for every minor implementation detail.

Use ADRs to preserve the reasoning behind decisions, not merely document the selected technology.

---

## 13. Verification and Evidence

- Validate architectural assumptions with evidence.
- Use prototypes, benchmarks, load tests, threat models, and failure simulations when risk justifies them.
- Verify critical integration contracts.
- Test failure modes and recovery paths.
- Test migration and compatibility behavior.
- Evaluate security boundaries.
- Review operational readiness.
- Compare actual measurements against quality goals.
- Document unresolved risks and assumptions.
- Avoid presenting unverified estimates as measured results.
- Revisit architecture when actual workload, business requirements, or constraints materially change.

---

## 14. Architecture Review Principles

When evaluating a proposed design:

- Start with the simplest credible baseline.
- Compare alternatives against the same requirements.
- Explain why an option is appropriate.
- Identify operational and organizational costs.
- Distinguish essential complexity from accidental complexity.
- Consider the consequences of failure.
- Consider how the architecture will be tested and operated.
- Consider migration and exit costs.
- Avoid introducing technologies without a clear responsibility.
- Do not assume that more services, databases, queues, or layers automatically improve architecture.

A design is not successful merely because it uses modern technologies. It is successful when it meets requirements with understandable, manageable, and verifiable tradeoffs.

---

## Final System Design Checklist

Before considering architecture work complete, verify:

- [ ] Functional requirements and quality attributes are explicit.
- [ ] Constraints, assumptions, and unknowns are documented.
- [ ] Architecture style is justified by actual requirements.
- [ ] Component boundaries, ownership, and contracts are clear.
- [ ] Data sources of truth and consistency requirements are defined.
- [ ] Communication patterns and failure behavior are documented.
- [ ] Reliability, scalability, and capacity concerns are addressed.
- [ ] Security, privacy, and compliance requirements are considered.
- [ ] Deployment and operational responsibilities are clear.
- [ ] Observability and recovery requirements are defined.
- [ ] Migration, compatibility, and rollout strategies are planned.
- [ ] Significant decisions are recorded in ADRs.
- [ ] Verification evidence and residual risks are stated.