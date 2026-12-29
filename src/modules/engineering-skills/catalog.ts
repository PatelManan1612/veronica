export const skillIds = [
  "plan-engineering-work",
  "design-user-interfaces",
  "build-frontend",
  "build-backend",
  "design-api-contracts",
  "model-data",
  "design-system-architecture",
  "design-tests",
  "analyze-performance",
  "prepare-delivery",
  "write-technical-docs",
] as const;

export type SkillId = (typeof skillIds)[number];
