---
name: design-tests
description: "Designs and implements behavior-focused tests and regression coverage. Use when establishing a test strategy, testing a new feature, or reproducing a reported bug."
---

# Design Tests

## Workflow

1. Translate acceptance criteria into observable behaviors and select the lowest useful test level.
2. For a new project, set up the smallest test harness needed for the first slice. For an existing project, follow its test conventions and reproduce the relevant behavior.
3. Cover meaningful boundary and failure cases. Keep fixtures deterministic and isolate external dependencies where practical.
4. Run focused checks followed by relevant broader checks. Report failures and any behavior that remains unverified.

## Example

Read [references/example.md](references/example.md) when a worked scenario would help apply this workflow.
