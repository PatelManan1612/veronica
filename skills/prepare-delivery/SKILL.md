---
name: prepare-delivery
description: "Prepares reproducible builds and delivery workflows. Use for build automation, CI pipelines, release packaging, or maintaining an existing delivery process."
---

# Prepare Delivery

## Workflow

1. Identify the runnable artifact, supported runtime and required build and test commands.
2. For a new project, establish a repeatable local build before adding automation. For an existing project, inspect the current pipeline and its triggers.
3. Define the smallest workflow that builds and verifies the artifact. Document environment differences and where results are recorded.
4. Run available local checks and report what was verified. Describe release steps and any approvals still needed.

## Example

Read [references/example.md](references/example.md) when a worked scenario would help apply this workflow.
