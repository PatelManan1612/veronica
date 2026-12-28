# PERFORMANCE — Performance and Efficiency Rules

## Adapt to the project stage

- For a new project, define practical performance budgets for the first user journey. Measure a baseline as soon as a representative implementation exists.
- For an existing project, reproduce the reported issue with representative conditions. Compare measurements before and after a focused change.

## 1. Measure first

- Define the user-visible performance problem and target.
- Measure before optimizing; do not assume the bottleneck.
- Use representative devices, data volumes, concurrency, and network conditions.
- Separate lab measurements from real-user/production measurements.
- Record baseline and post-change results when performance is the task.

## 2. User experience

- Optimize perceived and actual loading, responsiveness, and visual stability.
- For web experiences, track Core Web Vitals: LCP, INP, and CLS, using current official thresholds and field data.
- Reserve layout space for images, embeds, and asynchronous content.
- Avoid long main-thread tasks and blocking work.
- Provide progressive loading and useful feedback without hiding slow operations.
- Respect reduced-motion and low-power environments.

## 3. Runtime and resource use

- Avoid unnecessary allocations, repeated parsing, excessive rerenders, and redundant network/database calls.
- Bound memory, concurrency, queue length, payload size, and execution time.
- Dispose of resources and listeners.
- Use streaming or chunking for large data when appropriate.
- Avoid caching without a clear freshness and invalidation policy.

## 4. Network and backend

- Reduce unnecessary round trips and payload sizes.
- Use compression where beneficial and safe.
- Set timeouts and bounded retries.
- Use connection pooling appropriately.
- Avoid N+1 queries and unbounded scans.
- Use pagination for large collections.
- Cache only where it improves measured performance without breaking correctness.

## 5. Tradeoffs

- Do not sacrifice correctness, accessibility, security, or maintainability for a marginal speed gain.
- Avoid premature micro-optimization.
- Document complexity, memory, infrastructure, and cost tradeoffs for significant optimizations.
- Re-measure after changes and disclose any regression.
