# DOCUMENTATION — Technical Documentation Rules

**Scope:** READMEs, API references, architecture documentation, ADRs, runbooks, onboarding guides, tutorials, changelogs, release notes, configuration references, and operational documentation.

These rules define the standards for creating, reviewing, maintaining, and publishing technical documentation across software projects, platforms, services, and infrastructure.

Documentation is part of the engineering deliverable. It must describe the actual system, help its intended audience complete a task, and remain maintainable as the system evolves.

---

## 1. Core Principles

- Document for a clearly identified audience and purpose.
- Prefer accurate, actionable documentation over unnecessary volume.
- Keep documentation consistent with actual code, configuration, APIs, and operational behavior.
- Maintain one canonical source for each piece of information whenever practical.
- Link to authoritative documentation instead of maintaining unnecessary duplicates.
- Keep documentation close to the code or system it describes when practical.
- Update affected documentation in the same change as the implementation.
- Distinguish verified facts, assumptions, recommendations, and unverified information.
- Use examples that reflect realistic usage without exposing private information.
- Make documentation discoverable and easy to navigate.
- Treat documentation changes as reviewable engineering changes.

**Project-stage adaptation:**

- For new projects, document purpose, architecture, prerequisites, setup, development commands, testing, deployment, and important decisions.
- For existing projects, inspect current documentation before writing and update affected canonical sources.
- For mature systems, prioritize ownership, versioning, compatibility, operational procedures, recovery, and maintenance.
- For prototypes, keep documentation proportional to the project's expected lifetime and risk.

---

## 2. Audience and Documentation Purpose

Identify the intended reader before choosing the document structure.

Common audiences include:

- Developers contributing to the codebase.
- New team members setting up the project.
- API consumers integrating external systems.
- Operators deploying and maintaining services.
- Support engineers troubleshooting issues.
- Architects reviewing technical decisions.
- Security and compliance reviewers.
- End users configuring or using a product.

Common documentation goals include:

- Understanding what a system does.
- Installing and configuring software.
- Developing and testing locally.
- Integrating with an API or SDK.
- Understanding architecture and dependencies.
- Operating and troubleshooting a service.
- Understanding a technical decision.
- Upgrading between versions.
- Recovering from failures.

Do not combine unrelated audiences into one document when separate documentation would be clearer.

---

## 3. Documentation Types and Standards

### 3.1 README

A README should help readers understand the project and get started.

Include relevant sections:

- Project name and purpose.
- Problem solved and intended audience.
- Key capabilities.
- Supported platforms or runtime requirements.
- Prerequisites.
- Installation and setup.
- Environment configuration.
- Development commands.
- Testing, linting, and build instructions.
- Deployment overview.
- Project structure when useful.
- Links to API references, architecture documents, ADRs, and runbooks.
- Contribution guidelines.
- License and ownership where applicable.

Avoid turning the README into a complete copy of every other document.

### 3.2 Architecture Documentation

Architecture documentation should explain the system's structure and important boundaries.

Include:

- System purpose and context.
- Major components and responsibilities.
- Component interactions and dependencies.
- Data flows and ownership.
- Integration boundaries.
- Authentication and authorization boundaries.
- Deployment topology where relevant.
- Critical failure paths.
- Important constraints and trade-offs.
- Links to related ADRs.

Use architecture diagrams when they improve understanding.

Diagrams must have meaningful labels and remain synchronized with the implementation.

### 3.3 Architecture Decision Records (ADRs)

An ADR records a significant technical decision and its reasoning.

Include:

- Title and identifier.
- Status.
- Date or relevant version.
- Context and problem.
- Decision drivers and constraints.
- Considered alternatives.
- Selected decision.
- Consequences and trade-offs.
- Related decisions or references.

Accepted ADRs should not be silently rewritten to represent a different decision.

If a decision changes:

- Create a new ADR.
- Reference the previous decision.
- Mark the previous ADR as superseded or otherwise update its status.
- Explain why the decision changed.

### 3.4 API Documentation

API documentation must describe the actual externally observable contract.

Include, where applicable:

- Base URL and API version.
- Authentication and authorization requirements.
- Endpoints and HTTP methods.
- Path, query, header, and body parameters.
- Required and optional fields.
- Data types, formats, constraints, and defaults.
- Request and response examples.
- Status codes and error formats.
- Pagination, filtering, sorting, and rate limits.
- Idempotency behavior.
- Webhook events and signature verification.
- Versioning and deprecation policies.
- Compatibility requirements.

For schema-driven APIs, document the canonical contract format where applicable:

- OpenAPI for HTTP APIs.
- AsyncAPI for event-driven APIs.
- GraphQL schema and operation documentation.
- Protocol Buffers or equivalent interface definitions for RPC systems.

Do not invent API behavior or document examples that contradict the actual implementation.

### 3.5 Runbooks

Runbooks must help authorized operators respond safely to operational situations.

Include:

- Purpose and scope.
- Service and operational ownership.
- Triggering alert or symptom.
- User and business impact.
- Severity or priority guidance.
- Required permissions and prerequisites.
- Relevant dashboards, logs, and telemetry.
- Diagnostic checks.
- Safe remediation steps.
- Stop conditions and escalation paths.
- Rollback or recovery procedures.
- Verification of recovery.
- Evidence and incident-record requirements.
- Last-reviewed date.

Separate diagnostic commands from commands that modify production state.

Clearly label destructive, irreversible, or high-risk operations.

### 3.6 How-To Guides and Tutorials

How-to guides should help readers complete a specific task.

Include:

- Expected outcome.
- Prerequisites.
- Required permissions and tools.
- Ordered steps.
- Expected result after important steps.
- Common errors and troubleshooting.
- Cleanup or rollback instructions when relevant.

Tutorials may teach concepts progressively, but should not hide prerequisites or assume unexplained knowledge.

### 3.7 Reference Documentation

Reference documentation should describe available technical interfaces and their properties.

Examples include:

- Configuration options.
- Environment variables.
- CLI commands.
- SDK methods.
- Database schemas.
- Event types.
- Permissions.
- Feature flags.
- Error codes.

Prefer structured and consistent descriptions.

For configuration references, include:

- Name.
- Purpose.
- Type.
- Required or optional status.
- Default value.
- Valid values or constraints.
- Example.
- Security considerations.

Never include actual secret values.

### 3.8 Changelogs and Release Notes

Changelogs record meaningful changes between versions.

Include relevant categories:

- Added.
- Changed.
- Fixed.
- Deprecated.
- Removed.
- Security.

Release notes should communicate user and operator impact.

Explicitly identify:

- Breaking changes.
- Migration requirements.
- Configuration changes.
- API compatibility changes.
- Data migration requirements.
- Required deployment coordination.
- Known issues and limitations.

Do not expose internal implementation details unless they help the intended audience.

### 3.9 Onboarding and Setup Documentation

Onboarding documentation should allow a new contributor to reach a working development environment.

Include:

- Required hardware and software where relevant.
- Supported runtime and tool versions.
- Repository access and prerequisites.
- Dependency installation.
- Environment configuration.
- Database, service, and infrastructure setup.
- Local execution.
- Tests and validation.
- Common setup failures.
- Links to team conventions and ownership information.

Test onboarding instructions from a clean environment when practical.

---

## 4. Content Quality and Structure

- Begin with the document's purpose and intended audience.
- Use descriptive titles and predictable headings.
- Organize content from essential information to advanced details.
- Prefer short paragraphs and meaningful lists.
- Use tables for structured comparisons or reference data.
- Use consistent terminology throughout the project.
- Define unfamiliar terms and acronyms.
- Use concrete examples where they improve understanding.
- Distinguish placeholders from real values.
- Identify operating systems, runtime versions, and environment assumptions.
- Include expected outcomes for important procedures.
- Explain failure modes when they are relevant to the task.
- Link related documents rather than repeating entire sections.
- Avoid vague instructions such as "configure the server correctly."
- Avoid claims such as "always," "never," or "guaranteed" unless technically justified.

Documentation should be concise without removing information necessary to complete the task safely.

---

## 5. Commands, Code Samples, and Examples

Commands and code samples must be treated as executable technical content.

- Verify commands against the actual project and supported tool versions.
- Do not invent scripts, flags, paths, configuration keys, or package names.
- Specify the expected working directory when relevant.
- Identify required permissions.
- Identify destructive or irreversible effects.
- Include expected output or success indicators where useful.
- Explain placeholders and sample values.
- Use realistic but non-sensitive examples.
- Avoid copying production credentials, customer data, or internal secrets.
- Identify version-specific behavior.
- Do not describe sample code as production-ready unless it has been reviewed accordingly.

When a command cannot be verified, label it clearly as unverified or illustrative.

Prefer runnable examples that readers can adapt safely.

---

## 6. Accuracy and Source of Truth

Documentation must be based on authoritative sources.

For existing systems, inspect relevant sources such as:

- Source code and public interfaces.
- Configuration and environment validation.
- Package manifests and lockfiles.
- Build scripts and deployment definitions.
- API schemas and generated specifications.
- Database migrations and models.
- Automated tests.
- Infrastructure definitions.
- Existing operational procedures.
- Version history and accepted ADRs.

Use the actual implementation as the source of truth for current behavior.

When sources conflict:

1. Identify the conflicting information.
2. Determine which source is authoritative for the behavior.
3. Verify against implementation or an appropriate test.
4. Update the canonical documentation.
5. Report unresolved uncertainty.

Do not silently convert assumptions into documented facts.

---

## 7. Documentation Maintenance and Ownership

Living documentation must have a clear maintenance path.

- Assign an owner or responsible team.
- Define a review cadence appropriate to the document's risk and change frequency.
- Update documentation alongside relevant code and configuration changes.
- Review linked documents when changing shared interfaces.
- Remove or archive obsolete documents.
- Mark superseded documents clearly.
- Keep navigation, indexes, and cross-references current.
- Avoid maintaining multiple competing copies of the same procedure.
- Record version and date context when behavior differs across releases.

Documentation ownership should be clear even when the original author is no longer responsible.

For generated documentation, identify the source specification and generation process.

Do not manually edit generated output if the canonical source should be changed instead.

---

## 8. API and Contract Documentation Maintenance

API documentation must remain synchronized with the actual contract.

When an API changes, review:

- Request and response schemas.
- Required and optional fields.
- Validation rules.
- Authentication and permissions.
- Error behavior.
- Pagination and filtering.
- Rate limits.
- Webhooks and events.
- Version compatibility.
- SDK examples.
- Migration and deprecation instructions.

Use contract validation, schema generation, or automated documentation checks where practical.

Breaking changes must be clearly identified and communicated.

Do not document an endpoint as supported merely because a route or schema exists; verify its actual availability and behavior.

---

## 9. Operational and Security Documentation

Operational documentation must prioritize safe execution.

- Document the permissions required for each sensitive action.
- Clearly identify production-specific procedures.
- Include stop conditions and escalation paths.
- Explain data-loss and service-impact risks.
- Distinguish reversible and irreversible operations.
- Document rollback limitations.
- Explain backup and restore dependencies.
- Include verification steps after recovery.
- Keep emergency procedures accessible to authorized operators.
- Test critical recovery instructions where feasible.

Security documentation must not expose:

- Passwords, API keys, tokens, or private keys.
- Customer or personal information.
- Sensitive production configuration.
- Private internal URLs or network details in public documentation.
- Exploit-enabling operational details beyond the intended audience.

Use approved access-controlled locations for sensitive operational material.

Document security controls and procedures without disclosing the secrets used to operate them.

---

## 10. Versioning, Compatibility, and Deprecation

Documentation must make version-specific behavior clear.

- Identify the software or API version when relevant.
- Distinguish current instructions from legacy instructions.
- Avoid mixing incompatible versions in a single procedure.
- Document supported and unsupported upgrade paths.
- Explain breaking changes and migration steps.
- Provide deprecation timelines where known.
- Link to the replacement for deprecated functionality.
- Preserve historical release information where required.

When documentation describes multiple versions, make the applicable version easy to identify.

---

## 11. Documentation for Different Technology Ecosystems

Apply these standards regardless of the implementation language, framework, or deployment platform.

Relevant documentation may include:

- Web frontend and backend applications.
- Mobile applications.
- Desktop applications.
- APIs and SDKs.
- Command-line tools.
- Libraries and packages.
- Databases and data platforms.
- Distributed systems and event-driven architectures.
- Cloud infrastructure and serverless services.
- Containers and orchestration platforms.
- Machine learning and AI systems.
- Embedded and IoT systems.
- Data pipelines and analytics platforms.

Use ecosystem-specific conventions and official references where appropriate.

Do not assume that one language, framework, documentation generator, or hosting platform applies to every project.

---

## 12. Diagrams and Visual Documentation

Use diagrams when they communicate structure or behavior more effectively than prose.

Common diagram types:

- System context diagrams.
- Container and component diagrams.
- Sequence diagrams.
- Data flow diagrams.
- Entity relationship diagrams.
- Deployment diagrams.
- State transition diagrams.
- Network and infrastructure diagrams.
- Workflow diagrams.

Standards:

- Use consistent terminology with the implementation.
- Label important boundaries and dependencies.
- Include direction for flows where relevant.
- Avoid unnecessary visual complexity.
- Identify external systems and trust boundaries.
- Keep diagrams version-controlled when practical.
- Prefer maintainable source formats over uneditable screenshots.
- Update diagrams when the represented architecture changes.

A diagram must clarify the system, not merely decorate the document.

---

## 13. Accessibility, Discoverability, and Usability

Documentation must be easy to find, read, and navigate.

- Use descriptive link text.
- Maintain a logical heading hierarchy.
- Provide meaningful alternative text for informative images.
- Avoid communicating meaning through color alone.
- Use readable code blocks and tables.
- Keep navigation consistent.
- Avoid excessively long pages without useful section navigation.
- Use accessible formatting and document structures.
- Ensure important instructions are not hidden only in images.

For public documentation sites, follow applicable accessibility standards and the platform's documentation conventions.

---

## 14. Documentation Testing and Verification

Verify documentation according to its risk and intended use.

Possible verification methods:

- Execute setup instructions in a clean environment.
- Run documented build, test, and development commands.
- Validate API examples against the actual schema or service.
- Compile code samples where practical.
- Validate configuration examples.
- Check links and anchors.
- Validate generated documentation.
- Review diagrams against implementation.
- Test runbook procedures in a safe environment.
- Ask another developer or operator to follow critical instructions.

Automate documentation checks where practical.

Examples include:

- Markdown linting.
- Link checking.
- Spelling and terminology checks.
- API schema validation.
- Code sample compilation.
- Documentation build validation.
- Generated documentation consistency checks.

Report anything that could not be verified.

---

## 15. Review and Completion Requirements

Before completing documentation work:

1. Confirm the intended audience and task.
2. Identify the canonical documentation location.
3. Inspect implementation and existing documentation.
4. Update or create the appropriate document type.
5. Verify technical claims and examples.
6. Review security and privacy implications.
7. Check links, navigation, and formatting.
8. Confirm ownership and maintenance expectations.
9. Report verification results and known gaps.

Do not claim documentation has been tested when only its text has been reviewed.

---

## Final Documentation Checklist

Before considering documentation work complete, verify:

- [ ] Audience, purpose, and scope are clear.
- [ ] The document type is appropriate for the task.
- [ ] Content matches actual implementation and behavior.
- [ ] Canonical sources are identified.
- [ ] Commands, code, configuration, and links were verified where possible.
- [ ] Assumptions and unverified information are labeled.
- [ ] Prerequisites and expected outcomes are clear.
- [ ] Errors, troubleshooting, and recovery are documented where relevant.
- [ ] Version and compatibility information is accurate.
- [ ] Security-sensitive information is not exposed.
- [ ] Ownership and maintenance paths are clear.
- [ ] Stale or duplicate documentation is updated or archived.
- [ ] Relevant diagrams and references are current.
- [ ] Verification performed and remaining gaps are reported.
