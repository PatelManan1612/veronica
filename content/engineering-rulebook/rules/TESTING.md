# TESTING — Verification and Quality Assurance Rules

**Scope:** Unit, component, integration, contract, end-to-end, regression, acceptance, security, performance, accessibility, and reliability testing; test strategy, test data, determinism, automation, and CI evidence.

These rules define how software behavior must be verified. They apply across programming languages, frameworks, runtimes, platforms, databases, APIs, infrastructure, and delivery environments.

The objective is not to maximize test count or coverage percentage. It is to establish reliable evidence that software behaves correctly under expected, boundary, invalid, and failure conditions.

---

## 1. Testing Principles

- Test observable behavior, public contracts, and externally meaningful outcomes rather than private implementation details.
- Derive tests from requirements, acceptance criteria, business rules, and risk.
- Make tests deterministic: equivalent inputs and controlled environments should produce equivalent results.
- Keep tests independent, isolated, repeatable, and safe to execute in any order.
- Prefer the smallest test level that provides sufficient confidence for the risk.
- Use higher-level tests when integration boundaries, infrastructure, or real runtime behavior introduce meaningful risk.
- Every fixed defect should receive a regression test when practical.
- Test critical behavior rather than pursuing arbitrary coverage targets.
- A passing test suite does not prove the absence of defects.
- Never claim that a test, build, or verification step passed unless it was actually executed and its result was observed.
- Do not weaken assertions, skip failing tests, or remove coverage merely to obtain a green pipeline.
- Tests must remain understandable and maintainable as production behavior evolves.

### Project-stage adaptation

**Prototype and experimentation**

- Verify the critical path and highest-risk assumptions.
- Prioritize fast feedback and inexpensive tests.
- Document known limitations rather than building unnecessary test infrastructure.

**Production applications**

- Automate verification of critical business behavior, security boundaries, data integrity, and release requirements.
- Require appropriate regression, integration, and operational checks.
- Maintain reliable CI gates for changes that can affect production.

**Existing systems**

- Follow established project conventions and tooling.
- Add coverage around changed behavior before expanding unrelated test infrastructure.
- Preserve existing contracts unless a deliberate breaking change is approved.
- Avoid large testing-framework migrations without a clear benefit.

---

## 2. Test Strategy and Coverage

### 2.1 Risk-based test planning

Derive test priorities from:

- Business impact and user impact.
- Likelihood and severity of failure.
- Data loss, corruption, duplication, or inconsistency.
- Security and privacy exposure.
- Financial or transactional consequences.
- System availability and operational impact.
- Integration complexity and external dependencies.
- Frequency of change and historical defect patterns.

Prioritize high-risk areas such as:

- Authentication and authorization.
- Payment, billing, pricing, and financial calculations.
- User permissions and tenant isolation.
- Data persistence, transactions, and migrations.
- Concurrent updates and race conditions.
- Retry behavior and duplicate event delivery.
- External service integrations.
- Sensitive data handling.
- Destructive operations and recovery workflows.

### 2.2 Test portfolio

Use a balanced combination of test levels.

| Test level    | Primary purpose                      | Typical scope                                 |
| ------------- | ------------------------------------ | --------------------------------------------- |
| Unit          | Verify isolated logic                | Functions, classes, algorithms, domain rules  |
| Component     | Verify a component's behavior        | UI components, modules, services              |
| Integration   | Verify real boundaries               | Database, filesystem, queues, APIs            |
| Contract      | Verify compatibility                 | API schemas, events, service interfaces       |
| End-to-end    | Verify complete journeys             | User workflows and cross-system behavior      |
| Acceptance    | Verify business requirements         | Acceptance criteria and domain outcomes       |
| Regression    | Prevent previously fixed defects     | Known failure scenarios                       |
| Performance   | Verify workload characteristics      | Latency, throughput, resource usage           |
| Security      | Verify security controls             | Authentication, authorization, input handling |
| Accessibility | Verify inclusive interaction         | Keyboard, screen readers, semantics           |
| Reliability   | Verify failure and recovery behavior | Timeouts, retries, failover, degradation      |

The test portfolio should reflect actual project risk rather than a universal percentage.

### 2.3 Test-level selection

- Use unit tests for deterministic business logic and isolated calculations.
- Use component tests for behavior contained within a component boundary.
- Use integration tests when correctness depends on multiple real components working together.
- Use contract tests when independent systems must agree on an interface.
- Use E2E tests for a small number of critical user journeys.
- Use specialized non-functional tests when performance, security, accessibility, or resilience requirements exist.

Do not use E2E tests to verify every small validation rule when a faster lower-level test provides equivalent confidence.

### 2.4 Dependency strategy

For every test, decide which dependencies should be real, simulated, or replaced.

Examples:

- Database: in-memory implementation, disposable database, or real test database.
- Network: mocked client, local test server, or controlled external sandbox.
- Queue: in-memory broker, containerized broker, or real isolated environment.
- Filesystem: temporary directory or controlled storage adapter.
- Clock: injected clock or fake timers.
- Randomness: fixed seed or deterministic generator.
- Identity: controlled test identities and credentials.

Use mocks and fakes to isolate behavior, not to conceal integration defects.

Verify critical integrations against real implementations in an appropriate test environment.

---

## 3. Test Case Design

### 3.1 Structure

Use Arrange-Act-Assert or Given-When-Then.

Each test should make clear:

1. What initial conditions exist.
2. Which action is performed.
3. What observable result is expected.

Avoid tests containing excessive setup, unrelated actions, or multiple unrelated assertions.

### 3.2 Naming

Name tests according to behavior and conditions.

Prefer:

- `rejects an expired authentication token`
- `returns an empty result when no records match`
- `prevents duplicate order creation for the same idempotency key`

Avoid:

- `testFunction1`
- `shouldWork`
- `testCreateOrderMethod`

### 3.3 Scenario coverage

Consider the following cases where applicable:

- Normal successful behavior.
- Valid alternative inputs.
- Invalid input and validation failures.
- Missing, null, empty, or default values.
- Minimum and maximum boundaries.
- Numeric precision and overflow.
- Incorrect state transitions.
- Missing dependencies.
- Dependency failures and timeouts.
- Partial failures.
- Unauthorized and forbidden access.
- Duplicate requests and repeated delivery.
- Concurrent operations.
- Recovery and retry behavior.
- Unexpected but safely handled inputs.

Do not blindly create every possible combination. Prioritize meaningful equivalence classes, boundaries, and high-risk interactions.

### 3.4 Assertions

Assert externally meaningful outcomes:

- Return values and response structures.
- Persisted state and transaction outcomes.
- Emitted events and messages.
- State transitions.
- User-visible behavior.
- HTTP status codes and error contracts.
- Authorization decisions.
- Resource cleanup.
- Side effects that are part of the contract.

Avoid assertions against private variables, internal call order, incidental implementation details, or exact formatting that is not part of the contract.

### 3.5 Negative and security testing

Where relevant, test:

- Missing or invalid credentials.
- Insufficient permissions.
- Cross-user and cross-tenant access.
- Malformed and oversized inputs.
- Injection-shaped payloads.
- Invalid file types and content.
- Path traversal attempts.
- Rate-limit enforcement.
- Sensitive information leakage.
- Unsafe error responses.
- Expired sessions and tokens.
- Replay and duplicate request behavior.

Security tests should verify that prohibited actions are rejected and do not cause unauthorized side effects.

---

## 4. Test Data, Fixtures, and Isolation

### 4.1 Test data

- Keep fixtures minimal, explicit, and relevant to the scenario.
- Use factories or builders when they improve readability and consistency.
- Avoid mystery fixtures and hidden global setup.
- Make important field values visible in the test.
- Use representative boundary and invalid data.
- Keep test data independent from production data.

### 4.2 Isolation

- Give each test ownership of its data and resources.
- Reset or dispose of mutable state after execution.
- Avoid shared mutable fixtures unless isolation is guaranteed.
- Prevent tests from depending on execution order.
- Use unique namespaces, identifiers, databases, schemas, or temporary directories where appropriate.
- Ensure parallel tests cannot overwrite each other's state.

### 4.3 Time, randomness, and identifiers

Control nondeterministic inputs:

- Use fixed or injected clocks for time-sensitive behavior.
- Use deterministic random seeds where randomness is part of the test.
- Control generated IDs when exact values matter.
- Avoid assumptions about timezone, locale, or machine-specific formatting.
- Test daylight-saving transitions and timezone boundaries when relevant.

### 4.4 Sensitive data

- Never use production secrets in test environments.
- Never copy real customer data into test fixtures without an approved and protected process.
- Prefer synthetic or properly anonymized data.
- Store test credentials securely.
- Prevent sensitive values from appearing in test logs and failure reports.

---

## 5. Integration, Contract, and Distributed-System Testing

### 5.1 Integration testing

Verify important boundaries using realistic implementations where practical:

- Database persistence and transaction behavior.
- API request parsing and response serialization.
- Filesystem and object storage operations.
- Message publishing and consumption.
- Authentication middleware.
- External service adapters.
- Cache behavior.
- Background jobs and scheduled tasks.

Do not rely exclusively on mocks for critical infrastructure behavior.

### 5.2 Contract testing

Verify:

- Required and optional fields.
- Types, formats, and validation rules.
- Error response structures.
- Authentication requirements.
- Version compatibility.
- Event schemas and message envelopes.
- Backward and forward compatibility where required.

Contract tests must reflect the actual published interface, not merely internal assumptions.

### 5.3 Distributed-system behavior

When relevant, verify:

- Duplicate message delivery.
- At-least-once processing.
- Idempotency.
- Ordering guarantees.
- Retry and dead-letter behavior.
- Eventual consistency.
- Concurrent updates.
- Partial dependency failures.
- Timeout propagation.
- Transaction boundaries.
- Recovery after interruption.

Do not assume exactly-once delivery unless the complete system provides and verifies that guarantee.

---

## 6. Frontend, Mobile, and User-Interface Testing

For user-facing applications, verify behavior at appropriate levels.

### 6.1 Component and interaction tests

- User-visible content and state.
- Form validation and submission.
- Loading, empty, success, and error states.
- Navigation and route protection.
- User interactions and event handling.
- State transitions.
- Responsive behavior where relevant.

### 6.2 Accessibility

When applicable, verify:

- Semantic structure and accessible names.
- Keyboard navigation.
- Focus management.
- Form labels and error associations.
- Screen-reader-compatible state changes.
- Color contrast.
- Reduced-motion preferences.
- Touch target usability.

Prefer semantic queries and accessibility-oriented assertions over fragile selectors.

### 6.3 Visual testing

Use screenshot or visual regression testing when visual consistency is important.

- Stabilize viewport, fonts, browser, and test data.
- Control animations and dynamic content.
- Avoid treating every harmless rendering difference as a defect.
- Review meaningful visual changes rather than blindly updating snapshots.

### 6.4 Mobile and device testing

Where applicable, verify:

- Platform-specific behavior.
- Permissions and permission denial.
- Lifecycle transitions.
- Network loss and restoration.
- Background and foreground behavior.
- Device-specific layouts and input.
- Offline storage and synchronization.
- Hardware-dependent behavior using suitable devices or controlled simulators.

---

## 7. Performance, Security, and Reliability Testing

### 7.1 Performance

When performance requirements exist, verify:

- Response latency and percentiles.
- Throughput and concurrency.
- Resource consumption.
- Database query performance.
- Memory growth and leaks.
- Startup and cold-start time.
- Queue depth and processing delay.
- Behavior under expected and peak load.

Use representative workload models and environments. Do not treat arbitrary benchmark results as production guarantees.

### 7.2 Security

Use suitable automated and manual verification for:

- Authentication and authorization.
- Input validation and output encoding.
- Injection risks.
- Dependency and vulnerability scanning.
- Secret exposure.
- Session management.
- Access-control boundaries.
- Data protection.
- Security-sensitive configuration.

Automated scanners complement, but do not replace, security review and threat modeling.

### 7.3 Reliability and resilience

Where relevant, test:

- Timeouts and retry limits.
- Circuit breakers and bulkheads.
- Graceful degradation.
- Dependency unavailability.
- Queue backlog and overload.
- Recovery after process restart.
- Backup restoration.
- Failover behavior.
- Duplicate and interrupted operations.

Use fault injection or chaos testing only when the environment and risk justify it.

---

## 8. Test Reliability and Maintainability

### 8.1 Determinism

- Do not use arbitrary sleeps to synchronize tests.
- Prefer condition-based polling with explicit timeouts.
- Use fake timers when testing time-dependent logic.
- Control network responses and external dependencies.
- Avoid relying on real public services in ordinary CI tests.
- Control timezone, locale, filesystem assumptions, and environment configuration.

### 8.2 Flaky tests

A flaky test is a reliability defect in the verification system.

When a test fails intermittently:

1. Capture the failure and environment.
2. Identify timing, state, resource, network, or ordering dependencies.
3. Reproduce the failure where possible.
4. Fix the underlying nondeterminism.
5. Run repeated verification.
6. Document the root cause and resolution.

Quarantine should be temporary, explicitly tracked, and assigned an owner or follow-up task.

Do not silently skip, weaken, or permanently quarantine important tests.

### 8.3 Maintainability

- Keep tests readable and focused.
- Avoid excessive abstraction in test setup.
- Reuse helpers only when they reduce meaningful duplication.
- Avoid duplicating production logic inside test helpers.
- Keep snapshots focused and reviewable.
- Update tests when public behavior intentionally changes.
- Remove obsolete tests only when their original behavior or contract is no longer required.

---

## 9. CI and Test Automation

### 9.1 Continuous integration

Run relevant verification for every change.

Depending on the project, CI should include:

- Formatting and lint checks.
- Static analysis and type checking.
- Unit tests.
- Component tests.
- Integration tests.
- Contract tests.
- Build verification.
- Security and dependency checks.
- E2E tests for critical journeys.
- Performance or specialized checks when required.

### 9.2 Pipeline design

Organize checks to provide fast feedback:

1. Fast static checks and unit tests.
2. Component and integration tests.
3. Contract and broader regression suites.
4. E2E and environment-dependent tests.
5. Specialized performance, security, or release checks.

Adapt the sequence to project size and infrastructure.

### 9.3 Parallel execution

Parallelize only when tests are isolated and resource-safe.

Ensure:

- Unique test data.
- Independent temporary resources.
- Safe database setup.
- No shared mutable global state.
- No conflicting external side effects.
- Predictable cleanup.

### 9.4 CI evidence

Record:

- Exact command or pipeline job.
- Relevant environment and runtime version.
- Test suite or scope.
- Pass/fail result.
- Failure output and artifacts.
- Skipped tests and reasons.
- Known environment limitations.

A green pipeline is evidence of the checks that ran, not proof that all possible behavior is correct.

---

## 10. Test Execution and Reporting

### 10.1 Execution

Use a progressive approach:

1. Run the smallest relevant test.
2. Run the affected test suite.
3. Run related integration or regression tests.
4. Run broader required checks.
5. Run full verification when justified by the change or release process.

Do not report tests that were merely inspected or planned as executed.

### 10.2 Failure handling

When tests fail:

- Determine whether the failure is caused by the change, an existing defect, test instability, or environment configuration.
- Preserve meaningful failure output.
- Do not modify unrelated tests just to make the suite pass.
- Do not hide a failure by replacing meaningful assertions with weaker checks.
- Report unresolved failures clearly.

### 10.3 Reporting requirements

A testing report must distinguish:

- What was tested.
- What passed.
- What failed.
- What was skipped or not tested.
- Exact commands executed.
- Manual verification performed.
- Environment limitations.
- Remaining risks and assumptions.

Use accurate language:

- **Passed:** Executed successfully.
- **Failed:** Executed and produced a failure.
- **Not run:** Not executed.
- **Skipped:** Intentionally excluded, with reason.
- **Blocked:** Could not execute due to an external prerequisite or environment issue.
- **Manual verification:** Performed by a person, not an automated test.

Never present planned verification as completed verification.

---

## 11. Test Coverage and Quality Metrics

Coverage metrics are useful indicators, not quality guarantees.

Use them to identify untested areas, not to optimize for a percentage.

Consider:

- Statement and line coverage.
- Branch coverage.
- Critical business-rule coverage.
- Risk-based scenario coverage.
- Mutation testing where useful.
- Defect escape rate.
- Test execution time.
- Flaky-test rate.
- Failure diagnosis time.

Do not write meaningless assertions simply to increase coverage.

A smaller suite with meaningful assertions is preferable to a large suite that verifies implementation details without protecting behavior.

---

## 12. Final Testing Checklist

Before considering a change complete, verify:

- [ ] Tests are derived from requirements and changed behavior.
- [ ] Critical business paths and failure scenarios are covered.
- [ ] A regression test exists for fixed defects where practical.
- [ ] Appropriate test levels were selected.
- [ ] Tests are deterministic, isolated, and repeatable.
- [ ] Fixtures and test data are explicit and safe.
- [ ] Security, permissions, and validation cases are covered where relevant.
- [ ] Integration and contract boundaries are verified where relevant.
- [ ] Time, randomness, and external dependencies are controlled.
- [ ] Tests do not depend on execution order.
- [ ] Relevant static checks and builds were executed.
- [ ] Failures and skipped tests are documented.
- [ ] No test was silently weakened or disabled.
- [ ] Exact commands and actual outcomes are reported.
- [ ] Remaining risks and untested areas are disclosed.

---

## 13. Technology and Framework Applicability

These rules are technology-neutral.

Apply them to the actual project stack, including but not limited to:

- Backend: Node.js, TypeScript, Java, Kotlin, C#, Go, Python, PHP, Ruby, Rust.
- Frontend: React, Vue, Angular, Svelte, web components, server-rendered applications.
- Mobile: Android, iOS, Flutter, React Native, native and hybrid applications.
- Databases: relational, document, key-value, graph, time-series, and distributed databases.
- Infrastructure: containers, serverless, orchestration, cloud services, and infrastructure as code.
- APIs and messaging: REST, GraphQL, RPC, WebSocket, event streams, and message brokers.

Use the testing frameworks and conventions appropriate to the chosen ecosystem. Do not introduce a new framework or testing architecture without a practical reason.

Language-specific testing instructions belong in the corresponding technology rulebooks.
