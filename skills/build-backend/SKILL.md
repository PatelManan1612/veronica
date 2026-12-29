---
name: build-backend
description: "Implements server-side business workflows and service boundaries. Use for new backend services, application logic, background jobs, or focused changes to existing handlers."
---

# Build Backend

## Workflow

1. Define the business operation, inputs, outputs and expected failure cases. Trace existing handlers and dependencies when present.
2. For a new service, implement one complete operation with explicit boundaries. For an existing service, extend the appropriate domain layer and preserve caller behavior.
3. Make external calls and state changes explicit. Account for retries or duplicate delivery when the workflow can repeat.
4. Test the public operation with success and failure cases and report remaining integration assumptions.

## Example

Read [references/example.md](references/example.md) when a worked scenario would help apply this workflow.
