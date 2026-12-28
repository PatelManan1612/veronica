# TESTING — Quality and Verification Rules

## Adapt to the project stage

- For a new project, turn acceptance criteria into tests for the first working slice. Set up the test runner when there is behavior to verify.
- For an existing project, inspect the test suite and reproduce the affected behavior. Add focused regression coverage and run relevant existing checks.

## 1. Test strategy

- Choose tests based on risk, behavior, and architecture.
- Prefer a useful testing pyramid: fast unit tests, focused integration tests, and a smaller set of high-value end-to-end tests.
- Test public behavior and contracts rather than implementation details wherever practical.
- Keep tests deterministic, isolated, readable, and maintainable.
- Avoid brittle tests coupled to internal markup, timing, or private method structure without a reason.

## 2. Coverage of behavior

For changed functionality, consider:
- Normal success path.
- Invalid and missing input.
- Boundary values and empty values.
- Permission denied and unauthenticated access.
- Loading, empty, error, and retry states.
- Duplicate requests and concurrency.
- Dependency timeouts and failures.
- Persistence and rollback.
- Regression of previously broken behavior.

## 3. Test quality

- Use descriptive names that explain the behavior.
- Arrange, act, and assert clearly.
- Use realistic fixtures and factories.
- Avoid shared mutable test state.
- Mock external boundaries, not the entire system.
- Do not mock the behavior that the test is intended to verify.
- Avoid arbitrary sleeps; use deterministic synchronization.
- Clean up resources and test data.
- Never use real production credentials or sensitive data.

## 4. UI and accessibility testing

- Test the actual rendered UI at representative viewport sizes.
- Verify keyboard navigation, focus visibility, labels, and accessible names.
- Check responsive overflow, clipping, contrast, and state feedback.
- Test important user journeys, not only isolated components.
- Use visual regression tests selectively and review diffs rather than blindly accepting them.

## 5. Backend and API testing

- Test validation, status codes, response schemas, authorization, persistence, and error handling.
- Test object-level access and tenant isolation.
- Verify transaction and idempotency behavior where relevant.
- Test integration failure and timeout behavior.
- Validate API contract compatibility.

## 6. Running checks

- Discover the project's actual commands from manifests and documentation.
- Run focused tests first, then broader checks where practical.
- Run formatters, linters, type checks, builds, and static analysis as relevant.
- Do not modify tests merely to make a failing implementation appear correct.
- Investigate failures; distinguish pre-existing failures from regressions using evidence.
- Report exact commands and outcomes.
- If execution is unavailable, state that verification remains incomplete.

## 7. Completion standard

A change is not verified merely because code was written. State what tests ran, what passed, what failed, and what could not be checked.
