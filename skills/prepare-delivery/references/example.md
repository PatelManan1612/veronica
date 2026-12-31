# Delivery and Release — Practical Examples and Reference Guide

This document demonstrates how to apply the `prepare-delivery` skill across different development environments, CI/CD systems, infrastructure platforms, and release strategies.

The examples are illustrative. Adapt commands, configuration, security controls, and deployment procedures to the actual repository and platform.

Do not copy pipeline configurations into a project without checking the relevant tool versions, existing scripts, permissions, and deployment architecture.

---

# Part 1: Practical Scenarios

## 1. Adding CI to a Node.js / TypeScript Service

### Scenario

A Node.js and TypeScript API has no automated CI pipeline.

The repository uses npm and contains scripts for linting, type checking, testing, and building.

### Step 1: Inspect the Repository

Inspect:

- `package.json`
- `package-lock.json`
- Node.js version requirements.
- Existing build configuration.
- Test configuration.
- Environment variables required for tests.
- Existing CI workflows.

Confirm the actual package scripts before writing pipeline commands.

For example, the project might define:

    {
      "scripts": {
        "lint": "eslint .",
        "typecheck": "tsc --noEmit",
        "test": "vitest run",
        "build": "tsc"
      }
    }

This is an illustrative configuration, not a requirement for every Node.js project.

### Step 2: Plan the Pipeline

1. Check out the repository.
2. Set up the supported Node.js version.
3. Install dependencies using the lockfile.
4. Run linting.
5. Run type checking.
6. Run tests.
7. Build the application.
8. Publish a build artifact when required.

### Step 3: Example GitHub Actions Workflow

Illustrative workflow for a project whose scripts match the configuration above:

    name: CI

    on:
      pull_request:
      push:
        branches:
          - main

    permissions:
      contents: read

    jobs:
      validate:
        runs-on: ubuntu-latest

        steps:
          - name: Checkout
            uses: actions/checkout@v4

          - name: Setup Node.js
            uses: actions/setup-node@v4
            with:
              node-version: "22"
              cache: npm

          - name: Install dependencies
            run: npm ci

          - name: Lint
            run: npm run lint

          - name: Type check
            run: npm run typecheck

          - name: Test
            run: npm run test

          - name: Build
            run: npm run build

Before using this example, verify the supported action versions, Node.js version, repository scripts, and organization security policy.

### Step 4: Verify

- A pull request triggers the pipeline.
- Dependency installation uses the lockfile.
- A failing test blocks the required CI job.
- Build failure prevents successful completion.
- Logs do not expose secrets.
- The pipeline runs successfully from a clean checkout.

### Additional Considerations

For mature applications, consider:

- Dependency vulnerability scanning.
- Secret scanning.
- Software bill of materials (SBOM).
- Container image scanning.
- Artifact signing.
- Build provenance.
- Integration and end-to-end testing.

---

## 2. Adding CI to a Python Application

### Scenario

A Python service needs automated validation and packaging.

### Step 1: Inspect the Project

Inspect:

- `pyproject.toml`
- `requirements.txt` or the project's dependency lockfile.
- Python version requirements.
- Test framework.
- Linter and formatter configuration.
- Packaging configuration.

Identify the actual dependency manager. Do not combine multiple dependency management approaches without a reason.

### Step 2: Define the Pipeline

1. Set up the required Python version.
2. Install pinned dependencies.
3. Run formatting and lint checks.
4. Run static type checking where configured.
5. Run tests.
6. Build the package.

### Step 3: Verification

- Clean dependency installation succeeds.
- Required checks execute.
- Tests pass.
- Package build succeeds.
- Generated artifacts can be inspected.

### Additional Considerations

For Python applications, also consider:

- Virtual environment isolation.
- Wheel and source distribution validation.
- Native extension compatibility.
- Supported Python versions.
- Dependency vulnerability scanning.
- Reproducibility across operating systems.

---

## 3. Adding CI to a Java Application

### Scenario

A Java backend uses Maven and needs a standard CI pipeline.

### Step 1: Inspect

Inspect:

- `pom.xml`
- Maven Wrapper files.
- JDK version.
- Maven configuration.
- Test configuration.
- Packaging type.
- Existing build profiles.

Prefer the Maven Wrapper when the project provides it.

### Step 2: Define the Pipeline

1. Check out source.
2. Set up the supported JDK.
3. Run the project's validation and test lifecycle.
4. Build the package.
5. Publish the artifact when appropriate.

An illustrative command:

    ./mvnw clean verify

The actual lifecycle and profiles depend on the project.

### Step 3: Verify

- The required JDK is used.
- Wrapper execution is reproducible.
- Tests run in CI.
- Packaging succeeds.
- The resulting artifact is identifiable.

### Additional Considerations

For Gradle projects, inspect the Gradle Wrapper and use the project's intended tasks rather than assuming Maven commands apply.

---

## 4. Containerizing an Application

### Scenario

An existing backend application needs a production container image.

### Step 1: Inspect

Determine:

- Runtime and framework.
- Build output.
- Required system packages.
- Application startup command.
- Runtime user requirements.
- Environment variables.
- Persistent storage requirements.
- Health check behavior.

### Step 2: Define the Container Strategy

Consider:

- Multi-stage builds.
- Trusted base images.
- Pinned image versions.
- Minimal runtime dependencies.
- Non-root execution.
- Image size.
- Signal handling.
- Health checks.
- Secret handling.

### Step 3: Illustrative Dockerfile

For a Node.js application that builds to a `dist` directory and runs through `node dist/server.js`:

    FROM node:22-alpine AS build

    WORKDIR /app

    COPY package*.json ./
    RUN npm ci

    COPY . .
    RUN npm run build

    FROM node:22-alpine AS runtime

    ENV NODE_ENV=production

    WORKDIR /app

    COPY package*.json ./
    RUN npm ci --omit=dev && npm cache clean --force

    COPY --from=build /app/dist ./dist

    USER node

    EXPOSE 3000

    CMD ["node", "dist/server.js"]

This example assumes the application uses npm, has the stated build output, and does not need additional runtime assets or native dependencies.

Production use should also consider:

- Image digest pinning.
- Security updates.
- Image scanning.
- `.dockerignore`.
- Runtime resource limits.
- Health checks.
- SBOM and provenance.
- Non-root compatibility.

### Step 4: Verify

- Image builds from a clean context.
- Container starts successfully.
- Application responds to the expected health check.
- No credentials are embedded in image layers.
- Container runs with intended permissions.
- Required runtime assets are present.

---

## 5. Deploying an API with a Database Migration

### Scenario

A production API requires a new database column and application logic that uses it.

### Step 1: Inspect

Identify:

- Current schema.
- Existing application versions.
- Database migration process.
- Deployment strategy.
- Read and write paths.
- Backup and recovery capabilities.

### Step 2: Plan a Safe Migration

**Release 1 — Expand**

- Add the new column in a backward-compatible way.
- Keep the old application functional.
- Deploy application code that supports both representations.

**Backfill**

- Populate the new field in controlled batches.
- Track progress and failures.
- Validate the transformed records.

**Release 2 — Transition**

- Switch reads and writes to the new representation.
- Verify all application instances and consumers use the new field.

**Release 3 — Contract**

- Remove old-field dependencies.
- Remove the old column only after approval and compatibility verification.

### Step 3: Deployment Strategy

Depending on the application:

- Use rolling deployment or canary release.
- Ensure old and new versions can coexist.
- Monitor migration load and database performance.
- Verify health after each rollout stage.

### Step 4: Rollback Strategy

If application behavior fails:

- Roll back application code only if the schema remains compatible.
- Do not automatically remove the newly added column.
- Preserve migrated data.
- Use forward recovery if reversing the migration is unsafe.

### Acceptance Criteria

- Existing application versions continue working during the transition.
- Migration succeeds.
- Backfill is validated.
- No unintended data loss occurs.
- The new application behavior is verified.

---

## 6. Deploying with Docker Compose

### Scenario

A small application consists of:

- Web application.
- API service.
- PostgreSQL database.
- Reverse proxy.

The application is deployed to a single managed server.

### Step 1: Inspect

Identify:

- Existing Dockerfiles.
- Service dependencies.
- Required networks.
- Persistent volumes.
- Environment configuration.
- TLS termination.
- Backup requirements.

### Step 2: Define the Deployment

Use separate configuration for deployment environments.

An illustrative Compose structure:

    services:
      api:
        image: example/api:1.0.0
        restart: unless-stopped
        env_file:
          - .env
        depends_on:
          db:
            condition: service_healthy

      db:
        image: postgres:17
        restart: unless-stopped
        environment:
          POSTGRES_DB: app
          POSTGRES_USER: app
          POSTGRES_PASSWORD: ${DB_PASSWORD}
        volumes:
          - postgres_data:/var/lib/postgresql/data
        healthcheck:
          test:
            - CMD-SHELL
            - pg_isready -U app -d app
          interval: 10s
          timeout: 5s
          retries: 5

    volumes:
      postgres_data:

This is a simplified example. Production deployments require secure credential management, version and image pinning, network restrictions, backup procedures, resource planning, and appropriate service health checks.

### Step 3: Verify

- Required environment variables are present.
- Services start in the correct order.
- Database persistence works.
- API connectivity is verified.
- Public exposure is limited to intended services.
- Backup and restore procedures are tested.

### Important Consideration

Container restart policies do not replace application monitoring, backup procedures, or incident recovery.

---

## 7. Deploying a Static Frontend

### Scenario

A frontend application is built and hosted on a static hosting platform.

### Step 1: Inspect

Determine:

- Build command.
- Output directory.
- Runtime and package manager.
- Environment variable handling.
- Routing requirements.
- API endpoint configuration.
- CDN and cache behavior.

### Step 2: Plan

1. Install dependencies deterministically.
2. Run linting and tests.
3. Build the frontend.
4. Verify output.
5. Publish the artifact.
6. Configure routing and caching.
7. Verify the deployed application.

### Step 3: Important Considerations

- Public frontend environment variables are not secret storage.
- API URLs and feature configuration must target the intended environment.
- SPA routing requires appropriate fallback configuration.
- Cache invalidation may be needed for updated assets.
- Source maps should follow the project's security and debugging policy.
- Rollback should restore the previous known-good deployment.

### Acceptance Criteria

- Production build succeeds.
- Static assets load correctly.
- Client-side routes work.
- API integration uses the correct environment.
- No secrets are embedded in public assets.

---

## 8. Deploying a Serverless Application

### Scenario

An API is deployed using a serverless platform.

### Step 1: Inspect

Identify:

- Supported runtime.
- Entry points and handler structure.
- Execution timeout.
- Memory limits.
- Concurrency limits.
- Environment configuration.
- Event sources.
- Storage and database dependencies.

### Step 2: Plan

1. Verify the application conforms to the platform runtime.
2. Configure required environment variables and secret references.
3. Package the application.
4. Validate deployment configuration.
5. Deploy to a non-production environment.
6. Verify invocation behavior.
7. Promote the release through the approved process.

### Step 3: Operational Verification

Monitor:

- Invocation failures.
- Timeouts.
- Cold-start behavior.
- Throttling.
- Concurrency.
- Memory consumption.
- External dependency failures.

### Additional Considerations

- Handle duplicate event delivery.
- Make event processing idempotent.
- Do not depend on persistent local filesystem state.
- Consider execution limits and payload restrictions.
- Restrict execution permissions.

---

## 9. Deploying to Kubernetes

### Scenario

An existing API must be deployed to a Kubernetes cluster.

### Step 1: Inspect

Inspect:

- Cluster version and access.
- Namespace and workload structure.
- Existing Deployment and Service definitions.
- Ingress or Gateway configuration.
- ConfigMaps and Secrets.
- Resource requests and limits.
- Health probes.
- Autoscaling policies.
- Network policies.
- Existing release tooling.

### Step 2: Plan

**Milestone 1 — Container readiness**

- Verify the container image.
- Confirm runtime user and permissions.
- Configure startup and shutdown behavior.
- Verify health checks.

**Milestone 2 — Workload configuration**

- Define Deployment.
- Define Service.
- Configure resource requests and limits.
- Configure readiness and liveness probes.
- Define rollout behavior.

**Milestone 3 — Configuration and security**

- Configure environment-specific settings.
- Reference approved secret management.
- Apply service account permissions.
- Restrict unnecessary network access.

**Milestone 4 — Release**

- Deploy to the intended namespace.
- Verify rollout.
- Check pod readiness.
- Test service connectivity.
- Monitor errors and resource usage.

### Step 3: Verification

Typical inspection commands, when authorized:

    kubectl get deployments -n <namespace>
    kubectl get pods -n <namespace>
    kubectl rollout status deployment/<deployment-name> -n <namespace>
    kubectl describe deployment <deployment-name> -n <namespace>

These commands are examples. Verify the cluster context and namespace before running commands that interact with a real environment.

### Additional Considerations

- Pod disruption budgets.
- Autoscaling.
- Persistent volumes.
- Network policies.
- Ingress security.
- Secrets encryption.
- Cluster upgrade compatibility.
- Rollback limitations for database changes.

---

## 10. Deploying Infrastructure with Terraform or OpenTofu

### Scenario

A service needs a managed database, application runtime, and network resources.

### Step 1: Inspect

Inspect:

- Existing infrastructure repository.
- Provider configuration.
- Module structure.
- State backend.
- Workspace or environment strategy.
- Existing resource ownership.
- Provider and tool versions.
- Secret references.

### Step 2: Plan

1. Identify resources to create or modify.
2. Review provider and module compatibility.
3. Validate configuration.
4. Generate a plan.
5. Review destructive and replacement actions.
6. Obtain required approval.
7. Apply through the approved process.
8. Verify the actual resources.

### Step 3: Illustrative Commands

    terraform fmt -check
    terraform init
    terraform validate
    terraform plan

Only apply after reviewing the plan and confirming authorization.

### Step 4: Verify

- No unexpected resource destruction.
- State is stored securely.
- Permissions are appropriate.
- Network exposure is restricted.
- Required resources exist.
- Configuration matches the intended environment.

### Important Consideration

Never delete or replace infrastructure state as a shortcut for resolving state or provisioning problems.

---

## 11. Mobile Application Release

### Scenario

A Flutter application must be prepared for Android and iOS distribution.

### Step 1: Inspect

Determine:

- Flutter and Dart versions.
- Android SDK and Gradle configuration.
- iOS deployment target and signing configuration.
- Build flavors or schemes.
- Environment-specific settings.
- Signing certificates and provisioning profiles.
- Versioning and build number conventions.
- Distribution channels.

### Step 2: Plan

**Android**

- Verify release configuration.
- Configure signing securely.
- Build the required release artifact.
- Validate package identity and version.
- Test the release build.
- Publish through the approved distribution process.

**iOS**

- Verify Xcode and deployment target.
- Configure signing and provisioning.
- Build the intended archive.
- Validate bundle identity and version.
- Test distribution readiness.
- Publish through the approved process.

### Step 3: Security

- Do not commit signing credentials.
- Use protected CI secrets or approved signing services.
- Restrict signing access.
- Keep release credentials separate from development credentials.

### Step 4: Verification

- Confirm the correct environment is included.
- Verify application version and build number.
- Test installation and startup.
- Verify critical device permissions.
- Test platform-specific functionality.
- Confirm release signing and distribution requirements.

### Important Consideration

A successful debug build does not establish that a release build is ready for distribution.

---

## 12. Planning a Canary Deployment

### Scenario

A high-traffic API must be updated without immediately replacing every running instance.

### Step 1: Establish Baseline

Identify:

- Current error rate.
- Request latency.
- Throughput.
- Resource utilization.
- Dependency health.
- Relevant user-facing service indicators.

### Step 2: Plan the Rollout

1. Deploy the new version to a limited portion of traffic.
2. Confirm readiness.
3. Observe the canary.
4. Compare health indicators with the baseline.
5. Expand traffic gradually if healthy.
6. Stop or roll back if failure thresholds are exceeded.

### Step 3: Define Stop Conditions

Examples:

- Significant increase in server errors.
- Sustained latency regression.
- Database connection saturation.
- Failed critical business transactions.
- Elevated crash or restart rates.

Set actual thresholds based on service objectives and baseline behavior.

### Step 4: Verify

- Canary receives intended traffic.
- Metrics distinguish versions.
- Rollout pauses on failure.
- Previous version remains available.
- Full deployment completes only after required evidence is available.

---

## 13. Setting Up Observability for a Critical Service

### Scenario

An application is deployed successfully but has no meaningful monitoring.

### Step 1: Identify Critical User Journeys

Examples:

- Authentication.
- Checkout.
- Data retrieval.
- Background job processing.
- External service integration.

### Step 2: Define Observability

**Logs**

- Application failures.
- Authentication failures.
- External dependency errors.
- Important state transitions.

**Metrics**

- Request volume.
- Error rate.
- Latency.
- Resource utilization.
- Queue depth.
- Database connection usage.

**Traces**

- Cross-service request flow.
- External API calls.
- Database operations.
- Background processing.

### Step 3: Define Alerts

Create actionable alerts for:

- Sustained high error rates.
- Critical service unavailability.
- Latency degradation.
- Resource saturation.
- Queue processing delays.
- Dependency failures.

### Step 4: Create Runbooks

For each critical alert, define:

- What the alert means.
- How to investigate.
- What safe mitigation is available.
- When to escalate.
- How to verify recovery.

### Acceptance Criteria

- Critical user journeys can be monitored.
- Alerts reach the appropriate operators.
- Sensitive data is not exposed.
- Operators can follow documented recovery procedures.

---

## 14. Handling a Failed Production Deployment

### Scenario

A new application release is deployed, but error rates increase significantly.

### Step 1: Assess

Determine:

- Which services are affected.
- Which users are impacted.
- Whether the problem is limited to the new release.
- Whether data integrity is at risk.
- Whether the previous version is still available.

### Step 2: Stabilize

Depending on evidence and authorization:

- Pause the rollout.
- Stop traffic expansion.
- Disable the affected feature using an approved feature flag.
- Roll back application code if compatibility permits.
- Apply a forward fix if rollback is unsafe.

### Step 3: Verify Recovery

Check:

- Service availability.
- Error rate.
- Latency.
- Database health.
- Background job processing.
- User-visible workflows.

### Step 4: Investigate

Preserve:

- Deployment version.
- Relevant logs and traces.
- Timeline.
- Configuration changes.
- Database and infrastructure changes.

Identify the root cause only after sufficient evidence is available.

### Step 5: Follow Up

- Add regression coverage.
- Improve deployment checks.
- Update the runbook.
- Record incident findings.
- Track corrective actions.

Do not delete logs or evidence while troubleshooting.

---

# Part 2: Delivery Templates

## 15. CI Pipeline Design Template

    # CI Pipeline: [Project Name]

    ## Project
    - Language:
    - Framework:
    - Runtime:
    - Package manager:
    - Build system:

    ## Triggers
    - Pull requests:
    - Main branch:
    - Release tags:

    ## Pipeline Stages
    1. Checkout
    2. Environment setup
    3. Dependency installation
    4. Formatting and linting
    5. Static analysis and type checks
    6. Tests
    7. Security checks
    8. Build
    9. Artifact publication

    ## Required Checks
    - [Check]

    ## Artifact
    - Type:
    - Version:
    - Storage:
    - Provenance:

    ## Security
    - Permissions:
    - Secret handling:
    - Trusted workflow conditions:

    ## Verification
    - [Expected result]

---

## 16. Release Plan Template

    # Release Plan: [Release Name]

    ## Release Information
    - Version:
    - Source revision:
    - Artifact:
    - Target environment:
    - Release owner:

    ## Changes
    - [Change]

    ## Dependencies
    - [Dependency]

    ## Pre-Release Checks
    - [ ] Required CI checks passed
    - [ ] Artifact verified
    - [ ] Configuration validated
    - [ ] Database migration reviewed
    - [ ] Required approval received
    - [ ] Monitoring available
    - [ ] Recovery procedure prepared

    ## Deployment Strategy
    [Rolling / Canary / Blue-Green / Other]

    ## Deployment Steps
    1. [Step]
    2. [Step]
    3. [Step]

    ## Stop Conditions
    - [Condition]

    ## Rollback or Recovery
    - Previous artifact:
    - Procedure:
    - Limitations:
    - Responsible owner:

    ## Post-Deployment Verification
    - [ ] Health checks pass
    - [ ] Smoke tests pass
    - [ ] Critical workflows verified
    - [ ] Metrics reviewed
    - [ ] Logs reviewed

    ## Final Status
    [Complete / Partial / Failed / Rolled Back]

---

## 17. Deployment Verification Template

    # Deployment Verification

    ## Deployment
    - Application:
    - Version:
    - Source revision:
    - Environment:
    - Deployment time:

    ## Artifact
    - Artifact identifier:
    - Registry or storage:
    - Integrity verification:

    ## Health
    - Service readiness:
    - API or UI smoke test:
    - Database connectivity:
    - External dependencies:
    - Background workers:

    ## Observability
    - Error rate:
    - Latency:
    - Resource utilization:
    - Relevant alerts:

    ## Issues
    - [Issue]

    ## Result
    [Verified / Partially Verified / Failed]

    ## Remaining Risks
    - [Risk]

---

## 18. Rollback and Recovery Plan Template

    # Recovery Plan: [Service or Release]

    ## Trigger
    [What condition requires recovery?]

    ## Impact
    [Affected users and systems.]

    ## Current Version
    [Current artifact and source revision.]

    ## Previous Known-Good Version
    [Artifact and source revision.]

    ## Recovery Procedure
    1. [Step]
    2. [Step]
    3. [Step]

    ## Data and Migration Considerations
    - Schema compatibility:
    - Data changes:
    - External side effects:
    - Forward recovery:

    ## Permissions and Approval
    [Required authorization.]

    ## Verification
    - [ ] Service health restored
    - [ ] Critical workflows verified
    - [ ] Data integrity checked
    - [ ] Monitoring stable

    ## Recovery Outcome
    [Result]

---

## 19. Infrastructure Change Plan Template

    # Infrastructure Change: [Change Name]

    ## Target
    - Provider:
    - Account or project:
    - Environment:
    - Region:
    - Resources:

    ## Current State
    [Verified existing configuration.]

    ## Intended Change
    [Expected infrastructure changes.]

    ## Dependencies
    - [Dependency]

    ## Risk Assessment
    - Availability:
    - Security:
    - Data:
    - Networking:
    - Cost:

    ## Validation
    - [ ] Configuration validated
    - [ ] Plan reviewed
    - [ ] Destructive actions identified
    - [ ] Approval received

    ## Execution
    [Approved procedure.]

    ## Recovery
    [Rollback or forward-recovery.]

    ## Verification
    [Expected resulting state.]

---

## 20. Operational Runbook Template

    # Runbook: [Incident or Operational Procedure]

    ## Purpose
    [What this procedure addresses.]

    ## Symptoms
    [How the issue is detected.]

    ## Impact
    [Affected users and systems.]

    ## Prerequisites
    - Required permissions:
    - Required tools:
    - Target environment:

    ## Investigation
    1. [Diagnostic step]
    2. [Diagnostic step]

    ## Mitigation
    1. [Safe mitigation]

    ## Recovery
    1. [Recovery step]

    ## Verification
    - [ ] Service health restored
    - [ ] Critical workflows verified
    - [ ] Monitoring stable

    ## Escalation
    [Responsible team or process.]

    ## Follow-up
    [Required documentation or corrective action.]

---

# Part 3: Common Delivery Mistakes

## 21. Rebuilding Different Artifacts for Different Environments

**Weak approach:** Build separately for development, staging, and production, potentially producing different binaries from the same source revision.

**Better approach:** Build a versioned artifact once, verify it, and promote the same artifact through the environment pipeline. Keep environment configuration external.

## 22. Storing Secrets in Pipeline Files

**Weak approach:** Hardcode API keys, database passwords, or deployment tokens in workflow YAML.

**Better approach:** Use approved secret stores, protected CI variables, or workload identity. Restrict access to trusted workflows.

## 23. Treating a Successful Build as a Successful Release

**Weak approach:** Mark deployment complete because the pipeline reports success.

**Better approach:** Verify the running version, readiness, critical workflows, and operational indicators after deployment.

## 24. Using Mutable Production Image Tags Without Verification

**Weak approach:** Deploy an image using a tag such as `latest` without confirming which image it resolves to.

**Better approach:** Use identifiable release versions and immutable digests where appropriate. Verify the deployed image identity.

## 25. Using Health Checks That Only Test Process Existence

**Weak approach:** Treat an application process being alive as proof that it can safely receive traffic.

**Better approach:** Define readiness based on the application's ability to serve requests. Keep liveness checks focused on whether the process can continue operating.

## 26. Treating Container Restart Policies as Recovery

**Weak approach:** Assume `restart: always` solves application failures.

**Better approach:** Monitor the application, diagnose failure causes, protect data, and maintain recovery procedures.

## 27. Performing Destructive Database Changes During the Initial Release

**Weak approach:** Add a new schema structure and remove the old one in the same deployment.

**Better approach:** Use a staged expand-and-contract migration and remove legacy structures only after compatibility is established.

## 28. Caching Build Output Without Correct Cache Keys

**Weak approach:** Reuse compiled output even when source files, dependencies, or toolchain versions have changed.

**Better approach:** Cache reusable dependencies and generated inputs using keys that reflect relevant build inputs. Keep cache-independent builds possible.

## 29. Ignoring Infrastructure Drift

**Weak approach:** Assume the infrastructure definition always matches the actual environment.

**Better approach:** Review infrastructure state, detect drift, and reconcile manual changes through the approved infrastructure workflow.

## 30. Having No Recovery Owner

**Weak approach:** Document rollback steps without identifying who can authorize and execute them.

**Better approach:** Define operational responsibility, required permissions, escalation, and recovery verification.

---

# Part 4: Further Reading

Use the following resources according to the project's actual platform and technology stack. Official documentation should be preferred for version-specific configuration and supported behavior.

## A. CI/CD and Release Engineering

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [GitLab CI/CD Documentation](https://docs.gitlab.com/ci/)
- [Jenkins Documentation](https://www.jenkins.io/doc/)
- [Azure Pipelines Documentation](https://learn.microsoft.com/en-us/azure/devops/pipelines/)
- [CircleCI Documentation](https://circleci.com/docs/)
- [Buildkite Documentation](https://buildkite.com/docs)
- [Google SRE — Release Engineering](https://sre.google/sre-book/release-engineering/)
- [GitLab — CI/CD and Release Best Practices](https://about.gitlab.com/resources/well-architected/best-practices/assessments/ci-cd-and-release/)

## B. Build Systems and Package Management

### JavaScript and TypeScript

- [npm Documentation](https://docs.npmjs.com/)
- [pnpm Documentation](https://pnpm.io/)
- [Yarn Documentation](https://yarnpkg.com/getting-started)
- [Node.js Documentation](https://nodejs.org/docs/latest/api/)

### Python

- [Python Packaging User Guide](https://packaging.python.org/)
- [uv Documentation](https://docs.astral.sh/uv/)
- [Poetry Documentation](https://python-poetry.org/docs/)
- [pip Documentation](https://pip.pypa.io/en/stable/)

### Java and JVM

- [Maven Documentation](https://maven.apache.org/guides/)
- [Gradle Documentation](https://docs.gradle.org/current/userguide/userguide.html)
- [Gradle Wrapper](https://docs.gradle.org/current/userguide/gradle_wrapper.html)

### .NET

- [.NET Documentation](https://learn.microsoft.com/en-us/dotnet/)
- [MSBuild Documentation](https://learn.microsoft.com/en-us/visualstudio/msbuild/msbuild)
- [NuGet Documentation](https://learn.microsoft.com/en-us/nuget/)

### PHP

- [Composer Documentation](https://getcomposer.org/doc/)

### Ruby

- [Bundler Documentation](https://bundler.io/docs.html)
- [RubyGems Documentation](https://guides.rubygems.org/)

### Go

- [Go Modules Reference](https://go.dev/ref/mod)
- [Go Documentation](https://go.dev/doc/)

### Rust

- [Cargo Documentation](https://doc.rust-lang.org/cargo/)

## C. Containers and Orchestration

- [Docker Documentation](https://docs.docker.com/)
- [Docker Build Documentation](https://docs.docker.com/build/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Kubernetes Documentation](https://kubernetes.io/docs/home/)
- [Helm Documentation](https://helm.sh/docs/)
- [Podman Documentation](https://docs.podman.io/)
- [OCI Specifications](https://opencontainers.org/)

## D. Cloud Platforms

### AWS

- [AWS Documentation](https://docs.aws.amazon.com/)
- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)
- [AWS CodePipeline](https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html)
- [AWS CodeBuild](https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html)
- [AWS CodeDeploy](https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html)

### Microsoft Azure

- [Microsoft Azure Documentation](https://learn.microsoft.com/en-us/azure/)
- [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)
- [Azure Container Apps](https://learn.microsoft.com/en-us/azure/container-apps/)
- [Azure Kubernetes Service](https://learn.microsoft.com/en-us/azure/aks/)

### Google Cloud

- [Google Cloud Documentation](https://cloud.google.com/docs)
- [Google Cloud Architecture Framework](https://cloud.google.com/architecture/framework)
- [Google Cloud Build](https://cloud.google.com/build/docs)
- [Google Kubernetes Engine](https://cloud.google.com/kubernetes-engine/docs)

## E. Infrastructure as Code and Configuration Management

- [Terraform Documentation](https://developer.hashicorp.com/terraform/docs)
- [OpenTofu Documentation](https://opentofu.org/docs/)
- [Pulumi Documentation](https://www.pulumi.com/docs/)
- [Ansible Documentation](https://docs.ansible.com/)
- [Chef Documentation](https://docs.chef.io/)
- [Puppet Documentation](https://help.puppet.com/)

## F. Serverless and Application Hosting

- [AWS Lambda Documentation](https://docs.aws.amazon.com/lambda/)
- [Azure Functions Documentation](https://learn.microsoft.com/en-us/azure/azure-functions/)
- [Google Cloud Run Documentation](https://cloud.google.com/run/docs)
- [Google Cloud Functions Documentation](https://cloud.google.com/functions/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com/)
- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)

## G. Observability and Monitoring

- [OpenTelemetry Documentation](https://opentelemetry.io/docs/)
- [Prometheus Documentation](https://prometheus.io/docs/)
- [Grafana Documentation](https://grafana.com/docs/)
- [Elastic Observability](https://www.elastic.co/guide/en/observability/current/index.html)
- [Datadog Documentation](https://docs.datadoghq.com/)
- [New Relic Documentation](https://docs.newrelic.com/)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)
- [Google SRE Workbook](https://sre.google/workbook/table-of-contents/)

## H. Security and Software Supply Chain

- [OWASP DevSecOps Guideline](https://owasp.org/www-project-devsecops-guideline/)
- [OWASP Software Component Verification Standard](https://owasp.org/www-project-software-component-verification-standard/)
- [SLSA Framework](https://slsa.dev/)
- [Sigstore Documentation](https://docs.sigstore.dev/)
- [CycloneDX](https://cyclonedx.org/)
- [SPDX](https://spdx.dev/)
- [NIST Secure Software Development Framework](https://csrc.nist.gov/projects/ssdf)

## I. Mobile Delivery

- [Flutter Deployment Documentation](https://docs.flutter.dev/deployment)
- [Android Developers — Build and Release](https://developer.android.com/studio/publish)
- [Android Gradle Plugin Documentation](https://developer.android.com/build)
- [Apple Developer — App Distribution](https://developer.apple.com/distribute/)
- [Fastlane Documentation](https://docs.fastlane.tools/)

## J. Release Strategy and Reliability

- [Google SRE — Service Level Objectives](https://sre.google/sre-book/service-level-objectives/)
- [Google SRE — Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/)
- [AWS Well-Architected — Reliability Pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html)
- [AWS Well-Architected — Operational Excellence](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/welcome.html)
- [Martin Fowler — Continuous Delivery](https://martinfowler.com/bliki/ContinuousDelivery.html)
- [Martin Fowler — Feature Toggles](https://martinfowler.com/articles/feature-toggles.html)

---

# Part 5: Reference Selection Guidelines

Do not load every resource for every delivery task.

Select documentation based on the actual environment:

| Delivery task               | Relevant documentation                                     |
| --------------------------- | ---------------------------------------------------------- |
| Node.js CI                  | Node.js, npm/pnpm/yarn, selected CI provider               |
| Python CI                   | Python packaging, dependency manager, selected CI provider |
| Java CI                     | JDK, Maven or Gradle, selected CI provider                 |
| .NET CI                     | .NET SDK, MSBuild, NuGet, selected CI provider             |
| Containerization            | Docker or Podman, OCI, image security                      |
| Kubernetes deployment       | Kubernetes, Helm, cloud provider                           |
| Infrastructure provisioning | Terraform/OpenTofu/Pulumi, cloud provider                  |
| Serverless deployment       | Actual serverless platform documentation                   |
| Mobile release              | Flutter or native platform release documentation           |
| Production monitoring       | OpenTelemetry, monitoring provider, SRE                    |
| Release security            | OWASP, SLSA, Sigstore, SBOM standards                      |
| Recovery planning           | Cloud provider recovery guidance, SRE                      |

**Reference selection rule:** Use official documentation for the exact tool and version in the repository. Use general engineering references for architecture, reliability, and operational decisions.

---

## Final Principle

A reliable delivery process must make it possible to answer:

1. What source revision produced this artifact?
2. Which checks were completed before release?
3. Where was the artifact deployed?
4. How do we know the deployment is healthy?
5. What happens if the release fails?
6. Can the system be restored without unacceptable data loss?

If these questions cannot be answered, delivery is not yet fully operationally ready.