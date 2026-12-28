# DEVOPS — Build, CI/CD, Infrastructure and Operations

## Adapt to the project stage

- For a new project, define the simplest reproducible install, build, and run workflow. Add delivery automation when the first runnable artifact exists.
- For an existing project, inspect current pipelines and deployment conventions. Make focused changes and verify the affected build or release steps.

## 1. Environment discipline

- Keep development, test, staging, and production environments clearly separated.
- Store configuration outside source code.
- Validate configuration and fail fast with safe, actionable messages.
- Do not copy production secrets into lower environments.
- Keep local setup reproducible and documented.

## 2. Build and dependencies

- Use the project's package manager and lockfile conventions.
- Make builds repeatable and avoid unnecessary global tooling.
- Pin versions where reproducibility and compatibility require it.
- Inspect scripts before running unfamiliar dependencies or build steps.
- Do not commit generated artifacts unless the project requires them.

## 3. CI/CD

- Run relevant formatting, linting, type checks, tests, security checks, and builds in CI.
- Keep pipeline stages understandable and fail clearly.
- Protect deployment credentials and use least privilege.
- Separate build artifacts from environment-specific configuration.
- Use approvals for production or high-risk deployments where required.
- Make releases traceable to source revisions and build artifacts.

## 4. Deployment safety

- Prefer gradual, reversible deployment strategies where supported.
- Plan database and API compatibility for rolling deployments.
- Use health checks and verify the deployed version.
- Define rollback or forward-fix procedures.
- Avoid destructive deployment steps without explicit approval and recovery plans.
- Do not claim a deployment succeeded unless the deployment system confirms it.

## 5. Containers and infrastructure

- Use minimal trusted base images and keep them patched.
- Run as a non-root user where practical.
- Avoid embedding secrets in images or build layers.
- Use multi-stage builds where they reduce final image size or attack surface.
- Set CPU, memory, filesystem, and network limits appropriate to workload.
- Define health checks and graceful shutdown behavior.
- Manage infrastructure declaratively and review plans before applying changes.
- Avoid broad permissions and public exposure by default.

## 6. Observability and incident readiness

- Provide structured logs, metrics, traces, dashboards, and useful alerts.
- Do not log secrets or unnecessary personal data.
- Define service ownership and runbooks for critical systems.
- Test backup restoration and disaster recovery, not just backup creation.
- Document operationally significant changes.
