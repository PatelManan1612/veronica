---
name: design-tests
description: "Plans, designs, implements, and evaluates behavior-focused tests, regression coverage, integration verification, and CI test strategies. Use when adding features, fixing defects, reviewing test coverage, investigating flaky tests, or establishing verification requirements across frontend, backend, APIs, databases, mobile applications, and distributed systems."
---

# Design Tests

## Objective

Create reliable, maintainable, and meaningful tests that verify observable software behavior and provide evidence that changes are safe.

This skill guides test planning, test-case design, implementation, execution, and reporting.

It applies across programming languages, frameworks, application architectures, databases, platforms, and deployment environments.

The objective is not to maximize test count or coverage percentage. It is to select the right verification methods for the behavior and risk being addressed.

---

## When to Use This Skill

Use this skill when:

- Adding a new feature or business capability.
- Fixing a reported defect.
- Adding regression coverage.
- Reviewing existing test coverage.
- Designing unit, component, integration, contract, or E2E tests.
- Testing API endpoints and service integrations.
- Verifying database operations and migrations.
- Testing authentication, authorization, and security boundaries.
- Testing asynchronous jobs, queues, and event-driven workflows.
- Investigating flaky or unreliable tests.
- Improving CI verification and release gates.
- Planning performance, accessibility, security, or reliability testing.

Do not use this skill as a reason to introduce unnecessary test infrastructure or rewrite an existing test suite without a clear requirement.

---

## Required Rules

Load the following rulebooks before applying this workflow using the available rule retrieval tools:

- `MASTER.md`
- `rules/TESTING.md`
- `rules/AI-AGENT-WORKFLOW.md`

Load additional rulebooks when the task crosses into other engineering areas.

Examples:

- `rules/BACKEND.md` for backend logic and service behavior.
- `rules/FRONTEND.md` for frontend component and interaction testing.
- `rules/API-DESIGN.md` for API contracts and compatibility.
- `rules/DATABASE.md` for database behavior, transactions, and migrations.
- `rules/SECURITY.md` for security and authorization testing.
- `rules/PERFORMANCE.md` for performance and load testing.
- `rules/DEVOPS.md` for CI pipelines and infrastructure verification.
- `rules/MOBILE.md` for mobile-specific behavior, lifecycle, and device testing.

Only load rulebooks that exist in the project. Do not assume filenames or introduce nonexistent rulebooks.

The testing rulebook is authoritative. This skill defines the workflow for applying it.

---

## Workflow

### 1. Understand the Behavior and Risk

Identify the behavior that must be verified.

Determine:

- What functionality is being added, changed, or fixed?
- What should the system do?
- What should the system reject or prevent?
- Which acceptance criteria apply?
- What is the expected observable outcome?
- What could go wrong?
- What is the impact of a failure?
- Which users, services, or data domains are affected?

Identify high-risk areas:

- Authentication and authorization.
- Financial calculations and transactions.
- Data integrity and persistence.
- Multi-tenant isolation.
- Concurrent operations.
- External service dependencies.
- Background jobs and event processing.
- Security and sensitive data.
- Destructive operations and migrations.

If requirements are incomplete, identify assumptions explicitly. Ask for clarification only when a missing requirement prevents meaningful test design.

### 2. Inspect the Existing Project

For an existing project, inspect its current testing ecosystem before implementing anything.

Identify:

- Programming language and runtime.
- Test framework and assertion libraries.
- Existing test directory structure.
- Naming and organization conventions.
- Unit, integration, contract, and E2E test patterns.
- Mocking and dependency-injection approaches.
- Factories, fixtures, and test data builders.
- Database and infrastructure test setup.
- Environment variables and test configuration.
- Test scripts and package commands.
- CI workflows and required checks.
- Existing flaky tests or known testing limitations.

Inspect relevant production code and existing tests together.

Follow established project conventions unless there is a specific reason to improve them.

Do not introduce a new framework, duplicate an existing test setup, or restructure the entire suite for a small feature.

### 3. Define the Verification Strategy

Select the smallest appropriate test level that provides confidence.

| Level          | Use it for                                                  |
| -------------- | ----------------------------------------------------------- |
| Unit           | Business rules, algorithms, utilities, isolated logic       |
| Component      | UI components, modules, and self-contained behavior         |
| Integration    | Database, API handlers, queues, filesystem, real boundaries |
| Contract       | API schemas, events, service compatibility                  |
| E2E            | Critical end-user journeys                                  |
| Regression     | Previously reported and fixed defects                       |
| Non-functional | Performance, security, accessibility, reliability           |

For each proposed test, decide:

- What behavior does it protect?
- Which dependencies should be real?
- Which dependencies should be mocked or faked?
- What test data is required?
- What observable result should be asserted?
- How will the test remain deterministic?
- What is the expected execution cost?

Avoid testing the same behavior repeatedly at multiple levels without a clear reason.

### 4. Design Test Scenarios

Create a focused test-case matrix based on behavior and risk.

Consider the following categories where relevant:

**Success cases**

- Valid input.
- Expected state transition.
- Successful persistence.
- Correct response or user-visible outcome.

**Validation and boundary cases**

- Missing fields.
- Invalid types or formats.
- Null and empty values.
- Minimum and maximum values.
- Oversized inputs.
- Invalid state transitions.

**Security cases**

- Missing credentials.
- Invalid or expired credentials.
- Insufficient permissions.
- Cross-user or cross-tenant access.
- Malicious or injection-shaped input.
- Sensitive data exposure.

**Failure cases**

- Dependency unavailable.
- Timeout.
- Failed database operation.
- Partial operation failure.
- Invalid external response.
- Unexpected exception.

**Distributed and concurrent cases**

- Duplicate requests.
- Duplicate message delivery.
- Retry behavior.
- Idempotency.
- Concurrent updates.
- Event ordering.
- Interrupted processing.

**Regression cases**

- Reproduce the original defect.
- Assert the previously broken behavior.
- Verify that the fix does not introduce a related regression.

Do not create every theoretical combination. Prioritize meaningful boundaries, equivalence classes, and high-impact interactions.

### 5. Prepare Test Data and Environment

Design deterministic test setup.

- Use minimal, explicit fixtures.
- Prefer factories or builders when they improve readability.
- Isolate test records and resources.
- Control time, randomness, and generated identifiers.
- Use fake clocks and deterministic seeds when appropriate.
- Use temporary directories or disposable infrastructure where possible.
- Clean up resources after execution.
- Avoid production credentials and real customer data.
- Keep test configuration separate from production configuration.

Do not depend on shared mutable state or the execution order of tests.

For integration tests, prefer realistic test dependencies when they are necessary to validate actual boundary behavior.

### 6. Implement the Tests

Follow Arrange-Act-Assert or Given-When-Then.

Each test should:

1. Establish a clear initial state.
2. Perform one meaningful action.
3. Assert the externally observable outcome.

Implementation guidelines:

- Name tests after behavior and conditions.
- Keep tests focused and readable.
- Avoid unnecessary abstractions.
- Use meaningful assertions.
- Assert persisted state when persistence is part of the behavior.
- Verify side effects when they are part of the contract.
- Avoid asserting private implementation details.
- Avoid brittle snapshots and excessive mock expectations.
- Ensure failures explain what behavior was incorrect.

For UI tests, prefer semantic queries and user interactions over implementation-specific selectors.

For API tests, assert response contracts, status codes, authorization, and relevant persisted state.

For asynchronous tests, wait for explicit conditions with bounded timeouts instead of arbitrary sleeps.

### 7. Execute Tests Progressively

Use a progressive verification sequence:

1. Run the smallest relevant test.
2. Run the affected test file or module.
3. Run related unit and integration tests.
4. Run relevant contract and regression suites.
5. Run broader project checks.
6. Run full verification when required by the change or release process.

Also execute applicable:

- Lint checks.
- Formatting checks.
- Type checks.
- Static analysis.
- Build commands.
- Security checks.
- Accessibility checks.
- Performance checks.

Use the actual commands defined by the project.

Do not invent command names or claim execution without observing the result.

If execution is blocked, explain the exact limitation and report the tests as blocked or not run.

### 8. Diagnose Failures and Flaky Tests

When a test fails:

1. Capture the failure output.
2. Determine whether it is caused by production behavior, test code, or the environment.
3. Inspect the relevant setup and dependencies.
4. Reproduce the failure where possible.
5. Identify the underlying cause.
6. Fix the cause rather than weakening the assertion.
7. Re-run focused and broader verification.

Investigate common sources of flakiness:

- Timing and race conditions.
- Arbitrary sleeps.
- Shared database state.
- Global mutable state.
- Uncontrolled randomness.
- Timezone and locale assumptions.
- External network dependencies.
- Resource contention.
- Test ordering.
- Parallel execution conflicts.

Quarantine a test only when necessary, document the reason, and track its resolution.

### 9. Review Test Quality

Before reporting completion, review:

- Does each test verify meaningful behavior?
- Are assertions strong enough?
- Are important negative cases covered?
- Are security boundaries verified?
- Is test setup explicit?
- Is the test independent?
- Is it deterministic?
- Does it use the right test level?
- Does it duplicate existing coverage unnecessarily?
- Can another developer understand a failure?
- Is the test aligned with the project's existing conventions?

Do not optimize for coverage numbers at the expense of meaningful verification.

### 10. Report Verification Results

Provide an accurate summary containing:

- Behavior or change tested.
- Test levels and scenarios covered.
- Exact commands executed.
- Passing tests.
- Failing tests.
- Skipped or unexecuted tests.
- Manual verification, if performed.
- Environment limitations.
- Remaining risks and assumptions.

Use these result classifications:

- **Passed:** Executed successfully.
- **Failed:** Executed and produced a failure.
- **Not run:** Not executed.
- **Skipped:** Intentionally excluded, with reason.
- **Blocked:** Could not execute due to a prerequisite or environment issue.
- **Manual:** Verified through a manual process rather than an automated test.

Never report planned or assumed verification as completed.

---

## Expected Deliverables

Depending on the task, produce:

1. A test strategy or test plan.
2. A list of test scenarios and expected outcomes.
3. Implemented test cases following project conventions.
4. Regression coverage for fixed defects where practical.
5. Required test data, fixtures, or setup changes.
6. Exact verification commands and observed outcomes.
7. A concise testing report.
8. Documented residual risks and untested behavior.

Not every task requires a separate document. Keep deliverables proportional to the change.

---

## Project Adaptation

**For new projects**

- Establish an appropriate testing foundation.
- Define test levels and CI checks.
- Avoid introducing excessive tooling before the project needs it.

**For existing projects**

- Preserve current conventions.
- Focus on changed behavior and important uncovered risks.
- Improve test infrastructure incrementally.

**For legacy systems**

- Start with characterization and regression tests around existing behavior.
- Avoid assuming that undocumented behavior is safe to change.
- Use integration tests where internal boundaries are difficult to isolate.

**For distributed systems**

- Verify retries, idempotency, eventual consistency, duplicate delivery, and recovery.

**For frontend and mobile applications**

- Verify interaction, navigation, accessibility, lifecycle, device behavior, and network conditions as applicable.

**For high-risk production systems**

- Require stronger evidence around data integrity, security, recovery, performance, and release readiness.

---

## References

Read [references/example.md](references/example.md) when practical worked scenarios, test matrices, implementation patterns, or reporting templates would help apply this workflow.

The examples provide implementation guidance, not mandatory templates. Adapt them to the actual project architecture, language, framework, testing ecosystem, and business requirements.

---

## Completion Criteria

This skill is complete when:

- Relevant behavior and risks have been identified.
- The test strategy matches the actual project.
- Appropriate test cases have been implemented or documented.
- Relevant tests and checks have been executed where possible.
- Failures and limitations are accurately reported.
- Remaining risks are visible and understandable.