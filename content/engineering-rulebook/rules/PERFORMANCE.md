# PERFORMANCE — Efficiency and Measurement Rules

**Scope:** Performance measurement, profiling, optimization, latency, throughput, rendering, memory, CPU, concurrency, database efficiency, networking, mobile performance, infrastructure, and scalability.

These rules define standards for identifying, investigating, improving, and monitoring application performance across programming languages, frameworks, runtimes, databases, and deployment environments.

Performance optimization must be evidence-driven. The objective is not simply to make code execute faster, but to improve meaningful system outcomes while preserving correctness, security, reliability, and maintainability.

---

## 1. Core Performance Principles

- Measure before optimizing. Never assume the bottleneck without evidence.
- Optimize based on actual user impact, business requirements, and system behavior.
- Identify the dominant bottleneck before changing implementation.
- Prefer the simplest solution that produces a measurable improvement.
- Preserve functional correctness, security, and data consistency.
- Avoid premature optimization and speculative micro-optimizations.
- Consider the complete execution path rather than optimizing isolated components without understanding their dependencies.
- Distinguish between CPU-bound, memory-bound, I/O-bound, network-bound, and contention-bound workloads.
- Consider the cost of an optimization, including implementation complexity, infrastructure, maintenance, and operational overhead.
- Avoid introducing caching, concurrency, queues, sharding, or additional infrastructure without evidence that they address the actual problem.
- Treat performance as an ongoing engineering concern rather than a one-time activity.

**Project-stage adaptation:**

- For prototypes, avoid obvious inefficiencies without introducing unnecessary optimization infrastructure.
- For new production systems, establish reasonable performance budgets and baseline measurements.
- For existing systems, reproduce and profile real bottlenecks before changing implementation.
- For high-traffic systems, consider capacity, concurrency, tail latency, failure behavior, and resource saturation.
- For legacy systems, prioritize high-impact bottlenecks and avoid broad refactoring unless justified.

## 2. Define Performance Requirements and Budgets

- Identify the operation, user journey, or system component being evaluated.
- Define measurable performance objectives before optimization.
- Select metrics appropriate to the workload.
- Consider latency, throughput, CPU, memory, network, storage, database performance, and infrastructure cost where relevant.
- Define acceptable thresholds based on actual product and operational requirements.
- Distinguish average performance from tail latency.
- Use p50, p95, and p99 latency where applicable.
- Define resource limits and concurrency expectations for important workloads.
- Consider different workload patterns, including normal, peak, burst, and sustained traffic.
- Record the environment, configuration, workload, dataset size, and measurement methodology.
- Do not compare results from materially different environments without accounting for the differences.
- Distinguish synthetic benchmark results from real user and production measurements.

## 3. Measurement and Profiling

- Establish a reproducible baseline before making changes.
- Use profiling, tracing, metrics, query plans, and diagnostic tools appropriate to the language and runtime.
- Identify expensive functions, operations, queries, allocations, and network requests.
- Use sampling and instrumentation carefully to avoid excessive measurement overhead.
- Profile representative workloads rather than relying exclusively on artificial microbenchmarks.
- Distinguish startup performance from steady-state performance.
- Investigate both typical and worst-case execution paths.
- Use flame graphs, CPU profiles, heap profiles, allocation profiles, and execution traces where supported.
- Inspect system-level metrics when application-level profiling is insufficient.
- Verify that the identified bottleneck materially contributes to the observed problem.
- Preserve profiling evidence when it helps explain the result.
- Record limitations and uncertainties in performance measurements.

## 4. Frontend and Browser Performance

- Optimize user-perceived loading and responsiveness.
- Monitor Core Web Vitals where applicable: LCP, INP, and CLS.
- Minimize unnecessary JavaScript execution and main-thread work.
- Reduce long-running tasks that block user interactions.
- Avoid unnecessary component rendering and expensive computations during rendering.
- Use code splitting and lazy loading for non-critical resources.
- Optimize images, fonts, videos, and other static assets.
- Use appropriate image formats, dimensions, compression, and responsive delivery.
- Reserve layout space for asynchronously loaded content to prevent layout shifts.
- Avoid unnecessary network requests and request waterfalls.
- Reduce critical-path dependencies.
- Use browser caching and asset caching appropriately.
- Avoid excessive DOM complexity.
- Optimize client-side state updates and rendering frequency.
- Consider performance on low-powered devices and constrained networks.
- Verify improvements using browser performance tools and representative devices.

## 5. Backend and Application Performance

- Profile application execution before changing business logic.
- Identify expensive functions, algorithms, serialization, validation, and data transformations.
- Avoid unnecessary computation and repeated processing.
- Choose appropriate algorithms and data structures for workload size.
- Prevent unbounded loops and uncontrolled processing of large datasets.
- Apply pagination, filtering, and bounded payload sizes.
- Use asynchronous I/O appropriately for I/O-bound workloads.
- Avoid blocking event loops, worker threads, or request-processing threads unnecessarily.
- Configure reasonable request and dependency timeouts.
- Bound concurrency and resource consumption.
- Avoid excessive object creation and unnecessary copying.
- Use streaming or chunked processing for large inputs and outputs where appropriate.
- Optimize serialization and deserialization when profiling shows they are significant.
- Avoid unnecessary middleware and repeated processing in critical paths.
- Keep performance improvements compatible with existing business behavior and API contracts.

## 6. Database and Query Performance

- Investigate actual query patterns before adding indexes.
- Use query execution plans and database profiling tools.
- Identify full table scans, inefficient joins, excessive sorting, and unnecessary aggregation.
- Prevent N+1 query problems.
- Retrieve only the required columns and records.
- Apply pagination to large result sets.
- Consider keyset pagination for large or frequently changing datasets.
- Use appropriate indexes based on real access patterns.
- Evaluate index write overhead and storage costs.
- Avoid unnecessary database round trips.
- Use batching where it reduces overhead without compromising correctness.
- Keep transactions short.
- Investigate lock contention and deadlocks.
- Monitor connection pool saturation.
- Consider replication lag and read/write distribution where relevant.
- Avoid caching database results without defined expiration and invalidation behavior.
- Validate query improvements using representative data volumes.

## 7. Memory and Resource Management

- Monitor memory usage, allocation rate, and garbage collection where applicable.
- Investigate memory growth under sustained workloads.
- Identify memory leaks and unexpectedly retained objects.
- Avoid unbounded caches, collections, queues, and buffers.
- Release resources when they are no longer needed.
- Close files, streams, connections, handles, and other managed resources appropriately.
- Avoid loading entire large files or datasets into memory unnecessarily.
- Prefer streaming, chunking, or incremental processing when appropriate.
- Consider memory allocation and copying costs in performance-sensitive paths.
- Use object pooling only when profiling demonstrates a benefit and the complexity is justified.
- Monitor garbage collection pauses and allocation pressure where supported.
- Consider memory constraints of containers, mobile devices, and serverless environments.
- Verify that memory usage remains stable during sustained load tests.

## 8. Concurrency and Parallel Processing

- Determine whether the workload benefits from concurrency or parallel execution.
- Distinguish I/O concurrency from CPU parallelism.
- Avoid uncontrolled thread creation and task spawning.
- Bound worker pools, queues, and concurrent requests.
- Consider synchronization overhead, lock contention, and shared-state access.
- Avoid introducing data races and inconsistent state.
- Use appropriate concurrency primitives for the language and runtime.
- Consider backpressure when producers can outpace consumers.
- Avoid unbounded retries and queue accumulation.
- Measure actual throughput improvements rather than assuming parallelism is beneficial.
- Consider CPU core availability and runtime scheduling behavior.
- Verify correctness under concurrent execution.

## 9. Caching and Data Reuse

- Introduce caching only when repeated computation or data retrieval is a measured bottleneck.
- Define cache keys, expiration, ownership, and invalidation behavior.
- Consider consistency requirements and acceptable staleness.
- Avoid unbounded cache growth.
- Use appropriate eviction strategies.
- Prevent cache stampedes where relevant.
- Consider cold-cache and warm-cache performance separately.
- Avoid caching sensitive information without appropriate isolation and security controls.
- Measure cache hit rates and actual performance improvements.
- Account for cache infrastructure costs and operational complexity.
- Ensure cache failures do not create unacceptable application failures.

## 10. Network and I/O Performance

- Measure network latency, payload size, request frequency, and transfer time.
- Avoid unnecessary requests and excessive round trips.
- Reuse connections where supported and appropriate.
- Use compression when its CPU cost is justified by transfer savings.
- Set reasonable timeouts and connection limits.
- Avoid downloading or transmitting unnecessary data.
- Consider streaming for large transfers.
- Use batching where it reduces network overhead.
- Consider geographic distance and dependency latency.
- Monitor external service response times.
- Avoid unbounded concurrent network operations.
- Evaluate retry behavior and its impact on network load.

## 11. Scalability and Infrastructure Performance

- Identify resource saturation before increasing infrastructure capacity.
- Measure CPU, memory, disk, network, and connection utilization.
- Understand application capacity under representative workloads.
- Distinguish vertical scaling from horizontal scaling requirements.
- Consider load balancing and uneven traffic distribution.
- Monitor queue depth and processing rates.
- Apply backpressure and load shedding where appropriate.
- Avoid adding distributed infrastructure to solve a local implementation problem.
- Consider cold starts, autoscaling delays, and serverless execution limits.
- Evaluate infrastructure cost alongside performance improvements.
- Test behavior during dependency degradation and resource saturation.
- Ensure scaling changes do not introduce correctness or consistency problems.

## 12. Mobile and Device Performance

- Consider device CPU, memory, battery, storage, and network limitations.
- Measure startup time, screen rendering, frame rates, and interaction responsiveness.
- Avoid unnecessary work on the main UI thread.
- Reduce expensive rebuilds, rendering operations, and layout calculations.
- Optimize image decoding, asset loading, and local storage access.
- Use efficient background processing.
- Avoid unnecessary sensor polling and continuous resource usage.
- Consider platform-specific performance behavior.
- Profile on representative physical devices where possible.
- Test low-end devices and constrained network conditions.
- Monitor battery and thermal impact when relevant.

## 13. Language and Runtime-Specific Optimization

- Identify the actual programming language, runtime, compiler, and framework before selecting optimization techniques.
- Use profiling and diagnostics designed for the specific ecosystem.
- Understand runtime behavior such as garbage collection, JIT compilation, memory ownership, scheduling, and asynchronous execution where relevant.
- Consider compiler optimization settings only after understanding their impact.
- Avoid assuming that an optimization effective in one language will produce the same result in another.
- Follow language-specific resource-management and concurrency conventions.
- Prefer idiomatic solutions that remain maintainable.
- Verify runtime and compiler changes against the actual deployment environment.
- Avoid unsafe low-level optimization unless it is necessary, justified, and thoroughly tested.

## 14. Benchmarking and Load Testing

- Define the benchmark objective and success criteria.
- Use representative input data and workload distributions.
- Control environmental variables as much as possible.
- Warm up runtimes where JIT compilation or caching affects measurements.
- Run multiple measurements to reduce the influence of random variation.
- Avoid drawing conclusions from a single execution.
- Measure throughput and tail latency under load.
- Test typical, peak, burst, and sustained workloads where relevant.
- Identify saturation points and failure thresholds.
- Distinguish load testing, stress testing, spike testing, and soak testing.
- Avoid running high-impact tests against production without explicit authorization and appropriate safeguards.
- Compare before-and-after results using consistent conditions.
- Document benchmark configuration and limitations.

## 15. Performance Regression Prevention

- Establish performance budgets for critical workflows where practical.
- Add performance tests for important bottlenecks.
- Track bundle size, query latency, API latency, resource usage, and other relevant metrics.
- Use automated checks when they provide meaningful regression protection.
- Avoid brittle performance tests that fail due to insignificant environmental variation.
- Monitor production metrics after significant performance changes.
- Investigate regressions instead of simply increasing thresholds.
- Keep performance-sensitive code understandable and testable.

## 16. Verification and Reporting

- Reproduce the original issue before applying a fix where possible.
- Capture baseline and after-change measurements.
- Use the same workload and comparable environment for both measurements.
- Verify that the change addresses the measured bottleneck.
- Test normal, boundary, and high-load conditions where relevant.
- Verify correctness, security, and data consistency.
- Check for secondary regressions in CPU, memory, latency, throughput, and cost.
- Include the measurement method and tools used.
- Report actual results rather than unsupported improvement claims.
- Identify remaining bottlenecks and limitations.
- Clearly distinguish measured improvements from expected improvements.
- Do not claim that profiling, benchmarking, or load testing was performed unless it was actually executed.

---

## Final Performance Checklist

Before considering performance work complete, verify:

- [ ] The affected workflow or component is clearly identified.
- [ ] The performance problem is reproducible or supported by reliable evidence.
- [ ] Relevant performance objectives and metrics are defined.
- [ ] A baseline has been captured.
- [ ] The workload and measurement environment are documented.
- [ ] The actual bottleneck has been identified through profiling or measurement.
- [ ] The optimization addresses the measured bottleneck.
- [ ] The solution follows the language and runtime's appropriate conventions.
- [ ] Correctness, security, and maintainability are preserved.
- [ ] Memory, CPU, concurrency, and resource usage have been considered.
- [ ] Relevant edge cases and workload conditions have been tested.
- [ ] Before-and-after results have been compared under comparable conditions.
- [ ] Potential regressions and tradeoffs have been evaluated.
- [ ] Remaining risks and limitations are reported.