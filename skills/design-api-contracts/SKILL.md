---
name: design-api-contracts
description: "Designs or evolves HTTP service contracts and integration interfaces. Use for new endpoints, API schemas, response design, or compatibility changes to existing APIs."
---

# Design Api Contracts

## Workflow

1. Identify consumers, operations and data ownership. Draft representative requests, responses and failure cases.
2. For a new API, select consistent resource names and method semantics. For an existing API, inspect callers and preserve established contracts where possible.
3. Document pagination, repeated requests and versioning when relevant. Describe migration steps for breaking changes.
4. Validate examples against the implementation or contract tests and list unresolved consumer decisions.

## Example

Read [references/example.md](references/example.md) when a worked scenario would help apply this workflow.
