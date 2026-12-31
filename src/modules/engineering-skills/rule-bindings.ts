import type { SkillId } from "./catalog.js";

export const skillRuleBindings: Record<SkillId, readonly string[]> = {
  "plan-engineering-work": [
    "MASTER.md",
    "rules/AI-AGENT-WORKFLOW.md",
    "rules/SYSTEM-DESIGN.md",
  ],
  "design-user-interfaces": [
    "MASTER.md",
    "rules/UI-DESIGN.md",
    "rules/FRONTEND.md",
  ],
  "build-frontend": [
    "MASTER.md",
    "rules/FRONTEND.md",
    "rules/UI-DESIGN.md",
    "rules/PERFORMANCE.md",
  ],
  "build-backend": [
    "MASTER.md",
    "rules/BACKEND.md",
    "rules/API-DESIGN.md",
    "rules/SECURITY.md",
  ],
  "design-api-contracts": [
    "MASTER.md",
    "rules/API-DESIGN.md",
    "rules/SECURITY.md",
  ],
  "model-data": [
    "MASTER.md",
    "rules/DATABASE.md",
    "rules/SYSTEM-DESIGN.md",
    "rules/SECURITY.md",
  ],
  "design-system-architecture": [
    "MASTER.md",
    "rules/SYSTEM-DESIGN.md",
    "rules/PERFORMANCE.md",
    "rules/DEVOPS.md",
  ],
  "design-tests": [
    "MASTER.md",
    "rules/TESTING.md",
    "rules/AI-AGENT-WORKFLOW.md",
  ],
  "analyze-performance": [
    "MASTER.md",
    "rules/PERFORMANCE.md",
    "rules/FRONTEND.md",
  ],
  "prepare-delivery": [
    "MASTER.md",
    "rules/DEVOPS.md",
    "rules/SECURITY.md",
    "rules/DOCUMENTATION.md",
  ],
  "write-technical-docs": [
    "MASTER.md",
    "rules/DOCUMENTATION.md",
    "rules/AI-AGENT-WORKFLOW.md",
  ],
};
