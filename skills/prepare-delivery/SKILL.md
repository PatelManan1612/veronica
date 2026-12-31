---
name: prepare-delivery
description: "Plans, implements, and verifies software delivery workflows, CI/CD pipelines, reproducible builds, infrastructure configuration, environment management, deployments, releases, rollback, monitoring, and operational readiness. Use when setting up CI, preparing production releases, configuring cloud or self-hosted infrastructure, automating deployments, or improving software operations."
---

# Prepare Delivery

## Objective

Make software changes buildable, testable, deployable, observable, and recoverable.

This skill guides an AI agent through inspecting existing delivery infrastructure, identifying operational requirements, planning changes, implementing delivery improvements, verifying deployments, and documenting the outcome.

It applies across:

- Cloud and on-premises infrastructure.
- Virtual machines and bare-metal servers.
- Containers and orchestration platforms.
- Serverless and managed application platforms.
- Web, backend, desktop, and mobile applications.
- Monolithic and distributed systems.
- Automated and partially manual release processes.

This skill must follow the applicable engineering rulebooks and the actual capabilities of the project's platform.

---

## 1. Required Rules and References

Before applying this workflow, load the applicable authoritative rulebooks using the available MCP rulebook tools:

- `MASTER.md`
- `rules/DEVOPS.md`
- `rules/SECURITY.md`
- `rules/DOCUMENTATION.md`

Load additional rulebooks when the task crosses into other engineering areas.

Examples:

| Task area                   | Additional rulebooks               |
| --------------------------- | ---------------------------------- |
| Application build           | Frontend or backend engineering    |
| Database deployment         | Database engineering               |
| Schema migration            | Database and data modeling         |
| API deployment              | API design and backend engineering |
| Containerization            | Backend engineering and security   |
| Infrastructure architecture | System design and security         |
| Test pipeline               | Testing                            |
| Performance monitoring      | Performance and system design      |
| Release documentation       | Technical documentation            |

Use the actual rulebook names and paths exposed by the MCP server. Do not assume a rulebook exists because it appears in this list.

Read [references/example.md](references/example.md) when a worked scenario, pipeline example, deployment checklist, or operational template would improve the result.

Rulebooks define authoritative standards. This skill defines the delivery workflow. The examples demonstrate possible applications.

---

## 2. Determine the Delivery Task

First identify what the user expects.

Possible tasks include:

- Setting up CI for a new repository.
- Improving an existing CI pipeline.
- Creating build and packaging workflows.
- Containerizing an application.
- Preparing infrastructure as code.
- Configuring development, staging, or production environments.
- Automating deployments.
- Designing a release strategy.
- Preparing a database-backed deployment.
- Setting up observability.
- Improving security in CI/CD.
- Creating rollback and recovery procedures.
- Troubleshooting failed builds or deployments.
- Preparing an application for production.

Determine whether the request is:

- Planning only.
- Configuration or code implementation.
- Troubleshooting.
- Actual deployment.
- Operational documentation.
- A combination of these.

Do not deploy, modify infrastructure, or execute destructive operations merely because the user asks to prepare a release.

Confirm authorization and target environment before high-impact actions.

---

## 3. Understand the Delivery Target

### Step 1: Identify the Application and Artifact

Determine:

- Application or service type.
- Runtime and framework.
- Build system.
- Artifact type.
- Deployment target.
- Required platform and architecture.
- Supported runtime versions.
- Required external dependencies.

Possible artifacts include:

- Executable applications.
- Web bundles.
- Packages and libraries.
- Container images.
- Serverless deployment packages.
- Mobile application packages.
- Desktop installers.
- Infrastructure modules.
- Static websites.
- Helm charts or deployment manifests.

Do not assume that every application produces a container image or uses a conventional build pipeline.

### Step 2: Identify Environments

Determine which environments exist:

- Local.
- CI/test.
- Development.
- Integration.
- Staging.
- Production.
- Disaster recovery.

Identify how code and artifacts move between them.

### Step 3: Identify Operational Requirements

Determine:

- Availability requirements.
- Expected deployment downtime.
- Rollout strategy.
- Traffic and capacity expectations.
- Recovery requirements.
- Monitoring and alerting requirements.
- Security and compliance requirements.
- Approval and ownership requirements.

### Step 4: Identify Constraints

Examples:

- Platform restrictions.
- Cloud provider limitations.
- Deployment quotas.
- Runtime version requirements.
- Maintenance windows.
- Network restrictions.
- Limited infrastructure access.
- Cost constraints.
- Existing release processes.

Separate confirmed constraints from assumptions.

---

## 4. Inspect Existing Delivery Infrastructure

For an existing project, inspect the actual repository and deployment environment before proposing changes.

### Repository Inspection

Inspect relevant:

- Package manifests and lockfiles.
- Build scripts and configuration.
- CI workflow definitions.
- Deployment scripts.
- Container definitions.
- Infrastructure-as-code files.
- Environment and configuration templates.
- Secret references.
- Release and versioning configuration.
- Test and quality-check configuration.
- Health checks and monitoring setup.
- Deployment and recovery documentation.

### Infrastructure Inspection

Where access is available and authorized, inspect:

- Deployment targets.
- Runtime versions.
- Environment configuration.
- Service identities and permissions.
- Networking and storage dependencies.
- Current artifact versions.
- Health and readiness status.
- Existing alerts and dashboards.
- Infrastructure state and drift.

Do not assume a configuration file describes the currently deployed environment. Verify actual deployment state when required and authorized.

### Establish the Existing Workflow

Trace the current process:

1. Source change.
2. Dependency installation.
3. Build.
4. Tests and validation.
5. Artifact creation.
6. Artifact publication.
7. Environment deployment.
8. Health verification.
9. Release completion.

Identify manual steps, failure points, missing controls, and unnecessary duplication.

### Incomplete Access

If deployment or cloud access is unavailable:

- Inspect repository configuration that is accessible.
- Clearly state which environment details could not be verified.
- Do not claim that infrastructure is configured or healthy.
- Provide a conditional plan where useful.
- Identify the access or evidence required for verification.

---

## 5. Define the Delivery Strategy

### Step 1: Define Build Requirements

Identify the necessary:

- Runtime and toolchain versions.
- Dependency installation procedure.
- Build command.
- Lint and formatting checks.
- Type or static checks.
- Unit and integration tests.
- Security checks.
- Artifact generation steps.

Use existing project scripts whenever possible.

Do not invent scripts or pipeline commands. Inspect package manifests, task definitions, and documentation first.

### Step 2: Define the Artifact Strategy

Determine:

- Artifact format.
- Versioning convention.
- Storage location.
- Build metadata.
- Source revision association.
- Integrity or signature requirements.
- Retention policy.
- Promotion process.

Prefer producing an artifact once and promoting that exact artifact across environments.

### Step 3: Define the CI/CD Flow

Establish:

- Trigger conditions.
- Branch and tag policies.
- Required validation jobs.
- Build and artifact publication rules.
- Environment approval gates.
- Deployment permissions.
- Failure and retry behavior.
- Notifications and audit records.

Keep untrusted pull-request workflows separate from privileged release workflows.

### Step 4: Select the Deployment Strategy

Choose according to the system's architecture and risk.

Possible strategies:

- Rolling deployment.
- Blue-green deployment.
- Canary deployment.
- Feature-flag-controlled rollout.
- Immutable deployment.
- Recreate deployment.

Consider traffic routing, application state, database compatibility, resource capacity, and rollback complexity.

### Step 5: Define Recovery

Specify:

- Previous known-good artifact.
- Rollback conditions.
- Rollback procedure.
- Forward-recovery options.
- Database migration limitations.
- Infrastructure recovery.
- Responsible owner or approval.
- Post-recovery verification.

Do not assume that every deployment can be rolled back safely.

---

## 6. Implement Delivery Changes

### 6.1 Build and CI

- Follow existing pipeline conventions.
- Keep pipeline stages explicit and understandable.
- Use deterministic dependency installation.
- Run relevant checks before artifact publication.
- Set appropriate job timeouts.
- Cache only safe and reusable inputs.
- Keep secrets out of logs and artifacts.
- Make failures visible and actionable.
- Avoid unnecessary pipeline duplication.

### 6.2 Artifact Management

- Create identifiable artifacts from known source revisions.
- Record version and build metadata.
- Verify artifact creation.
- Publish through trusted workflows.
- Restrict artifact modification.
- Preserve artifacts needed for recovery.
- Promote verified artifacts between environments.

### 6.3 Environment Configuration

- Use approved configuration and secret stores.
- Validate required values.
- Keep environment-specific values separate from source code.
- Avoid copying production credentials into lower environments.
- Document newly introduced configuration.
- Use appropriate defaults and fail clearly when required configuration is missing.

### 6.4 Infrastructure Changes

Before modifying infrastructure:

1. Identify the exact target.
2. Inspect existing state.
3. Review the intended changes.
4. Validate configuration.
5. Assess resource and service impact.
6. Confirm authorization.
7. Apply through the approved workflow.
8. Verify actual infrastructure state.

Use infrastructure-as-code where the project supports it. Do not introduce a new infrastructure tool without a justified requirement.

### 6.5 Deployment Automation

- Use the project's approved deployment mechanism.
- Verify artifact and environment before deployment.
- Apply required approval gates.
- Use appropriate health and readiness checks.
- Handle deployment failure explicitly.
- Prevent conflicting concurrent releases.
- Preserve deployment evidence.
- Avoid undocumented manual operations.

### 6.6 Observability

Add or update monitoring according to the change.

Consider:

- Structured logs.
- Application metrics.
- Infrastructure metrics.
- Distributed traces.
- Health endpoints.
- Deployment status.
- Alert thresholds.
- Dashboards.
- Runbooks.

Do not introduce noisy or redundant monitoring without operational value.

---

## 7. Plan and Execute a Release

### Pre-Release

Verify:

- Required CI checks passed.
- Artifact identity is known.
- Source revision is known.
- Deployment target is correct.
- Required configuration is available.
- Secrets are accessible through approved mechanisms.
- Database and infrastructure changes are reviewed.
- Compatibility requirements are addressed.
- Approvals are complete.
- Monitoring and recovery procedures are ready.

### Deployment

During deployment:

- Follow the approved rollout strategy.
- Monitor deployment health.
- Verify readiness before routing traffic.
- Watch for clear failure signals.
- Pause or stop rollout when failure conditions are met.
- Avoid making unrelated changes during the release.

### Post-Deployment

Verify:

- Deployed version.
- Service readiness.
- Critical application workflows.
- Relevant API or UI behavior.
- Database and dependency connectivity.
- Background processing.
- Error rates and latency.
- Resource saturation.
- User-visible behavior.

Do not equate deployment success with application success.

### Release Completion

Record:

- Artifact version.
- Source revision.
- Target environment.
- Deployment time.
- Verification results.
- Known issues.
- Recovery actions, if any.

---

## 8. Database and Infrastructure Change Coordination

For releases involving schema or infrastructure changes:

### Database Changes

- Review migration ordering.
- Verify old/new application compatibility.
- Plan backfill behavior.
- Consider concurrent reads and writes.
- Validate backup and restoration requirements.
- Avoid destructive changes during initial rollout.
- Define forward recovery if rollback is unsafe.

### Infrastructure Changes

- Review resource dependencies.
- Validate network and access changes.
- Consider DNS and certificate propagation.
- Plan service disruption where relevant.
- Protect infrastructure state.
- Verify resource availability after changes.

### Cross-System Changes

For coordinated releases involving multiple services:

- Identify deployment dependencies.
- Define interface compatibility.
- Sequence producer and consumer changes.
- Account for asynchronous messages and retries.
- Avoid requiring simultaneous deployment unless unavoidable.
- Define partial rollout behavior.

---

## 9. Troubleshoot Delivery Failures

When a build, deployment, or operational process fails, investigate systematically.

### Step 1: Classify the Failure

Possible categories:

- Dependency installation.
- Build or compilation.
- Lint or static analysis.
- Automated tests.
- Artifact generation.
- Artifact publication.
- Authentication or permissions.
- Environment configuration.
- Infrastructure provisioning.
- Deployment execution.
- Health or readiness.
- Runtime behavior.
- External service dependency.

### Step 2: Gather Evidence

Inspect:

- Exact failing command.
- Relevant pipeline logs.
- Exit status.
- Runtime and tool versions.
- Configuration values, with secrets redacted.
- Source revision and artifact version.
- Recent relevant changes.
- Deployment target and current state.

### Step 3: Identify the Cause

Separate:

- Confirmed root cause.
- Likely explanation.
- Unverified hypothesis.
- Unrelated pre-existing failure.

Do not repeatedly change pipeline configuration without understanding the failure.

### Step 4: Apply a Focused Fix

- Correct the smallest relevant issue.
- Avoid bypassing required checks to make a pipeline green.
- Preserve security controls.
- Verify the original failure condition.
- Check for regressions.

### Step 5: Report

Provide:

- Failure category.
- Evidence.
- Root cause or current hypothesis.
- Changes made.
- Commands executed.
- Verification results.
- Remaining uncertainty.

---

## 10. Security and Operational Safety

Before executing privileged operations:

- Verify the target environment.
- Verify the required permissions.
- Confirm the user authorized the operation.
- Review the impact.
- Prefer dry runs or previews.
- Protect credentials and sensitive data.
- Ensure required audit records exist.

Treat the following as high-risk:

- Production deployment.
- Destructive infrastructure changes.
- Database drops and destructive migrations.
- DNS and network access changes.
- Credential rotation or revocation.
- Backup deletion.
- Disabling monitoring or security controls.
- Changes to identity and permission policies.

Do not perform irreversible or high-impact actions without explicit authorization.

Never weaken security controls solely to bypass a pipeline or deployment failure.

---

## 11. Project-Stage Adaptation

### New Projects

Establish:

- Reproducible installation.
- Basic build pipeline.
- Relevant lint and test checks.
- Build artifact generation.
- Safe environment configuration.
- Secret handling.
- A documented deployment process.

### Growing Projects

Add:

- Environment promotion.
- Artifact retention.
- Integration and security checks.
- Automated deployment.
- Health and readiness checks.
- Centralized logs and metrics.
- Backup and recovery procedures.

### Mature Systems

Consider:

- Progressive deployments.
- Strong release approvals.
- Artifact provenance and signing.
- Infrastructure drift detection.
- SLO-based monitoring.
- Incident response automation.
- Tested disaster recovery.
- Policy-based deployment controls.
- Supply-chain security.
- Capacity and resilience testing.

Use controls appropriate to actual risk and operational maturity.

---

## 12. Final Verification and Reporting

### Required Verification

Before completing delivery work:

- Confirm the relevant pipeline or build was executed.
- Verify artifact identity and provenance where applicable.
- Verify target environment.
- Confirm configuration and secrets are handled safely.
- Verify deployment or configuration changes.
- Run post-change smoke checks.
- Review monitoring and operational health.
- Verify recovery procedures when required.

### Report Format

For delivery work, provide a concise report:

**Summary**

- What was prepared, implemented, or deployed.

**Changes**

- Relevant pipeline, configuration, infrastructure, or application changes.

**Artifact**

- Version and source revision, if available.

**Deployment**

- Environment, deployment method, and result, if performed.

**Verification**

- Exact commands and checks performed.
- Results and evidence.

**Recovery**

- Rollback or forward-recovery notes.

**Remaining risks**

- Unverified areas, blockers, or required approvals.

Never claim deployment, rollback, recovery, or verification succeeded without evidence.

---

## 13. Completion Checklist

### Before Implementation

- [ ] Delivery target and artifact type are identified.
- [ ] Existing pipeline and deployment configuration are inspected.
- [ ] Applicable rulebooks are loaded.
- [ ] Environments and permissions are understood.
- [ ] Required checks and approval gates are defined.
- [ ] Risks and recovery requirements are identified.

### During Implementation

- [ ] Changes follow existing project conventions.
- [ ] Builds and pipeline steps are reproducible.
- [ ] Secrets are protected.
- [ ] Artifacts are traceable.
- [ ] Infrastructure changes are reviewed.
- [ ] Deployment configuration is validated.
- [ ] Required security controls remain enabled.

### Before and After Release

- [ ] Required checks pass.
- [ ] Artifact and target environment are verified.
- [ ] Compatibility and migration concerns are addressed.
- [ ] Deployment strategy is appropriate.
- [ ] Health and readiness are verified.
- [ ] Smoke checks are performed.
- [ ] Monitoring is reviewed.
- [ ] Rollback or forward-recovery is documented.
- [ ] Release evidence is recorded.

---

## Expected Outcome

Delivery work should leave the project in a state where:

1. Software can be built and validated reproducibly.
2. Artifacts are identifiable and traceable.
3. Environments and credentials are managed safely.
4. Releases follow an explicit and appropriate process.
5. Deployment health can be observed.
6. Failures can be diagnosed and recovered from.
7. Operational procedures are documented and maintainable.

A successful delivery workflow is not merely an automated deployment script. It is a controlled path from source code to a verified and supportable running system.