# SECURITY — Application and Platform Security Rules

**Scope:** Authentication, authorization, secrets, input handling, data protection, secure configuration, dependency and runtime security, and security verification.

These rules define baseline security standards for designing, implementing, reviewing, and operating software.

---

## 1. Security Principles

- Apply defense in depth; no single control is sufficient.
- Default to deny: require explicit grants for access, network egress, and privileged actions.
- Use least privilege for users, services, tokens, and infrastructure identities.
- Treat all external input and untrusted data as hostile until validated.
- Keep security controls on the server; never rely on client-side checks for enforcement.
- Prefer simple, auditable designs over clever ones.

**Project-stage adaptation:**

- For prototypes, keep secrets out of code, use vetted auth libraries, and avoid unsafe shortcuts that are hard to remove.
- For production, require threat-appropriate controls, logging, monitoring, patching, and incident readiness.
- For existing systems, preserve security invariants and assess blast radius before changes.

## 2. Authentication and Session Management

- Use established authentication frameworks; do not roll your own crypto or auth protocols.
- Store passwords only with strong adaptive hashing (Argon2id/bcrypt/scrypt per policy) and unique salts.
- Enforce MFA or stronger controls for privileged and sensitive operations where required.
- Issue tokens/sessions with minimal claims, expiration, rotation, and revocation strategy.
- Protect session cookies with Secure, HttpOnly, SameSite, and appropriate scope.
- Invalidate sessions/tokens on logout, credential change, and suspected compromise where feasible.
- Rate-limit and monitor authentication attempts; protect against credential stuffing and brute force.

## 3. Authorization

- Enforce authorization on every protected request and operation on the server.
- Check both function-level and object-level access (BOLA/IDOR prevention).
- Verify resource ownership and tenant boundaries using trusted server-side identity.
- Never trust client-supplied user IDs, roles, tenant IDs, or permissions.
- Centralize authorization rules where practical; avoid scattered ad-hoc checks.
- Log authorization failures with context but without sensitive data.

## 4. Input, Output, and Injection Defense

- Validate type, length, format, range, and allowed values at boundaries.
- Use parameterized queries/prepared statements for database access; never build SQL from untrusted input.
- Encode/escape output for the correct context (HTML, attribute, URL, JS, SQL, shell) using trusted libraries.
- Prevent command injection by avoiding shell execution; pass arguments as arrays and allowlist commands.
- Prevent path traversal by normalizing paths and enforcing allowed base directories.
- Protect against SSRF by validating/allowlisting destinations, blocking internal metadata networks as appropriate, and restricting redirects.
- Validate deserialization and file parsing; reject unexpected schemas and types.

## 5. Data Protection and Privacy

- Classify data by sensitivity and handle according to policy (PII, credentials, payment, health, secrets).
- Encrypt sensitive data in transit (TLS) and at rest where required.
- Do not log secrets, passwords, tokens, session IDs, full payment data, or unnecessary personal data.
- Minimize data collection and retention; define deletion/retention behavior.
- Use secure random generators for tokens, IDs, and secrets.
- Protect backups and exports with the same access controls as primary data.

## 6. Secrets and Configuration

- Keep secrets in environment variables or an approved secret manager; never commit them.
- Rotate credentials and keys; support revocation.
- Use separate credentials per environment and least-privilege scopes.
- Validate required security configuration at startup; fail safely when missing.
- Do not expose debug modes, stack traces, or internal config in production responses.
- Pin and review infrastructure/security-critical configuration changes.

## 7. Web and API Security Controls

- Use CSRF protection for cookie-authenticated state-changing requests where applicable.
- Set security headers appropriately (CSP, HSTS, X-Content-Type-Options, frame protections) per app needs.
- Configure CORS narrowly; never use wildcard origins with credentials.
- Apply rate limits, payload limits, and abuse protections on sensitive endpoints.
- Validate file uploads (size, type, content, storage path, antivirus/scanning as required).
- Protect against mass assignment by explicit allowlists for writable fields.

## 8. Dependencies, Supply Chain, and Runtime

- Use maintained dependencies and lockfiles; remove unused packages.
- Monitor vulnerabilities and update promptly based on severity and exposure.
- Verify integrity/signatures for critical artifacts where supported.
- Run services with minimal OS/container privileges; avoid root when possible.
- Isolate tenants/workloads and restrict network access to required services only.
- Keep audit trails for privileged and security-relevant actions.

## 9. Security Verification

- Include security cases in code review: auth, authz, input validation, secrets, logging, error handling.
- Test negative paths: missing/invalid auth, forbidden access, injection payloads, oversized input, SSRF/path traversal cases.
- Run relevant SAST/dependency/secret scans and address findings.
- Perform threat modeling for new sensitive features or trust-boundary changes.
- Do not claim a system is secure; report tested controls and remaining risks.

---

## Final Security Checklist

Before considering work complete, verify:

- [ ] Authentication and authorization are enforced server-side for all protected operations.
- [ ] Object-level/tenant access checks prevent IDOR.
- [ ] Inputs are validated; outputs/queries are safely encoded or parameterized.
- [ ] Secrets are not in code/logs; config is validated.
- [ ] Sensitive data is minimized, protected, and not overexposed.
- [ ] Rate limits, timeouts, and payload limits exist where needed.
- [ ] Dependencies/scans were reviewed for relevant risk.
- [ ] Security-relevant tests/checks were executed or gaps reported.
