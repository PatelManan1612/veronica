---
name: write-technical-docs
description: "Creates, reviews, and maintains accurate technical documentation, including READMEs, API references, architecture documents, ADRs, runbooks, onboarding guides, changelogs, and developer workflows. Use when documenting or explaining software behavior, setup, integrations, technical decisions, or operational procedures."
---

# Write Technical Documentation

## Objective

Produce accurate, maintainable, and task-oriented documentation that helps its intended reader understand a system or complete a task without guessing.

This skill defines the workflow for documentation work. Applicable engineering rulebooks remain authoritative and must be followed.

## Core Principles

- Inspect before documenting.
- Use implementation and verified behavior as the source of truth.
- Choose the document structure according to the reader's task.
- Prefer actionable instructions over unnecessary explanation.
- Keep documentation close to the system it describes.
- Update existing canonical documentation instead of creating unnecessary duplicates.
- Verify commands, code samples, links, and technical claims wherever practical.
- Clearly identify assumptions and unverified information.
- Never expose secrets or unauthorized internal information.
- Report verification performed and remaining gaps.

---

## Required Rules

Load these rulebooks before applying the workflow using the available rulebook tools:

- `MASTER.md`
- `rules/DOCUMENTATION.md`
- `rules/AI-AGENT-WORKFLOW.md`

Load additional rulebooks when documentation work crosses into other engineering areas.

Examples:

- API documentation: `API-DESIGN.md`
- Database documentation: `DATABASE.md`
- Architecture documentation: `SYSTEM-DESIGN.md`
- Deployment and operations: `DEVOPS.md`
- Testing documentation: `TESTING.md`
- UI documentation: `UI-DESIGN.md`
- Security documentation: the applicable security rulebook.

Do not assume that a rulebook is loaded merely because its filename is mentioned.

---

## Workflow

### 1. Understand the Documentation Request

Identify:

- What needs to be documented.
- Why the documentation is needed.
- Who will read it.
- What the reader should understand or accomplish.
- Whether the documentation is internal, public, or restricted.
- Whether the work is creating, updating, reviewing, or restructuring documentation.

Identify the expected result.

Examples:

- A developer can run the application locally.
- An API consumer can integrate an endpoint.
- An operator can safely respond to an alert.
- A reviewer can understand an architecture decision.
- A new team member can understand the project structure.

Do not begin writing until the purpose and audience are sufficiently clear.

### 2. Select the Appropriate Document Type

Choose the document type that best serves the reader's task.

| Reader's need                   | Recommended documentation  |
| ------------------------------- | -------------------------- |
| Understand a project            | README                     |
| Install and configure software  | Setup guide                |
| Complete a specific task        | How-to guide               |
| Learn a concept                 | Tutorial                   |
| Understand an interface         | API or technical reference |
| Understand system structure     | Architecture documentation |
| Understand a technical decision | ADR                        |
| Respond to an operational issue | Runbook                    |
| Understand a new release        | Changelog or release notes |
| Configure a system              | Configuration reference    |
| Start contributing              | Developer onboarding guide |

Avoid combining unrelated content into one document.

If multiple documents are required, establish their relationship and canonical locations.

### 3. Inspect the Existing Project

For existing projects, inspect the actual implementation before documenting it.

Relevant sources include:

#### Code and Configuration

- Source code and module structure.
- Package manifests and lockfiles.
- Environment variable validation.
- Application configuration.
- Build and execution scripts.
- API routes and schemas.
- Database models and migrations.
- Authentication and authorization logic.
- Background jobs and event handlers.
- Infrastructure and deployment definitions.

#### Existing Documentation

- README files.
- Existing guides and references.
- Architecture documents.
- ADRs.
- Runbooks.
- Changelogs.
- API specifications.
- Documentation indexes and navigation.

#### Verification Sources

- Automated tests.
- Build output.
- CLI help output.
- API responses.
- Deployment configuration.
- Version history.
- Existing operational evidence.

Do not assume existing documentation is correct.

Identify outdated, duplicated, incomplete, or contradictory information.

### 4. Establish the Source of Truth

Before drafting:

1. Identify the implementation or specification that defines the behavior.
2. Identify the canonical documentation location.
3. Determine whether related documents need updates.
4. Identify version-specific behavior.
5. Record uncertainties that cannot be resolved from available evidence.

Examples:

- Environment variable documentation should match actual configuration validation.
- API documentation should match actual request and response contracts.
- Database documentation should match the schema and migrations.
- Deployment documentation should match the current pipeline and infrastructure.
- Runbooks should match actual operational permissions and recovery procedures.

If the implementation and documentation disagree, verify the implementation before changing the documentation.

### 5. Plan the Document Structure

Create a structure appropriate to the document type.

Consider:

- Purpose and scope.
- Audience.
- Prerequisites.
- Important concepts.
- Ordered procedures.
- Configuration and examples.
- Expected results.
- Failure modes.
- Troubleshooting.
- Security considerations.
- Related references.
- Ownership and maintenance.

Do not force every section into every document.

Include only information that helps the intended reader.

### 6. Draft the Documentation

Write with the following standards:

- Use direct and unambiguous language.
- Prefer descriptive headings.
- Use ordered steps for procedures.
- Use tables for structured reference information.
- Define technical terms when necessary.
- Keep examples consistent with the actual stack.
- Identify placeholders clearly.
- State prerequisites and assumptions.
- Explain expected outcomes.
- Include recovery and troubleshooting where relevant.
- Link to authoritative related documents.
- Avoid unnecessary duplication.

#### README-specific guidance

Document:

- Project purpose.
- Prerequisites.
- Installation.
- Configuration.
- Development commands.
- Testing and build.
- Deployment overview.
- Related references.

#### API-specific guidance

Document:

- Endpoint and method.
- Authentication.
- Parameters and validation.
- Request and response schemas.
- Error behavior.
- Pagination and limits.
- Examples.
- Versioning and compatibility.

#### ADR-specific guidance

Document:

- Context.
- Constraints.
- Decision drivers.
- Alternatives.
- Selected decision.
- Consequences.
- Status and related decisions.

#### Runbook-specific guidance

Document:

- Trigger or symptom.
- Impact.
- Permissions and prerequisites.
- Diagnostic checks.
- Safe remediation.
- Stop conditions.
- Escalation.
- Rollback and recovery.
- Verification.

#### Changelog-specific guidance

Document:

- User-visible changes.
- Fixes and improvements.
- Breaking changes.
- Deprecations.
- Migration requirements.
- Operational impact.

### 7. Verify Commands, Examples, and Claims

Verify documentation against actual project behavior.

Where practical:

- Run documented commands.
- Check installation and setup from a clean environment.
- Validate code samples.
- Validate API request and response examples.
- Check configuration names and defaults.
- Confirm file paths and package names.
- Check internal and external links.
- Validate diagrams against implementation.
- Test operational procedures safely.

For unverified content:

- Mark it clearly.
- Explain why it could not be verified.
- Avoid presenting assumptions as facts.

Never claim a command or procedure works merely because it looks syntactically correct.

### 8. Review Security and Privacy

Before publishing documentation:

- Remove credentials, tokens, and private keys.
- Avoid customer or personal data.
- Review internal URLs and infrastructure details.
- Check whether operational instructions require restricted access.
- Identify dangerous commands and irreversible actions.
- Verify that examples use safe sample values.
- Ensure public documentation does not expose restricted internal procedures.

Sensitive operational documentation belongs in an appropriately access-controlled location.

### 9. Review Documentation Consistency

Check:

- Terminology and naming.
- Heading structure.
- Formatting.
- Cross-references.
- Version information.
- Links and anchors.
- Duplicate content.
- Ownership.
- Navigation.
- Generated documentation sources.

Update related documents when a shared contract or behavior changes.

### 10. Maintain Documentation

When updating existing documentation:

- Preserve useful existing information.
- Remove stale instructions.
- Update related references.
- Mark superseded decisions.
- Avoid creating competing copies.
- Keep generated content synchronized with its source.
- Update ownership or review information when necessary.

For significant technical decisions, create or update ADRs rather than hiding the reasoning inside an implementation guide.

### 11. Report the Result

Provide a concise summary containing:

- Documents created or updated.
- Important sections or changes.
- Source files or behavior used for verification.
- Commands, examples, and links tested.
- Unverified areas.
- Remaining documentation gaps.

Distinguish between documentation review and execution-based verification.

---

## Document-Type Review Checklists

### README

- [ ] Purpose and audience are clear.
- [ ] Prerequisites are accurate.
- [ ] Setup instructions are complete.
- [ ] Environment variables are documented safely.
- [ ] Run, test, and build commands are verified.
- [ ] Related documentation is linked.

### API Documentation

- [ ] Endpoints and methods match implementation.
- [ ] Authentication and authorization are documented.
- [ ] Parameters and schemas are accurate.
- [ ] Responses and errors are documented.
- [ ] Examples are valid.
- [ ] Versioning and compatibility are clear.

### ADR

- [ ] Context and problem are clear.
- [ ] Constraints and decision drivers are recorded.
- [ ] Alternatives are considered.
- [ ] Decision and consequences are explicit.
- [ ] Status and related decisions are recorded.

### Runbook

- [ ] Trigger and impact are clear.
- [ ] Permissions and prerequisites are documented.
- [ ] Diagnostic steps are actionable.
- [ ] Remediation is safe.
- [ ] Stop conditions and escalation are clear.
- [ ] Rollback and recovery are covered.
- [ ] Recovery verification is defined.

### General Documentation

- [ ] Audience and purpose are clear.
- [ ] Content matches actual behavior.
- [ ] Commands, examples, and links are verified where possible.
- [ ] Assumptions and gaps are identified.
- [ ] No secrets or sensitive data are exposed.
- [ ] Ownership and maintenance paths are clear.
- [ ] Related canonical documentation is updated.

---

## References

Read [references/example.md](references/example.md) when practical worked examples, document structures, or reference resources would help complete the task.

The examples are implementation guidance, not mandatory templates. Adapt them to the actual project, audience, architecture, technology stack, and operational requirements.
