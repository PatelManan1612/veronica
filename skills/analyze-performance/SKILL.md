---
name: analyze-performance
description: "Investigates, measures, profiles, and improves application performance across frontend, backend, databases, mobile applications, infrastructure, and distributed systems. Use when addressing slow execution, latency, throughput, rendering problems, Core Web Vitals, memory growth, CPU usage, inefficient queries, scalability, resource consumption, or performance regressions in any programming language or technology stack."
---

# Analyze Performance

## Objective

Identify real performance bottlenecks through measurement and profiling, then improve them without sacrificing correctness, security, reliability, or maintainability.

This skill is language-independent. It applies to applications, services, databases, mobile software, and infrastructure regardless of the programming language, framework, runtime, or deployment platform.

The AI must identify the actual technology stack before selecting profiling tools or recommending language-specific optimizations.

## Workflow

### 1. Define the Performance Problem

- Identify the affected user journey, application component, API, database operation, or system process.
- Understand the reported symptoms.
- Determine whether the problem involves latency, throughput, CPU, memory, rendering, storage, networking, concurrency, or resource consumption.
- Identify the affected environments and workload conditions.
- Define measurable performance objectives and acceptable thresholds.
- Determine the scope: frontend, backend, database, mobile, network, infrastructure, or end-to-end.
- Identify whether the issue is new, intermittent, workload-dependent, or consistently reproducible.

### 2. Inspect the Technology Stack

Before selecting tools or proposing changes:

- Identify the programming language and version.
- Identify the runtime, compiler, framework, and relevant dependencies.
- Identify the database and storage systems.
- Identify the deployment environment and infrastructure constraints.
- Inspect existing monitoring, logging, profiling, and performance-testing tools.
- Understand existing architecture and established project conventions.
- Select profiling and diagnostic tools appropriate to the actual ecosystem.

Do not assume that the project uses JavaScript, Node.js, or any particular technology.

### 3. Establish a Baseline

- Reproduce the issue in a representative environment.
- Capture relevant baseline metrics.
- Measure p50, p95, and p99 latency where applicable.
- Measure throughput and error rates for request-processing systems.
- Capture CPU, memory, allocation, and resource usage where relevant.
- Measure Core Web Vitals for applicable web applications.
- Capture database query times and execution plans where relevant.
- Record workload, dataset size, device, network, environment, and measurement method.
- Distinguish synthetic benchmark results from production measurements.
- Avoid optimizing before the baseline is sufficiently understood.

### 4. Profile and Isolate the Bottleneck

- Select appropriate profilers, traces, logs, metrics, and diagnostic tools.
- Inspect CPU execution, memory allocations, garbage collection, database queries, network requests, and I/O where relevant.
- Identify the dominant contributor to the observed performance problem.
- Distinguish symptoms from root causes.
- Determine whether the issue is CPU-bound, memory-bound, I/O-bound, network-bound, or contention-bound.
- Investigate dependencies and bottlenecks across component boundaries.
- Confirm findings with measurable evidence rather than intuition.
- Avoid changing unrelated components without a clear performance justification.

### 5. Plan the Optimization

- Choose the smallest change that addresses the measured bottleneck.
- Evaluate the expected improvement and implementation cost.
- Consider tradeoffs involving complexity, memory, consistency, cache invalidation, infrastructure, and maintenance.
- Preserve existing business behavior and public contracts.
- Consider workload and environment differences.
- Identify possible regressions before implementation.
- Avoid premature micro-optimizations.
- Do not introduce additional infrastructure unless the measured problem justifies it.

### 6. Apply the Fix

- Follow the actual language, framework, and runtime conventions.
- Optimize the identified bottleneck rather than unrelated code.
- Keep the implementation focused.
- Preserve error handling, security, and data consistency.
- Avoid unbounded concurrency, caching, memory usage, and retries.
- Document non-obvious performance-related tradeoffs.
- Avoid unnecessary refactoring unrelated to the optimization.

### 7. Verify the Optimization

- Re-measure under the same or comparable conditions.
- Compare before-and-after results.
- Verify the optimization improves the intended metric.
- Test typical, boundary, and large workloads where relevant.
- Run load, stress, spike, or soak tests when the risk warrants them.
- Check for regressions in correctness and resource usage.
- Verify that the optimization does not introduce unacceptable complexity.
- Monitor after rollout when possible.
- Distinguish measured improvements from expected improvements.

### 8. Report the Results

Provide a concise but evidence-based report containing:

- Performance problem and affected component.
- Technology stack and environment.
- Baseline measurements.
- Profiling and investigation method.
- Identified root cause.
- Optimization implemented.
- Before-and-after measurements.
- Verification performed.
- Remaining bottlenecks, risks, and limitations.

Only report measurements, profiling, tests, and commands that were actually executed.

## Required Rules

Load these rulebook files before applying this workflow (`get_rule`, or `get_master_rules` for `MASTER.md`):

- `MASTER.md`
- `rules/PERFORMANCE.md`
- `rules/FRONTEND.md`

Load additional rulebooks when the task crosses into other engineering areas:

- `rules/BACKEND.md` for backend services and application execution.
- `rules/DATABASE.md` for database queries, indexing, and persistence optimization.
- `rules/API-DESIGN.md` for API contracts and request/response behavior.
- `rules/MOBILE.md` for mobile application performance, where available.
- `rules/INFRASTRUCTURE.md` for infrastructure and deployment performance, where available.
- `rules/TESTING.md` for benchmark and performance-test implementation, where available.

Only load rulebooks that exist in the project's rulebook collection.

## References

Read [references/example.md](references/example.md) when practical scenarios would help investigate or optimize a performance problem.

The examples provide implementation guidance, not mandatory templates. Adapt profiling tools, benchmarks, and optimization techniques to the actual programming language, runtime, architecture, workload, and deployment environment.

## Important Constraints

- Never assume a specific programming language or framework.
- Never optimize based only on intuition.
- Never invent benchmark results or performance improvements.
- Never claim that a bottleneck was fixed without appropriate verification.
- Never sacrifice correctness or security for speculative performance gains.
- Never introduce complex infrastructure for an unverified bottleneck.
- Prefer evidence-based, minimal, measurable improvements.