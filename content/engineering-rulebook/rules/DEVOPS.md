# DEVOPS — Delivery and Operations Rules

**Scope:** Build systems, CI/CD pipelines, infrastructure provisioning, environment management, release engineering, deployment strategies, observability, incident response, rollback, disaster recovery, and operational readiness.

These rules define standards for building, delivering, deploying, and operating software safely and reliably across cloud, on-premises, hybrid, containerized, serverless, mobile, and edge environments.

The objective is to make software delivery reproducible, secure, observable, recoverable, and appropriately automated.

---

## 1. Core Delivery Principles

### 1.1 Reproducibility

- Builds and deployments must be reproducible using documented configuration and versioned inputs.
- Pin dependencies and tool versions where practical.
- Use lockfiles and deterministic installation procedures when supported.
- Avoid relying on undocumented machine state, local files, or manual environment changes.
- Keep build and deployment behavior consistent across contributors and automation environments.
- Record the source revision and build inputs associated with each release.

### 1.2 Automation

- Automate repeatable build, test, packaging, and deployment operations.
- Prefer version-controlled pipeline definitions over undocumented manual procedures.
- Keep manual approvals for meaningful safety, compliance, or business requirements.
- Avoid introducing automation that is more complex than the process it replaces.
- Ensure automated actions have explicit permissions and predictable outcomes.

### 1.3 Immutable and Traceable Artifacts

- Produce identifiable, versioned build artifacts.
- Prefer building once and promoting the same artifact across environments.
- Avoid rebuilding separately for staging and production when identical artifact promotion is possible.
- Associate artifacts with source revisions, build metadata, and relevant verification results.
- Verify artifact integrity and provenance before deployment.
- Retain previous known-good artifacts for an appropriate recovery period.

### 1.4 Operational Responsibility

- Treat deployment as the beginning of operational responsibility, not the end of development.
- Consider availability, observability, recovery, capacity, and maintenance.
- Define how a change will be monitored after release.
- Ensure critical systems have actionable operational documentation.
- Do not declare a release successful based solely on a deployment command returning successfully.

---

## 2. Build Systems and Continuous Integration

### 2.1 Build Configuration

- Keep build scripts and configuration version-controlled.
- Use supported and documented build tools.
- Pin runtime, compiler, package manager, and dependency versions where required for reproducibility.
- Use the repository's intended package manager and lockfile.
- Avoid unverified dependency resolution during release builds.
- Keep generated artifacts separate from source files unless the project explicitly requires committed generated output.
- Document required system dependencies and build prerequisites.

### 2.2 Required CI Checks

Run checks appropriate to the changed components.

Common checks include:

- Dependency installation and validation.
- Formatting and linting.
- Static analysis and type checking.
- Unit tests.
- Integration and contract tests.
- Security and dependency scanning.
- Build and packaging.
- Container image validation.
- Infrastructure configuration validation.
- Documentation or generated API checks.

Do not require irrelevant checks for every change. Define pipeline rules according to repository structure and risk.

### 2.3 Pipeline Reliability

- Fail required pipelines when mandatory checks fail.
- Do not silently ignore failures in required quality or security gates.
- Make pipeline failures actionable and easy to diagnose.
- Use explicit timeouts for long-running jobs.
- Avoid uncontrolled parallel execution that creates resource contention.
- Ensure cleanup of temporary resources and sensitive temporary files.
- Prevent duplicate or conflicting deployment workflows.
- Keep pipeline definitions understandable and maintainable.

### 2.4 Caching

- Cache dependencies and reusable build inputs when safe.
- Define cache keys using relevant inputs such as lockfiles, runtime versions, and build configuration.
- Do not treat caches as authoritative sources of correctness.
- Avoid reusing stale generated output or environment-specific data.
- Provide a safe way to rebuild without cache.
- Keep sensitive information out of shared caches.

### 2.5 Artifact Creation

- Build release artifacts from a known source revision.
- Record artifact version, source revision, and build metadata.
- Verify artifact completeness before publishing.
- Publish only from trusted and authorized workflows.
- Restrict artifact modification after publication.
- Sign artifacts or verify checksums where the security requirements justify it.
- Promote the verified artifact rather than rebuilding it for each environment.

### 2.6 Pull Request and Branch Controls

- Run relevant CI checks before merging.
- Require review for changes that affect critical systems or deployment configuration.
- Protect release branches and production deployment workflows.
- Prevent untrusted pull-request code from accessing privileged secrets.
- Use branch and tag policies that match the project's release process.
- Avoid exposing production credentials to untrusted build contexts.

---

## 3. Environment and Configuration Management

### 3.1 Environment Separation

Separate environments according to their purpose and risk.

Common environments include:

- Local development.
- Automated testing.
- Shared development.
- Integration.
- Staging or pre-production.
- Production.
- Disaster recovery.

Apply separate permissions, credentials, data access, and deployment controls where appropriate.

Do not assume that an environment is safe merely because it is named development, test, or staging.

### 3.2 Configuration Management

- Keep environment-specific configuration outside application source code.
- Use approved environment-variable, configuration-management, or secret-management systems.
- Validate required configuration at startup or deployment time.
- Fail clearly when mandatory configuration is missing or invalid.
- Define safe defaults only when they are genuinely appropriate.
- Document configuration names, purpose, type, and expected format.
- Avoid silently substituting production configuration into non-production environments.

### 3.3 Secret Management

- Never commit credentials, API keys, tokens, private keys, or certificates to source control.
- Use approved secret stores or protected CI/CD variables.
- Apply least-privilege access to secrets.
- Scope credentials to the environment and workload that needs them.
- Rotate credentials according to policy and after suspected exposure.
- Avoid printing secrets in pipeline output, error messages, build artifacts, or diagnostics.
- Do not expose secrets to untrusted pull-request workflows.
- Prefer short-lived workload identities over long-lived credentials when supported.

### 3.4 Environment Parity

- Keep environments sufficiently similar to identify release problems before production.
- Document intentional differences in capacity, integrations, data, network access, and configuration.
- Do not assume staging perfectly represents production.
- Test important environment-specific behavior.
- Use synthetic or appropriately anonymized data outside production.
- Avoid copying sensitive production data into lower environments without approved controls.

### 3.5 Infrastructure as Code

- Prefer version-controlled infrastructure definitions for repeatable provisioning.
- Review infrastructure changes before applying them.
- Separate planning and execution where supported.
- Protect infrastructure state and credentials.
- Detect and reconcile configuration drift.
- Keep resource ownership and dependencies explicit.
- Avoid manually changing managed infrastructure without recording and reconciling the change.
- Document unavoidable manual provisioning and recovery procedures.

### 3.6 Configuration and Infrastructure Changes

Treat changes to networking, access policies, storage, DNS, certificates, runtime configuration, and infrastructure state as operational changes.

Before applying them:

- Identify the target environment.
- Understand affected services and dependencies.
- Validate the configuration.
- Identify downtime and connectivity risks.
- Define recovery or rollback.
- Obtain required approvals.

---

## 4. Deployment and Release Engineering

### 4.1 Release Preparation

Before a release:

- Confirm the source revision and artifact version.
- Verify required CI checks.
- Confirm deployment configuration.
- Review database and infrastructure changes.
- Confirm required approvals.
- Identify the release owner.
- Prepare monitoring and verification.
- Define rollback or forward-recovery steps.

Do not deploy artifacts that have not passed the required release checks.

### 4.2 Deployment Strategy

Select a deployment strategy appropriate to system architecture, availability requirements, and risk.

Common strategies:

- **Rolling deployment:** gradually replace running instances.
- **Blue-green deployment:** switch traffic between separately maintained environments.
- **Canary deployment:** release to a limited portion of traffic before expanding.
- **Feature flags:** separate feature activation from deployment.
- **Recreate deployment:** replace the existing version, accepting planned downtime.
- **Immutable deployment:** replace instances with newly built versions rather than modifying them in place.

Do not select a strategy solely because it is popular. Consider resource requirements, state management, session behavior, traffic routing, and recovery complexity.

### 4.3 Health and Readiness

- Define meaningful health checks for critical services.
- Distinguish process health from application readiness.
- Ensure readiness checks reflect whether an instance can safely receive traffic.
- Avoid health checks that create excessive load or depend on unnecessary external services.
- Verify startup, shutdown, and graceful termination behavior.
- Allow adequate time for initialization and dependency recovery.

### 4.4 Backward Compatibility

During rolling or staged deployments:

- Ensure old and new application versions can coexist when required.
- Preserve compatibility across APIs, database schemas, messages, and shared contracts.
- Use expand-and-contract migrations for risky schema changes.
- Coordinate consumers and producers when changing event or message formats.
- Avoid removing old interfaces before all consumers have migrated.
- Consider mobile and desktop clients that may update independently of the backend.

### 4.5 Release Management

- Use a consistent versioning strategy.
- Keep release notes meaningful and accurate.
- Identify breaking changes.
- Communicate maintenance windows and expected impact.
- Record deployment time, environment, artifact, and responsible workflow.
- Keep release history and audit records.
- Avoid undocumented production changes.

### 4.6 Deployment Controls

- Restrict production deployment permissions.
- Require appropriate approvals for sensitive environments.
- Use environment-specific deployment policies.
- Prevent untrusted code from triggering privileged deployments.
- Ensure deployment operations are auditable.
- Avoid concurrent releases that conflict over shared resources.

---

## 5. Database and Data Delivery

Database and data changes require additional planning because code rollback does not necessarily restore previous data.

### 5.1 Migration Compatibility

- Review schema changes alongside application changes.
- Consider old and new application versions during rolling deployment.
- Prefer backward-compatible migrations where practical.
- Separate schema expansion from removal of legacy structures.
- Avoid destructive schema changes in the same release that introduces their replacement.

### 5.2 Expand-and-Contract Strategy

For risky schema changes:

1. Expand the schema with backward-compatible additions.
2. Deploy application code that supports old and new representations.
3. Backfill existing records safely.
4. Switch reads and writes to the new representation.
5. Verify all consumers have migrated.
6. Remove obsolete structures in a later approved release.

Adapt the sequence to the database and application architecture.

### 5.3 Backfills and Data Operations

- Use controlled batches for large data transformations.
- Make long-running operations observable.
- Define retry and idempotency behavior.
- Monitor database load and replication lag where applicable.
- Validate transformed data.
- Record progress and failures.
- Avoid unbounded operations during peak traffic.
- Define interruption and recovery procedures.

### 5.4 Backup and Restore

- Maintain backups according to data criticality and recovery objectives.
- Protect backup access and encryption keys.
- Verify backup integrity.
- Test restoration rather than assuming backups are usable.
- Define recovery point objective (RPO) and recovery time objective (RTO) where appropriate.
- Document restoration dependencies and procedures.

---

## 6. Infrastructure and Runtime Operations

### 6.1 Infrastructure Reliability

- Design infrastructure according to service availability and recovery requirements.
- Identify single points of failure.
- Define capacity and scaling expectations.
- Use supported runtime and platform versions.
- Keep infrastructure changes reviewable and reproducible.
- Document dependencies between infrastructure resources.

### 6.2 Container Operations

Where containers are used:

- Use trusted base images.
- Pin image versions or digests where reproducibility requires it.
- Minimize unnecessary packages and privileges.
- Run as a non-root user where feasible.
- Avoid embedding secrets in image layers.
- Scan images according to security policy.
- Define resource requests and limits where supported.
- Handle signals and graceful shutdown correctly.
- Use health checks that represent application readiness.

### 6.3 Serverless Operations

Where serverless platforms are used:

- Understand execution time, memory, concurrency, and payload limits.
- Keep initialization and deployment configuration explicit.
- Avoid relying on persistent local filesystem state.
- Handle retries and duplicate event delivery.
- Monitor cold starts, throttling, timeouts, and invocation failures.
- Protect event sources and execution permissions.
- Validate platform-specific deployment constraints.

### 6.4 Network and Storage Operations

- Restrict network access to required paths and services.
- Protect public and private endpoints appropriately.
- Manage certificates and DNS changes carefully.
- Define storage durability, retention, and access requirements.
- Avoid exposing internal infrastructure unintentionally.
- Monitor capacity, latency, and failure conditions.

### 6.5 Capacity and Scaling

- Monitor CPU, memory, storage, network, and relevant application-level saturation.
- Define scaling triggers based on actual workload characteristics.
- Consider connection pools, queue depth, concurrency, and downstream limits.
- Avoid scaling policies that amplify dependency failures.
- Load-test significant capacity changes where practical.

---

## 7. Observability and Operational Monitoring

### 7.1 Logs

- Prefer structured logs for application and infrastructure events.
- Include useful timestamps, severity, service identity, and correlation context.
- Avoid logging secrets, credentials, personal data, and sensitive payloads.
- Use consistent log levels.
- Avoid excessive or duplicated logging.
- Ensure important operational failures remain visible.
- Define retention and access controls for logs.

### 7.2 Metrics

Monitor meaningful service and infrastructure indicators.

Common examples:

- Request rate.
- Error rate.
- Request latency.
- CPU and memory utilization.
- Storage capacity.
- Queue depth and processing delay.
- Database connection utilization.
- Cache hit rate.
- Deployment failure rate.
- Resource saturation.

Choose metrics according to service behavior rather than collecting everything indiscriminately.

### 7.3 Distributed Tracing

For distributed systems:

- Propagate trace and correlation context across service boundaries.
- Preserve context through asynchronous operations when supported.
- Use consistent service naming and useful span attributes.
- Avoid sensitive information in trace metadata.
- Use sampling strategies appropriate to traffic and diagnostic needs.

### 7.4 Alerting

- Alert on symptoms that affect users or critical service objectives.
- Prefer actionable alerts over noisy threshold notifications.
- Define severity and escalation expectations.
- Include enough context to investigate the issue.
- Avoid alerting on conditions that have no actionable response.
- Test critical alert delivery paths.
- Review recurring alerts and remove obsolete rules.

### 7.5 Service Level Indicators and Objectives

For critical services, define suitable:

- **SLI:** a measurable indicator of service behavior.
- **SLO:** a target for that indicator.
- **Error budget:** the permitted unreliability over a defined period, when applicable.

Choose indicators that reflect actual user experience, such as availability, latency, correctness, or successful processing.

Do not define arbitrary SLOs without understanding business requirements and system capabilities.

### 7.6 Deployment Monitoring

After deployment, monitor:

- Application errors.
- Latency and throughput.
- Resource utilization.
- Dependency failures.
- Queue and background-job health.
- User-visible behavior.
- Relevant business metrics.

Define conditions that require pausing, rolling back, or investigating the rollout.

---

## 8. Security and Access Management

### 8.1 Identity and Permissions

- Apply least-privilege permissions to users, workloads, service accounts, and automation.
- Separate human access from machine identities.
- Use scoped and environment-specific credentials.
- Restrict production access.
- Review and revoke obsolete permissions.
- Audit sensitive operational actions.

### 8.2 CI/CD Security

- Protect pipeline definitions and release branches.
- Restrict secret access to trusted workflows.
- Prevent untrusted code from using deployment credentials.
- Protect signing and artifact publication processes.
- Validate third-party actions, plugins, and pipeline dependencies.
- Pin trusted actions or pipeline dependencies where appropriate.
- Avoid privileged execution unless required.
- Record release and deployment provenance.

### 8.3 Security Scanning

Apply relevant scanning based on the system:

- Dependency vulnerability scanning.
- Container image scanning.
- Secret detection.
- Static application security testing.
- Dynamic application security testing.
- Infrastructure-as-code scanning.
- License and software supply-chain checks.

Define severity thresholds and remediation expectations. Do not suppress findings without a documented reason and appropriate approval.

### 8.4 Platform Maintenance

- Keep operating systems, runtimes, images, agents, and infrastructure components supported.
- Apply security patches according to risk and maintenance policy.
- Remove unused services and exposed ports.
- Review certificate and credential expiration.
- Track end-of-life dependencies.
- Maintain a process for urgent security updates.

---

## 9. Rollback, Recovery, and Incident Response

### 9.1 Release Recovery

Before a risky release, identify:

- Previous known-good artifact.
- Rollback or forward-fix procedure.
- Required permissions.
- Database and infrastructure compatibility.
- Expected recovery time.
- Responsible operator or team.
- Validation steps after recovery.

### 9.2 Rollback Limitations

Distinguish between:

- Reverting application code.
- Reverting infrastructure configuration.
- Reverting a database schema.
- Restoring transformed or deleted data.
- Reversing external side effects.

Do not assume all changes are reversible.

For irreversible or partially reversible operations, define a forward-recovery or remediation strategy.

### 9.3 Disaster Recovery

For critical systems:

- Define RPO and RTO.
- Identify backup and replication dependencies.
- Document recovery priorities.
- Test restoration and failover procedures.
- Verify recovery credentials and access.
- Define communication and escalation procedures.
- Record recovery test results and unresolved gaps.

### 9.4 Incident Response

During operational incidents:

1. Assess impact and severity.
2. Protect users and critical data.
3. Stabilize the affected system.
4. Communicate through the established incident process.
5. Preserve relevant diagnostic evidence.
6. Restore normal operation.
7. Verify recovery.
8. Record findings and follow-up actions.

Avoid speculative root-cause claims during active incidents.

### 9.5 Runbooks

Maintain runbooks for critical operational procedures.

A useful runbook includes:

- Purpose and scope.
- Symptoms and detection.
- Impact and severity.
- Diagnostic steps.
- Safe mitigation steps.
- Recovery or rollback.
- Escalation contacts or ownership references.
- Verification after recovery.

Commands in runbooks must identify the intended environment and highlight destructive operations.

---

## 10. Release Verification

Before and after deployment, verify the actual release.

### 10.1 Pre-Deployment

- Confirm source revision and artifact identity.
- Confirm required checks passed.
- Verify target environment and configuration.
- Review infrastructure and data changes.
- Confirm deployment permissions and approvals.
- Verify backup or recovery readiness where needed.
- Confirm health checks and monitoring are available.

### 10.2 Post-Deployment

- Verify deployment status and running version.
- Run appropriate smoke tests.
- Check service readiness and critical endpoints.
- Validate key user workflows.
- Monitor errors, latency, saturation, and dependency health.
- Verify background jobs and asynchronous processing where relevant.
- Confirm no unintended configuration changes occurred.

### 10.3 Deployment Evidence

Record:

- Artifact or release version.
- Source revision.
- Target environment.
- Deployment time.
- Deployment workflow or responsible operator.
- Verification commands and results.
- Rollback or recovery actions, if any.
- Known issues and follow-up work.

Do not claim successful deployment without checking the deployed system or an authoritative deployment result.

---

## 11. Project-Stage Adaptation

### 11.1 New Projects

Start with the smallest reliable delivery foundation:

- Reproducible dependency installation.
- Build and basic validation.
- Linting and relevant tests.
- A simple CI pipeline.
- Environment configuration.
- Safe secret handling.
- A documented deployment process.

Do not introduce complex multi-region infrastructure, elaborate deployment orchestration, or extensive observability before the project needs them.

### 11.2 Growing Projects

As usage and operational needs increase:

- Add integration and security checks.
- Introduce environment promotion.
- Standardize artifact versioning.
- Add health and readiness checks.
- Improve deployment automation.
- Introduce centralized logs and useful metrics.
- Establish backup and recovery procedures.

### 11.3 Mature or Business-Critical Systems

For mature systems, consider:

- Staged or progressive deployment.
- Automated security and supply-chain checks.
- Stronger production access controls.
- Infrastructure drift detection.
- SLO-based monitoring.
- Incident response procedures.
- Tested disaster recovery.
- Deployment audit trails.
- Capacity planning and resilience testing.
- Release approval and change management controls.

### 11.4 Small or Personal Projects

Use proportional controls:

- Keep pipelines simple.
- Use managed platform capabilities when appropriate.
- Protect credentials.
- Maintain reproducible builds.
- Keep deployment instructions documented.
- Preserve a recoverable previous release.
- Add observability according to actual operational needs.

---

## 12. Final DevOps Checklist

### Build and CI

- [ ] Builds are reproducible.
- [ ] Dependencies and relevant tools are version-controlled or pinned.
- [ ] Required checks run in CI.
- [ ] Required pipeline failures block delivery.
- [ ] CI logs do not expose secrets.
- [ ] Artifacts are versioned and traceable.

### Environments and Infrastructure

- [ ] Environments have appropriate isolation.
- [ ] Configuration is externalized and validated.
- [ ] Secrets are protected.
- [ ] Infrastructure changes are reviewable.
- [ ] Intentional environment differences are documented.
- [ ] Access follows least privilege.

### Deployment and Release

- [ ] The artifact passed required verification.
- [ ] Target environment and version are confirmed.
- [ ] Deployment strategy is appropriate.
- [ ] Health and readiness checks are defined.
- [ ] Compatibility and migration concerns are addressed.
- [ ] Required approvals are obtained.

### Recovery and Operations

- [ ] Rollback or forward-recovery strategy is documented.
- [ ] Backups and restoration are addressed where relevant.
- [ ] Critical monitoring and alerts exist.
- [ ] Runbooks are available for important procedures.
- [ ] Post-deployment verification is performed.
- [ ] Release evidence and outcomes are recorded.

---

**Final Principle:** A release is not complete when software has merely been deployed. It is complete when the correct artifact has been delivered to the intended environment, its behavior has been verified, its operational health is understood, and a credible recovery path exists.