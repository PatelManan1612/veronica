---
name: build-frontend
description: "Implements client-side routes, components, state and data flows. Use when building a web frontend or extending interactive behavior in an existing application."
---

# Build Frontend

## Workflow

1. Identify the user journey and the state transitions it needs. Inspect existing routes, components and data fetching conventions if present.
2. For a new app, choose a minimal route and component structure. For an existing app, reuse the established state ownership and navigation patterns.
3. Keep derived values derived. Implement loading, empty and failure states alongside the successful flow.
4. Verify interactions and navigation with the project's available checks, then report any unverified browser behavior.

## Example

Read [references/example.md](references/example.md) when a worked scenario would help apply this workflow.
