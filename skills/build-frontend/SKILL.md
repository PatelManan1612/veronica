---
name: build-frontend
description: "Designs, implements, and modifies frontend applications, UI components, pages, client-side behavior, routing, forms, state management, data fetching, and browser or client-platform integrations. Use when building frontend features, fixing UI defects, or changing existing client-side behavior."
---

# Build Frontend

## Objective

Deliver correct, accessible, responsive, maintainable frontend functionality that satisfies user requirements and follows the existing application architecture and design system.

This skill guides frontend implementation across web frameworks, programming languages, and supported client platforms.

It must use the applicable engineering rulebooks as authoritative standards.

## Workflow

### 1. Understand the User Flow

- Identify the user task, expected behavior, and success criteria.
- Understand the existing and expected navigation flow.
- Identify success, loading, empty, partial, error, and disabled states.
- Identify user input, validation, and submission requirements.
- Confirm responsive, accessibility, browser, and platform expectations.
- Identify API dependencies, data requirements, and external integrations.
- Clarify uncertain requirements before making assumptions that affect behavior.

### 2. Inspect the Existing Frontend

For an existing application, inspect:

- Project structure, entry points, routes, and layouts.
- Existing components and reusable UI patterns.
- Design tokens, themes, styling conventions, and component libraries.
- State management and data-fetching approaches.
- API clients, request utilities, and error-handling patterns.
- Form handling and validation conventions.
- Authentication, authorization, and navigation boundaries.
- Existing tests, linting, type-checking, and build configuration.
- Relevant package versions and platform constraints.

Follow established patterns before introducing new abstractions, dependencies, or architectural changes.

For a new application, establish only the architecture and conventions required by the actual requirements.

### 3. Plan the Change

- Identify the components, pages, routes, and utilities affected.
- Define component responsibilities and state ownership.
- Determine whether state belongs locally, globally, in the URL, or in a server-state layer.
- Define data flow and side effects.
- Identify loading, empty, error, and success behavior.
- Plan form validation and submission handling where applicable.
- Plan accessibility, keyboard navigation, and focus management.
- Consider responsive layouts and supported devices.
- Identify async race conditions, cancellation, retries, and duplicate-submit risks.
- Identify security and privacy implications.
- Keep the implementation within the requested scope.

### 4. Implement

- Use the existing framework, language, component architecture, and design system.
- Prefer semantic elements and accessible native controls.
- Keep components focused and reusable where reuse is meaningful.
- Keep state minimal and derive values instead of duplicating them.
- Separate presentation from business logic and data access where practical.
- Follow established API and data-fetching patterns.
- Handle asynchronous operations, stale responses, and cancellation appropriately.
- Preserve user input when validation or network errors occur.
- Prevent accidental duplicate submissions.
- Provide clear loading, empty, error, and recovery states.
- Avoid exposing secrets or sensitive data in client code, URLs, logs, or storage.
- Avoid unnecessary dependencies, abstractions, and unrelated refactoring.
- Match existing visual and interaction conventions.

### 5. Verify

- Test the primary user journey.
- Test relevant loading, empty, error, success, and disabled states.
- Verify form validation and server-side error handling.
- Check keyboard navigation, focus behavior, labels, and accessible names.
- Check responsive layouts at relevant viewport sizes and zoom levels.
- Verify browser or platform compatibility where required.
- Inspect console output and network requests.
- Check for stale requests, duplicate submissions, and unexpected state changes.
- Run relevant unit, component, integration, and end-to-end tests.
- Run project lint, type-check, and build commands.
- Add or update regression tests for fixed defects.

### 6. Review and Report

- Review the final changes against the original requirement.
- Check for unrelated modifications and unnecessary complexity.
- Confirm that existing application conventions have been preserved.
- Identify any remaining limitations or unverified behavior.
- Report:
  - What was implemented or fixed.
  - Which components, pages, or flows were affected.
  - Which tests and checks were executed.
  - Any remaining risks or follow-up work.

## Required Rules

Load these rulebook files before applying this workflow (`get_rule`, or `get_master_rules` for `MASTER.md`):

- `MASTER.md`
- `rules/FRONTEND.md`
- `rules/UI-DESIGN.md`
- `rules/PERFORMANCE.md`

Load additional rulebooks when the task crosses into other engineering areas.

Examples:

- API integration or backend behavior: `rules/BACKEND.md` and `rules/API-DESIGN.md`.
- Authentication, authorization, or sensitive data: `rules/SECURITY.md`.
- Database-related client behavior: applicable data-modeling and backend rules.
- Automated testing: applicable testing rules.

## References

Read [references/example.md](references/example.md) when practical implementation scenarios, technology-specific guidance, or verification examples would help apply this workflow.

The examples are guidance, not mandatory templates. Adapt them to the actual project architecture, language, framework, design system, supported platforms, and business requirements.

Use only the technology references relevant to the project. Do not assume that every listed framework, library, or tool is installed or required.