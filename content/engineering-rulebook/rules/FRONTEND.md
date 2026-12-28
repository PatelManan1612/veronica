# FRONTEND — Client-Side Engineering Rules

**Scope:** Application logic running on the client: components, state, routing, forms, data fetching, caching, and client-side architecture. Pair with `UI-DESIGN.md` when visual changes are involved.

## Adapt to the project stage

- For a new application, identify the first user journey and choose a framework and state approach that fit it. Build one runnable route with loading, empty, and failure states.
- For an existing application, inspect routes, components, and data flow. Reuse the established patterns and verify affected interactions.

## 1. Architecture and boundaries

- Follow the project's existing framework conventions and folder structure.
- Separate presentation from domain/application logic and data access where the project architecture supports it.
- Keep components/modules cohesive and avoid components that own unrelated responsibilities.
- Reuse established shared components and utilities.
- Avoid prop drilling, global state, context, stores, or abstractions unless the problem justifies them.
- Keep business rules out of purely presentational components where practical.
- Avoid circular dependencies and unclear ownership.
- Do not create a generic framework inside the application for a single feature.

## 2. State management

- Keep state as close as practical to where it is used.
- Distinguish server state, URL/navigation state, form state, and local UI state.
- Use the project's established state management tools; do not introduce a second state library without a reason.
- Avoid storing derived values that can be computed reliably.
- Avoid duplicated sources of truth.
- Model complex state transitions explicitly.
- Clean up subscriptions, listeners, timers, observers, and async work when the owning component/lifecycle ends.
- Prevent stale updates and race conditions in asynchronous flows.
- Make optimistic updates reversible and reconcile them with server responses.

## 3. Data fetching and caching

- Reuse the existing API client, query layer, interceptors, and error conventions.
- Do not call the same endpoint repeatedly because of avoidable render or effect behavior.
- Define cache keys consistently and invalidate/update cache after mutations.
- Handle loading, success, empty, partial, stale, offline, and error states as relevant.
- Prevent stale responses from overwriting newer user selections.
- Avoid fetching data that is not needed for the current view.
- Do not put secrets in client bundles or browser storage.
- Treat all client data as untrusted, including data returned by your own backend.

## 4. Routing and navigation

- Follow existing route naming, guards, layout nesting, and deep-link conventions.
- Preserve browser history and expected back/forward behavior.
- Ensure direct navigation and page refresh work for supported routes.
- Handle unknown routes and unauthorized routes intentionally.
- Avoid route transitions that lose unsaved user input without warning.
- Keep navigation state in the URL when it should be shareable or restorable.

## 5. Forms and validation

- Use the existing form library and schema validation approach.
- Validate on the client for usability, but rely on the server for authoritative validation.
- Normalize inputs consistently and do not silently change user intent.
- Handle server field errors and general errors.
- Prevent duplicate submissions and show progress.
- Preserve values after recoverable failures.
- Make forms keyboard- and screen-reader-friendly.

## 6. Reliability and security

- Handle rejected promises and expected runtime failures.
- Avoid swallowing errors or logging sensitive payloads.
- Do not trust client-side authorization checks.
- Avoid unsafe HTML injection and unsafe URL construction.
- Use safe rendering and framework escaping.
- Validate file type, size, and user feedback on the client, while enforcing the real policy server-side.
- Avoid exposing internal API details or stack traces in UI messages.

## 7. Performance

- Measure before optimizing.
- Avoid unnecessary rerenders and expensive computations in hot paths.
- Split code at meaningful route/feature boundaries when beneficial.
- Optimize images and fonts; reserve dimensions to prevent layout shifts.
- Avoid large dependencies for small tasks.
- Virtualize genuinely large lists when it improves performance and accessibility.
- Debounce or throttle only when it matches the interaction semantics.
- Keep interaction responsive and avoid blocking the main thread.

## 8. Maintainability

- Use explicit types or equivalent contracts where supported.
- Avoid `any`, unsafe casts, and broad suppression comments unless unavoidable and documented.
- Keep modules small enough to understand, but do not split every trivial expression into a file.
- Prefer named constants for meaningful repeated values.
- Remove dead code only when it is clearly safe and within scope.
- Keep comments focused on why, constraints, and non-obvious behavior rather than restating code.

## 9. Verification

- Test user-visible flows and important state transitions.
- Test loading, empty, error, success, invalid input, and permission states.
- Test keyboard navigation and responsive behavior for changed screens.
- Run lint, type checks, tests, and build commands available in the project.
- Inspect the rendered page/app and browser/device console when possible.
