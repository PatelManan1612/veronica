# FRONTEND — Client-Side Engineering Rules

**Scope:** UI components, client-side state, routing, forms, data fetching, accessibility, performance, security, and browser or client-platform behavior.

These rules define standards for building, modifying, and maintaining frontend applications across web frameworks, JavaScript and TypeScript ecosystems, and other client-side technologies.

---

## 1. Architecture and Component Design

- Follow the existing frontend architecture, folder structure, naming conventions, and dependency boundaries.
- Keep components focused on a clear responsibility.
- Separate rendering, state orchestration, business logic, and side effects where practical.
- Prefer composition over deep prop drilling or premature abstractions.
- Reuse existing design-system components, tokens, and utilities before introducing new ones.
- Keep business rules and API contracts explicit.
- Avoid hiding critical application behavior inside opaque UI side effects.
- Avoid duplicating logic across components; extract shared abstractions when reuse is meaningful.
- Keep platform-specific behavior behind clear boundaries when supporting multiple platforms.

**Project-stage adaptation:**

- For a new application, establish routing, layout, component, state, and error-handling patterns early.
- For an existing application, follow established conventions and avoid broad rewrites without a clear reason.
- For legacy applications, improve boundaries incrementally without unnecessarily disrupting working behavior.

## 2. State and Data Flow

- Keep state local by default; lift it only when multiple components genuinely need it.
- Distinguish server state, URL state, form state, persistent state, and local UI state.
- Avoid storing values that can be derived from existing state or props.
- Use stable keys for dynamic lists; avoid array indexes when item order can change.
- Keep state ownership and update responsibilities clear.
- Handle stale responses, race conditions, and duplicate submissions.
- Cancel or clean up obsolete asynchronous work where appropriate.
- Clean up subscriptions, event listeners, timers, observers, and other side effects.
- Avoid unnecessary global state and synchronization between multiple sources of truth.
- Persist only data that needs to survive navigation, reloads, or application restarts.

## 3. UI States and Accessibility

- Implement appropriate loading, empty, error, success, disabled, and partial-data states.
- Use semantic HTML or the equivalent native platform semantics.
- Prefer native controls before introducing custom interactive elements.
- Use ARIA only when native semantics are insufficient.
- Ensure keyboard operability, visible focus, and logical navigation order.
- Provide meaningful labels, instructions, and accessible error messages.
- Do not rely on color alone to communicate status or meaning.
- Maintain sufficient text and interface contrast.
- Respect reduced-motion preferences for non-essential animation.
- Manage focus on dialogs, route changes, dynamic content, and error summaries where appropriate.
- Provide meaningful accessible names for icon-only controls.
- Ensure dynamic updates are communicated appropriately to assistive technologies.
- Test accessibility with keyboard navigation and representative assistive technologies when appropriate.

## 4. Forms and User Input

- Validate input on the client for usability and on the server for security and correctness.
- Treat client-side validation as assistance, never as a security boundary.
- Preserve user input when submission fails.
- Prevent accidental duplicate submissions.
- Display pending states during asynchronous operations.
- Use appropriate input types, autocomplete attributes, and platform-specific input controls.
- Associate labels, descriptions, and validation messages with their inputs.
- Identify invalid fields clearly and explain how to correct them.
- Handle server-side validation errors without losing unrelated form values.
- Provide clear recovery actions when submission fails.

## 5. Data Fetching and Integration

- Follow the project's established data-fetching and API integration patterns.
- Handle network failures, timeouts, cancellation, and safe retries.
- Retry only when the operation is safe to repeat or protected by an appropriate idempotency mechanism.
- Prevent stale responses from overwriting newer user selections.
- Avoid unnecessary requests and over-fetching.
- Paginate or progressively load large collections.
- Handle empty, partial, malformed, and unexpected responses safely.
- Keep API error mapping user-safe and actionable.
- Separate remote data from presentation-specific state.
- Do not treat frontend visibility or disabled controls as authorization.
- Keep API contracts and response assumptions explicit.

## 6. Routing and Navigation

- Follow the application's routing conventions.
- Keep route definitions, layouts, and navigation responsibilities clear.
- Handle unknown routes and navigation failures.
- Preserve relevant filters, sorting, pagination, and navigation context where appropriate.
- Use URL state when users should be able to share, bookmark, or restore a view.
- Validate navigation targets and redirect destinations.
- Avoid exposing sensitive information in route parameters or query strings.
- Handle browser history and back/forward navigation correctly.
- Ensure protected routes are also enforced by the backend or trusted authorization layer.

## 7. Visual Design and Responsive Behavior

- Follow the existing design system, spacing, typography, color, and component conventions.
- Build layouts that adapt to supported viewport sizes and input methods.
- Avoid horizontal overflow and unintended content clipping.
- Keep content hierarchy and interaction patterns consistent.
- Use responsive images and appropriate asset formats.
- Reserve space for asynchronously loaded content to minimize layout shifts.
- Ensure interactive controls have usable target sizes.
- Avoid introducing unnecessary visual complexity.
- Respect supported themes, including light, dark, and high-contrast modes where applicable.
- Validate layouts at realistic viewport sizes and browser zoom levels.

## 8. Performance

- Measure before optimizing.
- Prioritize user-perceived performance and critical interactions.
- Minimize unnecessary rendering and expensive client-side computations.
- Use memoization only when it provides a measurable or meaningful benefit.
- Code-split and lazy-load non-critical routes or components where beneficial.
- Optimize images, fonts, scripts, and static assets.
- Avoid unnecessary dependencies and keep bundle growth intentional.
- Prevent avoidable layout shifts.
- Use virtualization or windowing for genuinely large collections when appropriate.
- Avoid blocking the main thread with expensive synchronous work.
- Clean up resources and subscriptions to prevent memory leaks.
- Test on representative devices, browsers, and network conditions when performance matters.

## 9. Security and Privacy

- Never expose secrets, private credentials, or server-only configuration in frontend code.
- Treat rendered user content and external data as untrusted.
- Prevent cross-site scripting through safe rendering and context-aware output handling.
- Avoid unsafe HTML injection unless content is properly sanitized and the risk is understood.
- Validate external URLs, navigation targets, and redirect destinations.
- Avoid leaking sensitive data in URLs, logs, analytics, or client-side storage.
- Use secure cookie, session, and token-handling patterns appropriate to the platform.
- Do not rely on client-side checks for authentication or authorization.
- Apply appropriate Content Security Policy and browser security controls where supported.
- Request only the permissions required for the application's functionality.

## 10. Testing and Verification

- Test critical user journeys and important UI states.
- Add unit tests for reusable logic and utilities.
- Add component or widget tests for rendering and interaction behavior.
- Add integration tests for API interactions and state transitions.
- Add end-to-end tests for critical user journeys where appropriate.
- Test form validation, loading, empty, error, and success states.
- Verify keyboard navigation, focus management, labels, and semantic structure.
- Run automated accessibility checks where available.
- Verify responsive behavior and supported browser or platform compatibility.
- Inspect browser or runtime console output and network behavior.
- Run the project's lint, type-check, test, and build commands.
- Add regression coverage for fixed defects.

## 11. Maintainability and Dependencies

- Follow established language, framework, and project conventions.
- Use the project's existing dependency versions and supported APIs.
- Avoid adding a dependency for functionality already available in the platform or project.
- Evaluate maintenance status, compatibility, security, and bundle impact before adding dependencies.
- Keep component interfaces and shared utilities understandable.
- Avoid premature generalization and unnecessary configuration layers.
- Document non-obvious decisions and important constraints.
- Remove obsolete code only when its removal is within the requested scope.

---

## Final Frontend Quality Checklist

Before considering frontend work complete, verify:

- [ ] The requested user flow works as expected.
- [ ] Loading, empty, error, success, and disabled states are handled where applicable.
- [ ] Components follow the existing architecture and design system.
- [ ] State ownership and data flow are clear.
- [ ] Async operations handle stale responses and duplicate submissions.
- [ ] Accessibility basics pass: keyboard, focus, labels, semantics, and contrast.
- [ ] Responsive behavior is acceptable at supported viewport sizes and zoom levels.
- [ ] No unintended console errors or broken network behavior remain.
- [ ] No secrets or sensitive information are exposed.
- [ ] Performance is appropriate for the affected user flow.
- [ ] Relevant tests, checks, and builds have been executed.