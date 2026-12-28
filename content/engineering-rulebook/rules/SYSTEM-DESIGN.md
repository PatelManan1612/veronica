# SYSTEM-DESIGN — Architecture and Distributed Systems Rules

## Adapt to the project stage

- For a new system, identify users, core workflows, constraints, and the first delivery milestone. Record assumptions and choose the simplest architecture that supports them.
- For an existing system, map actual components and data flows. Evaluate changes against current constraints, compatibility, and migration effort.

## 1. Start with requirements

- Clarify functional requirements and quality attributes: availability, latency, throughput, consistency, durability, security, privacy, cost, operability, and maintainability.
- Identify users, actors, trust boundaries, data ownership, and critical workflows.
- Estimate traffic, storage growth, payload sizes, concurrency, and peak patterns when scale affects the design.
- Separate hard requirements from assumptions and future possibilities.
- Define measurable service-level objectives where appropriate.

## 2. Choose the simplest adequate architecture

- Prefer the simplest architecture that meets current requirements and credible near-term growth.
- Do not introduce microservices, event streaming, distributed caches, service meshes, or complex orchestration without a concrete need.
- Consider modular monoliths before splitting services.
- Define service boundaries around domain ownership and independent change/deployment needs.
- Avoid shared database ownership across independently deployed services unless deliberately designed.
- Make dependencies and failure boundaries explicit.

## 3. Data and consistency

- Identify the system of record for every important data entity.
- Choose consistency guarantees intentionally.
- Understand read-after-write, eventual consistency, ordering, duplication, and conflict behavior.
- Design idempotency for retries and at-least-once delivery.
- Use outbox/inbox patterns or equivalent when reliable database-to-message coordination is needed.
- Avoid distributed transactions unless the business requirement justifies their complexity.

## 4. Availability and resilience

- Identify single points of failure and critical dependency chains.
- Set timeouts, bounded retries, backoff, jitter, and concurrency limits.
- Use circuit breakers, bulkheads, queues, and load shedding where justified.
- Define graceful degradation and recovery behavior.
- Plan backups, restore tests, disaster recovery objectives, and failover.
- Distinguish liveness, readiness, and dependency health.
- Avoid retry storms and cascading failures.

## 5. Scalability and performance

- Find the likely bottleneck before scaling.
- Consider horizontal and vertical scaling tradeoffs.
- Design stateless request handling where practical.
- Use caching only with clear ownership, invalidation, freshness, and failure behavior.
- Consider partitioning/sharding only when data volume or throughput justifies the operational cost.
- Bound queues, worker pools, memory, and request sizes.
- Model hotspots, noisy neighbors, and uneven partition distribution.

## 6. Security and governance

- Draw trust boundaries and data flows.
- Apply least privilege and defense in depth.
- Secure service-to-service identity and secrets.
- Minimize sensitive data movement.
- Define auditability and retention needs.
- Consider tenant isolation and cross-tenant access risks.
- Treat third-party systems as failure and trust boundaries.

## 7. Operability

- Define logs, metrics, traces, correlation IDs, dashboards, alerts, and runbooks.
- Alert on user-impacting symptoms and SLO burn, not every noisy internal event.
- Make deployments observable and reversible where possible.
- Plan configuration changes and schema changes for compatibility.
- Define ownership, on-call expectations, and incident response.

## 8. Design review output

For a significant design, document:
- Context and goals.
- Functional and non-functional requirements.
- Assumptions and constraints.
- Proposed components and data flow.
- API and data contracts.
- Failure modes and recovery.
- Security and privacy considerations.
- Capacity assumptions and bottlenecks.
- Cost and operational impact.
- Alternatives considered and why they were rejected.
- Migration and rollout plan.
- Open questions and risks.

Do not present speculative capacity estimates as measured facts.
