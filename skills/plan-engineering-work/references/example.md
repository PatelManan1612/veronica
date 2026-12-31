# Planning Engineering Work — Practical Examples and Templates

This document provides practical scenarios demonstrating how to apply the `plan-engineering-work` skill.

The examples cover feature development, bug fixes, greenfield projects, migrations, performance improvements, infrastructure changes, and cross-platform engineering.

These are illustrative approaches, not mandatory architectures or implementation instructions. Adapt them to the actual repository, technology stack, business requirements, and risk level.

---

## 1. Planning a New Feature in an Existing SaaS Application

### Scenario

Add team invitations to an existing SaaS application.

Administrators should be able to invite people by email, and invitees should be able to accept invitations and join the team.

### Step 1: Understand the Outcome

**Goal:**
Allow authorized team administrators to invite new or existing users.

**Functional requirements:**

- Administrators can send invitations.
- Invitations have an expiration period.
- Invitees can accept invitations.
- Administrators can revoke pending invitations.
- Duplicate active invitations are handled safely.
- Invitation status is visible to administrators.

**Non-goals:**

- Redesigning authentication.
- Introducing SSO.
- Implementing bulk CSV invitations.
- Changing subscription or billing behavior.

**Open questions:**

- Which roles can invite members?
- Can existing users accept invitations while logged in?
- Can invitations be resent?
- What happens when an invited email already belongs to another team?
- Is there a maximum team size?

### Step 2: Inspect the Repository

Inspect:

- User and team data models.
- Existing membership relationships.
- Authentication and authorization middleware.
- Email delivery integration.
- Team settings UI.
- API route and service conventions.
- Existing tests around membership and permissions.

Do not assume the application uses a particular ORM, database, frontend framework, or email provider.

### Step 3: Identify Affected Boundaries

| Boundary          | Expected impact                              |
| ----------------- | -------------------------------------------- |
| Database          | Invitation records and status                |
| Backend           | Invitation creation, revocation, acceptance  |
| Authentication    | Invitee identity verification                |
| Authorization     | Administrator-only operations                |
| Email integration | Invitation delivery                          |
| Frontend          | Invitation form and pending list             |
| Testing           | Permissions, expiration, duplicate handling  |
| Operations        | Email delivery monitoring and token security |

### Step 4: Create the Execution Plan

**Milestone 1 — Requirements and contracts**

- Confirm invitation permissions and expiration policy.
- Define invitation states.
- Define API request and response contracts.
- Decide how invitation tokens are generated and validated.

Acceptance criteria:

- Invitation lifecycle and permissions are documented.
- API contracts define success and failure responses.
- Token handling does not expose secrets.

**Milestone 2 — Data model**

- Add the invitation entity or equivalent storage structure.
- Define uniqueness and expiration requirements.
- Add the required migration.
- Ensure invitation records are associated with the correct team.

Acceptance criteria:

- Migration succeeds against representative existing data.
- Duplicate active invitations are handled consistently.
- Existing team membership records remain unaffected.

**Milestone 3 — Backend workflow**

- Implement invitation creation.
- Implement revocation and resend behavior.
- Implement invitation acceptance.
- Verify administrator authorization.
- Handle expired and previously accepted invitations.
- Ensure retries cannot create inconsistent membership.

Acceptance criteria:

- Unauthorized users cannot manage invitations.
- Expired invitations cannot be accepted.
- Repeated acceptance does not create duplicate membership.
- Relevant integration tests pass.

**Milestone 4 — Frontend workflow**

- Add the invitation form.
- Add pending invitation listing.
- Add revoke and resend actions if supported.
- Implement loading, empty, success, and failure states.
- Add appropriate form validation and accessibility behavior.

Acceptance criteria:

- Administrators can complete the invitation workflow.
- Errors are communicated clearly.
- UI behavior matches backend permissions and status.

**Milestone 5 — Delivery**

- Update API and user documentation.
- Verify email configuration.
- Add relevant logs and monitoring.
- Deploy through the project's normal release process.

Acceptance criteria:

- End-to-end invitation and acceptance workflows work.
- Expired and revoked invitations are rejected.
- No unauthorized membership changes are possible.

### Step 5: Risk Assessment

| Risk                        | Impact                            | Mitigation                           |
| --------------------------- | --------------------------------- | ------------------------------------ |
| Token leakage               | Account or team access compromise | Secure tokens, avoid logging tokens  |
| Unauthorized invitations    | Privilege escalation              | Server-side role checks              |
| Duplicate acceptance        | Inconsistent membership           | Transactional or idempotent workflow |
| Email delivery failure      | Invitation not received           | Retry and delivery-status handling   |
| Expired invitation accepted | Invalid access                    | Server-side expiration validation    |

### Expected Deliverable

A milestone-based implementation plan with explicit API, database, authorization, UI, testing, and delivery responsibilities.

---

## 2. Planning a Bug Fix in a Payment System

### Scenario

Customers report duplicate charges when checkout requests are retried.

### Step 1: Understand the Problem

**Goal:**
Prevent duplicate payment operations for the same logical checkout attempt.

**Questions to investigate:**

- Does duplication occur after client retries?
- Does it happen after network timeouts?
- Are provider webhooks replayed?
- Are multiple checkout requests processed concurrently?
- Are duplicate payment records created locally, externally, or both?
- Are already-affected customers identified?

Do not assume the payment provider is responsible before examining the request and event flow.

### Step 2: Inspect the Execution Path

Trace:

1. Checkout submission.
2. Request validation.
3. Order creation or retrieval.
4. Payment authorization or capture.
5. Payment provider response.
6. Local order-state transition.
7. Webhook processing.
8. Retry and recovery behavior.

Inspect relevant logs, tests, provider documentation, and existing idempotency mechanisms.

### Step 3: Plan the Fix

**Milestone 1 — Reproduce and diagnose**

- Identify a reproducible duplicate-charge scenario.
- Inspect request IDs and provider transaction references.
- Determine whether duplicate operations originate from requests, retries, or webhook processing.

Acceptance criteria:

- The likely cause is supported by evidence.
- The failing scenario is documented.

**Milestone 2 — Containment**

- Assess whether a temporary retry restriction or operational guard is needed.
- Identify whether existing duplicate charges require manual or automated remediation.
- Obtain authorization before changing production payment behavior.

Acceptance criteria:

- New duplicate operations are reduced or prevented by an approved mitigation.
- Existing affected records are identified.

**Milestone 3 — Corrective implementation**

- Introduce or correct idempotency handling.
- Ensure the logical checkout attempt maps to a stable operation identifier.
- Handle concurrent submissions safely.
- Make webhook processing idempotent.
- Preserve provider and order-state consistency.

Acceptance criteria:

- Repeated requests cannot create duplicate logical payment operations.
- Webhook replays do not repeat the payment side effect.
- Failure and timeout cases are handled correctly.

**Milestone 4 — Regression verification**

- Add tests for repeated submissions.
- Add tests for network timeout and retry behavior.
- Add tests for concurrent requests.
- Add tests for repeated webhook delivery.
- Verify normal checkout behavior.

Acceptance criteria:

- Regression tests pass.
- Existing successful checkout behavior remains intact.

**Milestone 5 — Operational follow-up**

- Review existing duplicate transactions.
- Define customer remediation where necessary.
- Monitor payment failures and duplicate-operation indicators.

### Risk Assessment

- Existing customers may already have duplicate charges.
- Provider and local order states may differ.
- In-flight requests may be affected by the fix.
- An incorrect retry strategy may create additional failures.

### Expected Deliverable

A bug-fix plan that separates diagnosis, containment, corrective implementation, regression testing, and operational remediation.

---

## 3. Planning a Greenfield Application

### Scenario

Build a new internal dashboard from scratch.

The dashboard should display business metrics from existing internal services.

### Step 1: Establish the Product Scope

**Goal:**
Provide employees with a single interface for viewing important operational metrics.

**Initial requirements:**

- User authentication.
- Dashboard overview.
- Metric filtering.
- Data retrieval from internal services.
- Loading, empty, and error states.
- Basic responsive support.

**Non-goals:**

- Replacing existing internal services.
- Building a general-purpose analytics platform.
- Introducing advanced report generation in the first release.

### Step 2: Identify Required Decisions

- Which users will access the dashboard?
- Which data sources are authoritative?
- Are the source services already accessible through APIs?
- What authorization model is required?
- What deployment platform is available?
- Are metrics real-time or periodically refreshed?

### Step 3: Plan the Initial Delivery

**Milestone 1 — Project foundation**

- Establish repository and application structure.
- Configure the required runtime and framework.
- Set up linting, formatting, tests, and build scripts.
- Establish environment configuration.
- Create a minimal runnable application.

Acceptance criteria:

- A clean checkout can install dependencies and build successfully.
- Required configuration is documented.
- The initial application starts using the documented process.

**Milestone 2 — First vertical slice**

- Connect one real data source.
- Implement one metric retrieval flow.
- Display the result in the dashboard.
- Handle loading, empty, and error states.

Acceptance criteria:

- Data flows from the source to the UI.
- API failures are handled without crashing the application.
- The result is verified using representative data.

**Milestone 3 — Authentication and authorization**

- Integrate the approved identity provider.
- Define user access rules.
- Protect dashboard endpoints and views.

Acceptance criteria:

- Unauthorized access is rejected.
- Authorized users can access permitted data.
- Access checks are enforced server-side where required.

**Milestone 4 — Additional metrics**

- Add the next prioritized metric sources.
- Introduce shared UI patterns where justified.
- Add filtering and refresh behavior.

Acceptance criteria:

- Each metric has a defined source and expected behavior.
- Data states and errors are handled consistently.

**Milestone 5 — Operational readiness**

- Add appropriate logging and monitoring.
- Document deployment and configuration.
- Verify the production build.
- Perform an authorized deployment smoke test.

### Planning Principle

Start with one complete, working vertical slice rather than building every layer independently before verifying that the system works end to end.

---

## 4. Planning a Database Schema Migration

### Scenario

An existing application stores customer names in one field. The new requirement is to store first name and last name separately.

### Step 1: Understand the Existing Data

Inspect:

- Current schema.
- Existing records.
- Data consumers and API contracts.
- Search and filtering behavior.
- Reports and exports.
- Background jobs and integrations.
- Validation and application assumptions.

Determine whether the current field contains structured or inconsistent data.

Do not assume that splitting a full name on spaces will produce correct first and last names for every customer.

### Step 2: Define the Target Behavior

- Introduce separate name fields.
- Preserve access to existing customer information.
- Update affected write and read paths.
- Avoid data loss.
- Support a safe migration and deployment sequence.

### Step 3: Plan the Migration

**Milestone 1 — Compatibility preparation**

- Introduce new fields as compatible additions.
- Update application code to support both representations where required.
- Decide which representation is authoritative during the transition.

**Milestone 2 — Backfill**

- Define deterministic transformation rules.
- Identify records requiring manual review.
- Backfill existing data in controlled batches.
- Record failures and skipped records.

**Milestone 3 — Application transition**

- Update write paths.
- Update read paths.
- Update validation, search, exports, and integrations.
- Verify old and new application versions can coexist if rolling deployment requires it.

**Milestone 4 — Validation**

- Compare record counts.
- Verify transformed values.
- Identify null or malformed records.
- Confirm all relevant consumers use the new representation.

**Milestone 5 — Contract cleanup**

- Remove old-field dependencies only after all consumers have migrated.
- Remove the legacy field only when approved and safe.
- Update documentation.

### Risks

- Ambiguous full names.
- Historical records with inconsistent formatting.
- Old application versions still using the original field.
- External integrations relying on the old representation.
- Rollback becoming unsafe after new writes begin.

### Acceptance Criteria

- No customer data is unintentionally lost.
- All required consumers support the new representation.
- Backfill results are validated.
- Deployment and recovery strategy are documented.

### Important Principle

Database migration planning must account for application compatibility, deployment order, and persisted data—not just schema changes.

---

## 5. Planning a Performance Optimization

### Scenario

A product listing API becomes slow as the number of products increases.

### Step 1: Establish the Baseline

Collect evidence:

- Current response latency.
- Query execution time.
- Request volume.
- Database resource utilization.
- Response size.
- Cache behavior.
- Relevant query plans.
- Representative dataset size.

Identify whether the bottleneck is in the database, application, network, serialization, or external dependencies.

### Step 2: Define the Target

Example target:

- Improve response latency for common listing queries.
- Keep filtering and sorting behavior unchanged.
- Avoid excessive database or memory consumption.

Do not invent performance targets. Obtain them from requirements, service objectives, or measured baselines.

### Step 3: Plan the Work

**Milestone 1 — Profiling**

- Reproduce the slow request.
- Inspect database queries and execution plans.
- Identify expensive operations.
- Measure baseline behavior.

**Milestone 2 — Root-cause correction**

Possible actions, depending on evidence:

- Add an appropriate index.
- Reduce unnecessary joins.
- Eliminate N+1 queries.
- Limit selected columns.
- Introduce cursor pagination.
- Reduce repeated external calls.
- Optimize serialization.

Do not apply all of these automatically.

**Milestone 3 — Verification**

- Compare before-and-after latency.
- Test representative query patterns.
- Check memory and database load.
- Verify filtering and sorting behavior.
- Test realistic data volumes.

**Milestone 4 — Rollout**

- Deploy through the normal process.
- Monitor latency and resource utilization.
- Define a rollback or corrective path.

### Acceptance Criteria

- The identified bottleneck is addressed.
- Required behavior remains unchanged.
- Performance improves against a defined baseline.
- No unacceptable regression occurs in resource consumption.

---

## 6. Planning a Cross-Platform Mobile Feature

### Scenario

Add location-based nearby places to an existing mobile application.

The application supports Android and iOS.

### Step 1: Understand the Requirements

- Display nearby places.
- Request location permission.
- Handle denied and permanently denied permissions.
- Provide a manual location fallback.
- Handle unavailable location services.
- Avoid unnecessary background location access.

### Step 2: Inspect the Existing Application

Inspect:

- Mobile framework and supported versions.
- Navigation and state management.
- Existing permission handling.
- Location service integrations.
- API client and data models.
- Platform-specific configuration.
- Android and iOS permission declarations.
- Existing device and widget tests.

### Step 3: Define Platform Boundaries

| Area                  | Android                      | iOS                                  |
| --------------------- | ---------------------------- | ------------------------------------ |
| Permission handling   | Runtime permission model     | Platform authorization model         |
| Configuration         | Manifest declarations        | Usage descriptions and capabilities  |
| Location availability | Device services and provider | Device services and authorization    |
| Testing               | Supported Android devices    | Supported iOS devices and simulators |

Exact implementation requirements depend on the chosen framework and supported OS versions.

### Step 4: Plan Implementation

**Milestone 1 — Permission and capability layer**

- Inspect current permission utilities.
- Define permission states.
- Implement platform-specific configuration.
- Add denied and unavailable handling.

**Milestone 2 — Location retrieval**

- Retrieve the current location when authorized.
- Handle timeouts and provider failures.
- Avoid unnecessary repeated location requests.

**Milestone 3 — Nearby places integration**

- Define the API contract.
- Add request and response models.
- Handle API errors and empty results.
- Implement appropriate location-based filtering.

**Milestone 4 — UI integration**

- Display nearby places.
- Add loading, empty, permission-denied, and error states.
- Provide manual location selection where required.

**Milestone 5 — Platform verification**

- Test permission flows on Android.
- Test permission flows on iOS.
- Verify location retrieval and fallback behavior.
- Test supported OS versions and relevant device conditions.

### Acceptance Criteria

- The feature works on both supported platforms.
- Permission denial does not crash the application.
- Users can access the manual fallback.
- Location is requested only when required.
- Platform-specific behavior is verified.

---

## 7. Planning an External API Integration

### Scenario

An application must integrate with a third-party shipping provider.

### Step 1: Understand the Integration

Determine:

- Required provider operations.
- Authentication mechanism.
- Request and response formats.
- Rate limits and quotas.
- Webhook availability.
- Retry policies.
- Timeout requirements.
- Error codes.
- Sandbox and production environments.

Inspect provider documentation rather than assuming common API behavior.

### Step 2: Define Integration Boundaries

Identify:

- Provider client or adapter.
- Domain service consuming provider functionality.
- Credential management.
- Request validation.
- Error mapping.
- Retry and timeout handling.
- Webhook verification.
- Observability.

### Step 3: Plan Delivery

**Milestone 1 — Contract definition**

- Document required operations.
- Define internal request and response models.
- Define provider error mapping.

**Milestone 2 — Authentication and client**

- Implement secure credential configuration.
- Build the provider client using existing HTTP conventions.
- Add timeout and safe error handling.

**Milestone 3 — Business integration**

- Connect the provider to the relevant business workflow.
- Handle provider failures and retries.
- Preserve internal domain boundaries.

**Milestone 4 — Webhooks**

- Verify signatures where supported.
- Validate event structure.
- Handle duplicate and out-of-order events.
- Make event processing idempotent.

**Milestone 5 — Verification and delivery**

- Test using the provider sandbox.
- Test authentication failure and timeout scenarios.
- Verify retry behavior.
- Document production configuration and operational requirements.

### Acceptance Criteria

- Valid requests reach the provider.
- Credentials are not exposed.
- Provider failures are handled safely.
- Duplicate events do not repeat business side effects.
- Integration behavior is documented and tested.

---

## 8. Planning a Refactoring Task

### Scenario

A large service module contains business logic for customers, subscriptions, and billing.

The goal is to improve maintainability without changing behavior.

### Step 1: Establish Current Behavior

Inspect:

- Public interfaces.
- Existing callers.
- Tests.
- Data dependencies.
- Side effects.
- Transaction boundaries.
- Error behavior.
- Module ownership.

Identify behavior that must remain unchanged.

### Step 2: Define Refactoring Boundaries

**Goal:**
Separate unrelated responsibilities into cohesive modules while preserving existing contracts.

**Non-goals:**

- Rewriting business rules.
- Changing API responses.
- Replacing the database.
- Introducing a new architecture framework.

### Step 3: Plan Incrementally

1. Add or improve characterization tests for important behavior.
2. Identify responsibility boundaries.
3. Extract one responsibility at a time.
4. Preserve existing public interfaces.
5. Update internal callers incrementally.
6. Remove obsolete code only after verifying all references.
7. Run relevant regression tests.

### Acceptance Criteria

- Existing behavior is preserved.
- Relevant regression tests pass.
- Module responsibilities are clearer.
- Public contracts remain compatible.
- No unnecessary dependency or architecture changes are introduced.

### Important Principle

A refactoring plan should explain how behavior will be preserved—not merely how files will be reorganized.

---

## 9. Planning an Authentication and Authorization Change

### Scenario

An application currently supports a single administrator role. It needs multiple roles and resource-level permissions.

### Step 1: Identify Security Requirements

Determine:

- Required roles.
- Permission boundaries.
- Resource ownership rules.
- Tenant isolation requirements.
- Existing user and session behavior.
- API and UI authorization requirements.
- Migration requirements for existing users.

### Step 2: Inspect the Current System

Inspect:

- Identity provider or authentication implementation.
- Session and token handling.
- Authorization middleware.
- Route and service permission checks.
- Existing role storage.
- Background jobs and service accounts.
- Relevant audit logs.

### Step 3: Plan Implementation

**Milestone 1 — Permission model**

- Define roles and permissions.
- Define resource-level access rules.
- Document default and fallback behavior.

**Milestone 2 — Data and compatibility**

- Introduce required role or permission structures.
- Define migration of existing administrators.
- Preserve existing access until the new model is verified.

**Milestone 3 — Enforcement**

- Implement server-side authorization.
- Apply permission checks to all relevant operations.
- Avoid relying exclusively on frontend visibility.

**Milestone 4 — UI and administration**

- Add role management where required.
- Hide unavailable actions as a usability measure.
- Display permission errors appropriately.

**Milestone 5 — Security verification**

- Test authorized access.
- Test unauthorized access.
- Test cross-tenant access attempts.
- Test privilege escalation scenarios.
- Verify existing administrator behavior.

### Acceptance Criteria

- Access is enforced at the appropriate server-side boundary.
- Users cannot access resources outside their permissions.
- Existing users retain intended access.
- Relevant security tests pass.

---

## 10. Planning a Background Job or Queue Workflow

### Scenario

An application needs to process uploaded documents asynchronously.

### Step 1: Understand the Workflow

Determine:

- How jobs are created.
- Which service stores uploaded files.
- Expected processing time.
- Job status requirements.
- Retry behavior.
- Failure handling.
- Duplicate submission behavior.
- User notification requirements.

### Step 2: Inspect Existing Infrastructure

Inspect:

- Existing queue or job framework.
- Worker processes.
- Storage provider.
- Job persistence.
- Scheduling and retry configuration.
- Monitoring and dead-letter handling.

### Step 3: Plan Implementation

1. Define the job contract and status lifecycle.
2. Implement job creation and enqueueing.
3. Implement worker processing.
4. Make processing idempotent where required.
5. Define retry and terminal failure behavior.
6. Persist progress and results.
7. Add observability and operational controls.
8. Test duplicate jobs, worker crashes, and provider failures.

### Acceptance Criteria

- Jobs are processed reliably.
- Retried jobs do not produce duplicate business side effects.
- Failed jobs are observable.
- Users receive accurate status information.
- Worker recovery behavior is verified.

---

# 11. Planning Templates

The following templates can be adapted to different tasks.

## 11.1 General Engineering Plan

    # Engineering Plan: [Task Name]

    ## Goal
    [What outcome must be achieved?]

    ## Context
    [Relevant project and repository findings.]

    ## Scope
    - In scope:
    - Out of scope:

    ## Requirements
    - Functional:
    - Non-functional:
    - Compatibility:

    ## Assumptions and Unknowns
    - Confirmed facts:
    - Assumptions:
    - Open questions:

    ## Affected Areas
    - Frontend:
    - Backend:
    - Database:
    - APIs:
    - Infrastructure:
    - Integrations:
    - Other:

    ## Milestones
    1. [Milestone]
       - Tasks:
       - Dependencies:
       - Acceptance criteria:
       - Verification:

    ## Risks and Mitigations
    - Risk:
    - Impact:
    - Mitigation:

    ## Delivery
    - Deployment:
    - Migration:
    - Monitoring:
    - Rollback or recovery:

    ## Final Verification
    - [ ] Acceptance criteria verified
    - [ ] Relevant tests passed
    - [ ] Documentation updated
    - [ ] Remaining risks documented

---

## 11.2 Bug Investigation Plan

    # Bug Investigation: [Issue Name]

    ## Reported Behavior
    [What is happening?]

    ## Expected Behavior
    [What should happen?]

    ## Impact
    [Affected users, systems, and severity.]

    ## Reproduction
    [Steps and conditions.]

    ## Investigation Areas
    - Relevant execution path:
    - Data:
    - Logs:
    - Dependencies:
    - Existing tests:

    ## Findings
    - Confirmed:
    - Suspected:
    - Not yet verified:

    ## Root Cause
    [Evidence-supported explanation.]

    ## Proposed Fix
    [Smallest appropriate correction.]

    ## Regression Coverage
    [Tests and edge cases.]

    ## Operational Follow-up
    [Data repair, monitoring, or remediation.]

---

## 11.3 Feature Breakdown Template

    # Feature: [Feature Name]

    ## User Outcome
    [What can the user accomplish?]

    ## User Stories
    - As a [user], I want [capability], so that [outcome].

    ## Acceptance Criteria
    - Given [condition], when [action], then [expected result].

    ## Dependencies
    - [Dependency]

    ## Milestones
    1. Contract and data design
    2. Core implementation
    3. Consumer or UI integration
    4. Testing
    5. Delivery

    ## Risks
    - [Risk and mitigation]

    ## Verification
    - [Test or manual check]

---

## 11.4 Technical Decision Template

    # Technical Decision: [Decision Title]

    ## Context
    [Problem and constraints.]

    ## Requirements
    - [Requirement]

    ## Options
    1. [Option A]
    2. [Option B]
    3. [Option C]

    ## Evaluation
    - Complexity:
    - Performance:
    - Reliability:
    - Security:
    - Compatibility:
    - Operational cost:

    ## Decision
    [Selected approach.]

    ## Rationale
    [Why this option is appropriate.]

    ## Consequences
    [Trade-offs and future implications.]

    ## Approval
    [Required approval, if applicable.]

---

## 11.5 Risk Register Template

| ID  | Risk   | Impact   | Likelihood   | Mitigation   | Status   |
| --- | ------ | -------- | ------------ | ------------ | -------- |
| R1  | [Risk] | [Impact] | [Likelihood] | [Mitigation] | [Status] |
| R2  | [Risk] | [Impact] | [Likelihood] | [Mitigation] | [Status] |

Use likelihood and impact classifications consistently with the team's risk process. Do not use false precision.

---

## 11.6 AI Agent Execution Handoff

    # Execution Handoff: [Task Name]

    ## Objective
    [Expected outcome.]

    ## Repository Findings
    [Verified files, modules, and relevant conventions.]

    ## Applicable Rulebooks
    [Rulebooks and relevant standards.]

    ## Scope
    [What must and must not change.]

    ## Implementation Steps
    1. [Concrete task]
    2. [Concrete task]
    3. [Concrete task]

    ## Constraints
    - Preserve:
    - Avoid:
    - Compatibility:

    ## Acceptance Criteria
    - [Observable condition]

    ## Required Verification
    - [Command or test, if verified to exist]
    - [Manual check]

    ## Risks and Approvals
    [Relevant safety constraints.]

    ## Unknowns
    [What must be inspected or clarified before implementation.]

---

# 12. Common Planning Mistakes

Avoid these patterns when preparing an engineering plan.

### Mistake 1: Planning Before Inspection

**Weak approach:** Assume the repository structure and propose new files and dependencies.

**Better approach:** Inspect the actual entry points, modules, conventions, and configuration before defining changes.

### Mistake 2: Confusing Implementation with Outcome

**Weak approach:** "Create a new API endpoint."

**Better approach:** "Allow authorized administrators to retrieve pending invitations. Determine whether an existing endpoint or service can support this behavior before adding a new endpoint."

### Mistake 3: Missing Cross-Boundary Effects

**Weak approach:** Plan only a UI change even though the feature requires backend authorization and database persistence.

**Better approach:** Trace the complete user-to-data execution path and identify all relevant boundaries.

### Mistake 4: Vague Acceptance Criteria

**Weak approach:** "The feature should work correctly."

**Better approach:** "An expired invitation must be rejected, and the user's team membership must remain unchanged."

### Mistake 5: Ignoring Existing Consumers

**Weak approach:** Change a public API response without identifying its consumers.

**Better approach:** Inspect callers, document compatibility, and plan versioning or a migration if needed.

### Mistake 6: Treating Rollback as a Simple Git Revert

**Weak approach:** Assume reverting code restores the previous system state.

**Better approach:** Account for database changes, external side effects, queued jobs, and data transformations.

### Mistake 7: Overplanning Small Tasks

**Weak approach:** Create a multi-phase architecture plan for a small isolated validation fix.

**Better approach:** Use a concise plan with focused verification.

### Mistake 8: Underplanning High-Risk Tasks

**Weak approach:** Immediately modify production configuration or perform a destructive migration.

**Better approach:** Identify the target environment, obtain authorization, define safeguards, and establish recovery steps.

### Mistake 9: Inventing Estimates and Repository Details

**Weak approach:** Assign developers, deadlines, file paths, or commands without evidence.

**Better approach:** Mark unknown details as undecided and identify what is needed to establish them.

### Mistake 10: Treating AI-Generated Plans as Verified Facts

**Weak approach:** Pass an AI-generated plan to another agent without checking repository-specific assumptions.

**Better approach:** Verify relevant findings, constraints, dependencies, and commands against the actual project before execution.

---

# 13. Further Reading

The following resources provide additional guidance. Select references based on the actual project, technology stack, and task. They are not all required for every planning exercise.

## A. Engineering Planning and Requirements

- [Atlassian — Writing effective acceptance criteria](https://www.atlassian.com/work-management/project-management/acceptance-criteria)
- [Atlassian — Agile project management](https://www.atlassian.com/agile/project-management)
- [Google — Software Engineering at Google](https://abseil.io/resources/swe-book)
- [GitHub — Issues and project planning](https://docs.github.com/en/issues)

## B. Architecture and Technical Decisions

- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)
- [AWS — Architecture Decision Records](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/welcome.html)
- [Microsoft — Architecture guidance](https://learn.microsoft.com/en-us/azure/architecture/)
- [C4 Model — Software architecture diagrams](https://c4model.com/)
- [Martin Fowler — Architecture](https://martinfowler.com/architecture/)

## C. Reliability and Operations

- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)
- [Google SRE Workbook](https://sre.google/workbook/table-of-contents/)
- [AWS Well-Architected — Reliability Pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html)
- [OpenTelemetry Documentation](https://opentelemetry.io/docs/)

## D. Security and Risk Assessment

- [OWASP Developer Guide](https://devguide.owasp.org/)
- [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/)
- [NIST Secure Software Development Framework](https://csrc.nist.gov/projects/ssdf)
- [Microsoft Security Development Lifecycle](https://www.microsoft.com/en-us/securityengineering/sdl)

## E. Testing and Verification

- [Google Testing Blog](https://testing.googleblog.com/)
- [Martin Fowler — Testing](https://martinfowler.com/testing/)
- [ISTQB — Foundation Level](https://www.istqb.org/certifications/certified-tester-foundation-level)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Flutter Testing Documentation](https://docs.flutter.dev/testing)

## F. API and Integration Planning

- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)
- [AsyncAPI Documentation](https://www.asyncapi.com/docs)
- [Google API Design Guide](https://cloud.google.com/apis/design)
- [Microsoft REST API Guidelines](https://github.com/microsoft/api-guidelines)

## G. Database and Migration Planning

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [MongoDB Data Modeling](https://www.mongodb.com/docs/manual/data-modeling/)
- [Prisma Migrate Documentation](https://www.prisma.io/docs/orm/prisma-migrate)
- [Flyway Documentation](https://documentation.red-gate.com/flyway)

## H. Infrastructure and Delivery

- [Terraform Documentation](https://developer.hashicorp.com/terraform/docs)
- [Kubernetes Documentation](https://kubernetes.io/docs/home/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Docker Documentation](https://docs.docker.com/)

## I. AI Agent and Tooling Workflows

- [Model Context Protocol Documentation](https://modelcontextprotocol.io/docs/getting-started/intro)
- [Agent Skills Specification](https://agentskills.io/specification)
- [GitHub Copilot Documentation](https://docs.github.com/en/copilot)
- [OpenAI Platform Documentation](https://platform.openai.com/docs/overview)

---

# 14. How to Use These References

Do not load every resource for every task.

Use them selectively:

| Task                    | Relevant resources                                      |
| ----------------------- | ------------------------------------------------------- |
| Feature planning        | Requirements, acceptance criteria, project issues       |
| Architecture changes    | Architecture guides, ADRs, C4 model                     |
| Production reliability  | SRE, observability, reliability engineering             |
| Security-sensitive work | OWASP, NIST, platform security guidance                 |
| API integration         | OpenAPI, AsyncAPI, provider documentation               |
| Database migration      | Database documentation, migration tool documentation    |
| Infrastructure changes  | Terraform, Kubernetes, Docker, deployment documentation |
| AI agent workflows      | MCP documentation, Agent Skills specification           |

**Reference selection rule:** Prefer official documentation for the project's actual technologies, supplemented by established engineering practices. Verify version-specific behavior against the versions used by the repository.

---

## Final Principle

A useful engineering plan does not predict every implementation detail. It identifies what is known, exposes what is uncertain, sequences the work, controls meaningful risks, and defines how the result will be verified.

The purpose of planning is to make implementation safer, more focused, and easier to review—not to create unnecessary process.