---
name: plan-engineering-work
description: "Plans and coordinates software engineering work from requirements through repository inspection, scope definition, milestones, risk analysis, acceptance criteria, and verification. Use when starting a project, planning a feature, investigating a bug, preparing a migration, decomposing a complex task, or deciding how an AI coding agent should execute repository work."
---

# Plan Engineering Work

## Objective

Turn a software engineering request into a clear, evidence-based, and executable plan.

This skill helps an AI agent understand the requested outcome, inspect the actual project, identify affected boundaries, define scope, sequence implementation, anticipate risks, and establish verifiable acceptance criteria.

This skill focuses on planning and execution preparation. It does not authorize destructive operations or replace the engineering standards defined by the applicable rulebooks.

The plan must be appropriate for the actual repository, technology stack, project stage, and risk level.

---

## 1. Required Rules and References

Before applying this workflow, load the applicable authoritative rulebooks using the available MCP rulebook tools:

- `MASTER.md`
- `rules/AI-AGENT-WORKFLOW.md`
- `rules/SYSTEM-DESIGN.md`

Load additional rulebooks when the task crosses into other engineering areas.

Examples:

| Task area               | Additional rulebooks                           |
| ----------------------- | ---------------------------------------------- |
| Frontend implementation | UI design, frontend engineering, design system |
| Backend implementation  | Backend engineering, API design                |
| Database changes        | Database engineering, data modeling            |
| Architecture changes    | System design, API design, database            |
| Testing strategy        | Testing                                        |
| Performance work        | Performance and optimization                   |
| Deployment and release  | Infrastructure, delivery, operations           |
| Documentation           | Technical documentation                        |

Use the actual rulebook names and paths exposed by the MCP server. Do not assume that a rulebook exists merely because it appears in this list.

Read [references/example.md](references/example.md) when a worked scenario, planning template, or concrete example would improve the result.

The rulebooks define authoritative standards. This skill defines the planning workflow. The examples demonstrate possible applications.

---

## 2. Determine the Requested Deliverable

First determine what the user expects.

Possible deliverables include:

- A short implementation plan.
- A detailed technical execution plan.
- A milestone-based feature breakdown.
- A bug investigation plan.
- A migration or rollout plan.
- A project architecture and initial delivery plan.
- An implementation-ready task breakdown.
- A risk and verification assessment.
- A recommendation without repository changes.

Do not automatically produce a long project plan when the user only needs a small task breakdown.

Do not start implementing code when the user explicitly asks only for planning or investigation.

If the user asks for implementation and planning is only an internal preparation step, keep the plan proportional and proceed according to the task.

---

## 3. Understand the Outcome

### Step 1: Identify the Goal

Establish:

- The problem or opportunity.
- The intended user or system.
- The desired behavior or outcome.
- The reason the work is necessary.
- The expected definition of success.

Describe the outcome in terms of observable behavior rather than prematurely selecting an implementation.

### Step 2: Classify the Work

Determine whether the task is:

- Greenfield development.
- Feature enhancement.
- Bug fix.
- Refactoring.
- Investigation.
- Performance optimization.
- Migration.
- Maintenance.
- Documentation.
- Operational or deployment work.

Identify secondary work when the request spans multiple categories.

### Step 3: Extract Requirements

Separate requirements into:

**Functional requirements**

- User-visible behavior.
- Business rules.
- Inputs and outputs.
- Workflows and state transitions.
- Expected success and failure behavior.

**Non-functional requirements**

- Performance.
- Security and privacy.
- Reliability and availability.
- Accessibility and usability.
- Scalability.
- Maintainability.
- Compatibility.
- Operational constraints.

**Project constraints**

- Required language and framework.
- Existing architecture.
- Supported platforms.
- API and data contracts.
- Budget or timeline.
- Dependencies and integrations.
- Deployment environment.

### Step 4: Identify Non-Goals

Explicitly identify work that should not be included.

Examples:

- No authentication redesign.
- No unrelated UI redesign.
- No database engine replacement.
- No changes to existing public API behavior.
- No dependency upgrade unless required.

Do not assume every adjacent improvement is part of the requested task.

### Step 5: Separate Facts from Unknowns

Classify information as:

- Confirmed by the user.
- Confirmed by repository inspection.
- Confirmed by tests or runtime behavior.
- Assumed for planning.
- Unknown and requiring investigation.

Document assumptions that could affect correctness, security, compatibility, or scope.

Ask a clarification question only when the missing information materially changes the plan or makes safe progress impossible.

---

## 4. Inspect the Current Project

### Existing Project

Inspect the relevant repository before defining implementation steps.

Start with:

1. Repository instructions and project-specific guidance.
2. Directory structure and entry points.
3. Package manifests and dependency configuration.
4. Relevant modules and their callers.
5. Existing data models and API contracts.
6. Related tests and fixtures.
7. Build, lint, and deployment configuration.
8. Relevant documentation and previous decisions.

Inspect the actual execution path of the affected behavior.

For example, a UI feature may involve a component, route, state provider, API client, backend endpoint, service, and database model. Planning only the component change would miss important dependencies.

Do not inspect the entire repository indiscriminately. Follow the relevant dependency and behavior boundaries.

### Greenfield Project

Identify the minimum information needed to start safely:

- Product purpose and primary users.
- Core use cases.
- Required platforms.
- Language and framework constraints.
- Data sources and persistence needs.
- Authentication and authorization requirements.
- External integrations.
- Deployment target.
- Minimum operational and testing requirements.

If some choices remain open, identify the options and their consequences rather than inventing decisions.

### Incomplete Context

If repository access or required documentation is unavailable:

- State what was inspected.
- Identify what remains unknown.
- Do not fabricate repository details.
- Produce a conditional plan when useful.
- Mark steps that require further inspection before implementation.

---

## 5. Define the Technical Scope

### Step 1: Identify Affected Boundaries

Consider the relevant areas:

- User interface and client state.
- Routing and navigation.
- API endpoints and contracts.
- Business and domain logic.
- Database schema and data access.
- Authentication and authorization.
- External services and integrations.
- Background jobs and event processing.
- Infrastructure and deployment.
- Logging, metrics, and monitoring.
- Documentation and operational procedures.

Include only the boundaries that are relevant to the task.

### Step 2: Identify Dependencies

Determine:

- Which components depend on the affected code?
- Which interfaces must change?
- Which systems provide required data?
- Which tasks depend on other tasks?
- Are external providers, credentials, permissions, or infrastructure required?
- Could other teams or consumers be affected?

### Step 3: Define Compatibility Requirements

Consider:

- Existing users and workflows.
- Public and internal API consumers.
- Persisted data and historical records.
- Mobile or browser client versions.
- Third-party integrations.
- Runtime and framework compatibility.
- Existing deployment environments.

Identify whether the change is backward-compatible, conditionally compatible, or breaking.

### Step 4: Define the Smallest Useful Scope

Prefer a plan that delivers the requested outcome without unnecessary architecture or infrastructure.

Do not include:

- Unrequested features.
- Broad cleanup unrelated to the task.
- Speculative abstractions.
- Optional dependency upgrades.
- Premature scalability work.
- Redesigns that do not contribute to the required outcome.

---

## 6. Analyze Risks and Decisions

For each material risk, identify its impact and mitigation.

Consider the following categories:

| Category              | Questions to investigate                                   |
| --------------------- | ---------------------------------------------------------- |
| Correctness           | Could the change produce incorrect business behavior?      |
| Security              | Could it expose data or bypass authorization?              |
| Privacy               | Could sensitive information be collected or exposed?       |
| Data                  | Could records be lost, duplicated, or corrupted?           |
| Compatibility         | Could existing consumers stop working?                     |
| Performance           | Could latency, memory, or resource usage worsen?           |
| Reliability           | Could retries, failures, or concurrency cause problems?    |
| Operations            | Could deployment or rollback become difficult?             |
| External dependencies | Could provider behavior or availability block delivery?    |
| Maintainability       | Could the implementation introduce unnecessary complexity? |

Classify risks proportionally:

- **Low:** limited impact and straightforward recovery.
- **Medium:** meaningful impact requiring planned mitigation.
- **High:** significant security, data, availability, or compatibility impact.
- **Critical:** potentially irreversible or severe impact requiring explicit review and authorization.

Do not use risk labels as decoration. Explain the actual consequence and mitigation.

### Decision Handling

For important decisions:

1. Describe the decision.
2. Identify relevant alternatives.
3. Compare trade-offs.
4. State the recommended option and rationale.
5. Identify whether approval is required.

Use the project's architecture decision record format when the decision is significant and the project maintains such records.

---

## 7. Sequence the Work

Break non-trivial tasks into ordered milestones.

A useful milestone may include:

- Objective.
- Dependencies.
- Affected areas.
- Concrete implementation tasks.
- Acceptance criteria.
- Verification method.
- Risks or rollback considerations.

### Common Milestone Structure

Adapt this structure to the task instead of applying it mechanically.

1. **Discovery and design**
   - Confirm requirements.
   - Inspect affected code and contracts.
   - Resolve critical assumptions.
   - Agree on required design decisions.

2. **Data and interface foundations**
   - Define schemas, models, or contracts.
   - Plan migrations and compatibility.
   - Establish validation and error behavior.

3. **Core implementation**
   - Implement business or domain behavior.
   - Integrate affected services and components.
   - Handle failure and edge cases.

4. **User-facing or consuming integration**
   - Connect UI, clients, or downstream consumers.
   - Implement relevant states and error handling.
   - Preserve compatibility.

5. **Testing and verification**
   - Add focused tests.
   - Run relevant checks.
   - Verify acceptance criteria and regression behavior.

6. **Delivery and rollout**
   - Update documentation.
   - Prepare deployment or migration steps.
   - Add monitoring where appropriate.
   - Define rollback or recovery.

For a small change, combine milestones or use a shorter sequence.

### Make Tasks Executable

Avoid vague tasks such as:

- "Improve backend."
- "Handle security."
- "Make it responsive."
- "Add proper testing."

Prefer concrete tasks such as:

- "Add authorization checks to the team invitation creation and revocation endpoints."
- "Add a regression test for repeated checkout submissions using the same idempotency key."
- "Verify the mobile layout at the project's supported narrow viewport."
- "Test the migration against a representative copy of existing records."

---

## 8. Define Acceptance Criteria and Verification

Every meaningful milestone must have observable completion criteria.

Use clear conditions such as:

- Given a valid invitation, an authorized administrator can create it.
- Given an expired invitation, the acceptance workflow rejects it without changing team membership.
- Given an unauthorized request, the endpoint returns the project's expected authorization response.
- Given repeated checkout submissions, the same order cannot produce duplicate charges.
- Given a valid migration, existing records remain accessible and retain their intended values.

### Verification Methods

Select methods appropriate to the actual system:

- Unit tests.
- Integration tests.
- API and contract tests.
- Database migration tests.
- UI and accessibility checks.
- End-to-end tests.
- Performance tests.
- Security checks.
- Build, lint, and type checks.
- Runtime smoke tests.
- Manual verification.
- Monitoring and operational checks.

Specify which checks provide evidence for each acceptance criterion.

Do not claim that a criterion is verified simply because a related test passes.

---

## 9. Plan for Delivery and Recovery

For changes that affect production behavior, data, or infrastructure, consider:

- Deployment dependencies.
- Configuration and environment variables.
- Feature flags or staged rollout.
- Database migration ordering.
- Backward and forward compatibility.
- Monitoring and alerting.
- Rollback and recovery procedures.
- External provider behavior.
- Data repair requirements.

### Migration Planning

For data or schema changes:

1. Identify existing data and consumers.
2. Define the target schema or representation.
3. Determine whether the migration is backward-compatible.
4. Plan migration and backfill ordering.
5. Define validation and integrity checks.
6. Identify rollback or forward-recovery options.
7. Consider long-running operations and deployment coordination.

Never assume that reverting application code also safely reverses a data migration.

### Rollback Planning

A rollback plan should state:

- What can be reverted?
- What data or external side effects cannot be reversed?
- What compatibility requirements must remain in place?
- How will the system be restored or repaired?
- Who must approve the action?

If rollback is not safe, identify a forward-recovery strategy.

---

## 10. Produce the Plan

Use the shortest format that communicates the necessary information.

### Small Task

Return:

- Goal.
- Relevant inspection findings.
- Implementation steps.
- Acceptance criteria.
- Verification.

### Medium Task

Return:

- Goal and scope.
- Relevant repository findings.
- Assumptions and non-goals.
- Affected components.
- Ordered tasks.
- Risks and mitigations.
- Acceptance criteria.
- Verification plan.

### Complex or High-Risk Task

Return:

- Executive summary.
- Confirmed facts and unknowns.
- Goals and non-goals.
- Current architecture and affected boundaries.
- Proposed technical approach and alternatives.
- Dependencies and decisions.
- Milestones and task ownership, where known.
- Risk assessment and mitigations.
- Migration and rollout plan.
- Rollback or recovery strategy.
- Acceptance criteria.
- Verification and operational evidence.
- Open questions and approvals.

Do not invent task owners, delivery dates, estimates, or project constraints. Mark them as undecided when they are unknown.

---

## 11. Execution Handoff

If the plan will be used by another AI agent or developer, make it implementation-ready.

Include:

- Relevant repository paths discovered during inspection.
- Existing conventions and utilities to reuse.
- Interfaces and dependencies that must remain compatible.
- Explicit implementation boundaries.
- Expected outputs.
- Required tests and checks.
- Known risks and assumptions.
- Actions requiring approval.

Avoid vague instructions such as "follow best practices." State the relevant behavior or point to the applicable rulebook.

If the next agent needs to inspect a file before changing it, say so explicitly rather than pretending its contents are known.

---

## 12. Final Quality Checklist

Before presenting the plan, verify:

- [ ] The expected outcome is clear.
- [ ] The work type and project stage are identified.
- [ ] Relevant project instructions and rulebooks are considered.
- [ ] Repository-specific findings are based on actual inspection.
- [ ] Confirmed facts are separated from assumptions and unknowns.
- [ ] Scope and non-goals are explicit.
- [ ] Affected boundaries and dependencies are identified.
- [ ] Work is sequenced in dependency order.
- [ ] Tasks are concrete and independently verifiable where practical.
- [ ] Risks and mitigations are included.
- [ ] Acceptance criteria describe observable behavior.
- [ ] Verification methods are appropriate to the task.
- [ ] Migration, rollout, and recovery are considered when relevant.
- [ ] No unsupported estimates, owners, commands, or repository details are invented.
- [ ] The plan is proportional to the task.

---

## Expected Output

The final plan should help a developer or AI coding agent answer five questions:

1. **What** needs to be achieved?
2. **Where** in the system does the work belong?
3. **How** should the work be sequenced?
4. **What could go wrong**, and how will it be controlled?
5. **How will completion be proven?**

A good plan reduces uncertainty before implementation. It should make the next action clear without pretending that unknown details are already established.