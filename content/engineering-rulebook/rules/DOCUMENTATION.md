# DOCUMENTATION — Technical Knowledge and Change Records

## Adapt to the project stage

- For a new project, document the intended users, goals, decisions, and first setup steps. Mark proposals and unverified commands clearly.
- For an existing project, update the documentation alongside changed behavior. Check examples and links against the current implementation.

## 1. Documentation principles

- Document how to use, run, configure, test, operate, and extend the project.
- Write for the intended reader: developer, operator, API consumer, or end user.
- Prefer concise, accurate, task-oriented documentation.
- Keep documentation close to the code or contract it describes.
- Avoid duplicating information that will quickly drift.
- Never document behavior that has not been verified.

## 2. README and setup

A useful project README should include, as applicable:
- What the project does.
- Main capabilities and supported platforms.
- Technology stack and prerequisites.
- Installation and setup.
- Environment variable names (never secret values).
- Development, test, build, and run commands.
- Architecture overview and key directories.
- Deployment and troubleshooting.
- Links to API docs and contribution guidance.

## 3. Architecture decisions

- Record significant decisions in short Architecture Decision Records (ADRs).
- Include context, decision, alternatives, consequences, and date/status.
- Document why a non-obvious choice was made, not just what was chosen.
- Update or supersede old decisions when architecture changes.

## 4. Code and API documentation

- Explain public interfaces, non-obvious constraints, side effects, and important invariants.
- Keep API schemas/examples synchronized with implementation.
- Include error behavior, auth requirements, pagination, limits, and compatibility expectations.
- Avoid comments that merely translate each line of code into prose.

## 5. Change documentation

- Update setup docs when commands or configuration change.
- Update user-facing docs when behavior changes.
- Keep changelogs focused on meaningful changes.
- Include migration notes for breaking or operationally significant changes.
- Do not claim a feature, test, or deployment exists unless it does.
