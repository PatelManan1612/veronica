---
name: design-user-interfaces
description: "Designs, evaluates, and improves user interfaces across web, mobile, desktop, and other interactive platforms. Use when creating screens, mapping user flows, redesigning interfaces, defining interaction states, improving responsive behavior, building design systems, or reviewing usability and accessibility."
---

# Design User Interfaces

## Objective

Design clear, consistent, accessible, and implementable interfaces that help users complete their tasks with minimal friction.

This skill guides the complete UI design process, from understanding user needs and mapping workflows to defining layouts, interaction states, responsive behavior, accessibility, and implementation-ready handoff specifications.

The skill must follow the applicable engineering rulebooks and the project's existing design system.

## Scope

Use this skill for:

- New screen and page design.
- Existing interface redesign.
- User flow and navigation design.
- Forms, tables, dashboards, and data-heavy interfaces.
- Responsive and adaptive layouts.
- Interaction and component-state design.
- Design-system creation and improvement.
- Accessibility and usability reviews.
- UI consistency audits.
- Design handoff and implementation specifications.
- Interface behavior across web, mobile, desktop, and specialized platforms.

## Workflow

### 1. Understand the User and Requirements

Before designing, identify:

- Primary user and relevant user groups.
- User's main goal and expected outcome.
- Context in which the interface will be used.
- Main actions and supporting information.
- Business rules and functional requirements.
- Success, failure, and recovery paths.
- Device, platform, and input-method constraints.
- Accessibility, localization, and branding requirements.

Do not begin with visual styling before understanding the problem.

If requirements are incomplete, identify assumptions and unresolved questions instead of inventing product behavior.

### 2. Inspect the Existing Product

For an existing product, inspect its current implementation and design conventions.

Review:

- Application structure and navigation.
- Existing design tokens and theme configuration.
- Reusable components and variants.
- Typography, spacing, colors, borders, and elevation.
- Forms, tables, dialogs, menus, and feedback patterns.
- Responsive behavior and supported breakpoints.
- Accessibility conventions.
- Existing user flows and interaction behavior.
- Known usability problems and technical constraints.

Inspect the actual project files and running interface where available.

Do not assume a component, design token, framework, or design system exists without verifying it.

Reuse established patterns before creating new ones.

### 3. Map User Flows and Screen Structure

Define the complete user journey.

Identify:

- Entry points.
- Navigation paths.
- Required information.
- Primary and secondary actions.
- Decision points.
- Success states.
- Failure states.
- Recovery actions.
- Permission restrictions.
- Empty and unavailable states.

Organize information according to user priorities.

Keep the primary task prominent and use progressive disclosure for secondary information.

### 4. Establish Visual Direction and Hierarchy

Define the visual structure using the project's existing design system.

Specify:

- Page and section hierarchy.
- Layout composition.
- Alignment and spacing.
- Typography hierarchy.
- Color and semantic meaning.
- Component variants.
- Iconography.
- Content density.
- Visual emphasis.
- Theme behavior, where applicable.

For a new product, establish a small and coherent token foundation before creating many unrelated styles.

For an existing product, avoid introducing a competing visual language.

### 5. Define Components and Interaction States

Identify reusable components and their responsibilities.

For every important interactive element, define applicable states:

- Default.
- Hover.
- Focus.
- Active or pressed.
- Selected.
- Disabled.
- Loading.
- Empty.
- Error.
- Success.
- Warning.
- Offline or degraded.
- Unauthorized or restricted.

For each state, describe:

1. Trigger or condition.
2. Visual representation.
3. Available user actions.
4. Expected system behavior.
5. Recovery or next step.
6. Accessibility announcement or focus behavior, where required.

Do not design only the successful state.

### 6. Design Responsive and Adaptive Behavior

Define how the interface adapts to supported environments.

Consider:

- Small, medium, and large viewports.
- Navigation changes.
- Content stacking and reordering.
- Table and chart adaptations.
- Modal and drawer behavior.
- Touch target sizes.
- Keyboard and pointer interactions.
- Text resizing and zoom.
- Safe areas and virtual keyboards.
- Platform-specific interaction conventions.

Specify behavior rather than simply shrinking the desktop layout.

Do not invent breakpoints without checking existing project conventions or documented product requirements.

### 7. Address Accessibility

Evaluate the interface against the applicable accessibility requirements.

For web interfaces, use WCAG 2.2 AA as the target unless the project specifies a different standard.

Review:

- Semantic structure and heading hierarchy.
- Accessible names and labels.
- Keyboard operability.
- Visible focus.
- Logical focus order.
- Contrast and non-color indicators.
- Image alternatives.
- Form instructions and validation.
- Dynamic announcements.
- Screen-reader behavior.
- Reduced-motion behavior.
- Responsive reflow and text resizing.

For native mobile and desktop interfaces, follow the relevant platform accessibility guidance.

### 8. Validate the Design

Review the complete experience, not only individual screens.

Verify:

- Primary and secondary user flows.
- Empty, loading, error, and success states.
- Realistic and unusually long content.
- Responsive behavior.
- Keyboard and pointer interactions.
- Touch usability.
- Focus management.
- Accessibility semantics.
- Visual consistency.
- Design-system reuse.
- Recovery from failed or interrupted actions.

Use prototypes, automated checks, manual inspection, and usability feedback where appropriate.

### 9. Prepare Implementation Handoff

Provide implementation-ready specifications.

Include:

- Screen and flow descriptions.
- Component structure and variants.
- Layout and spacing requirements.
- Typography and color tokens.
- Responsive rules.
- Interaction behavior.
- Validation and feedback behavior.
- Accessibility requirements.
- Content rules.
- Asset references.
- Edge cases.
- Unresolved questions and assumptions.

Use the actual framework and platform conventions when providing implementation guidance.

### 10. Report Results

Summarize:

- User problem and design objective.
- Screens and flows covered.
- Important design decisions.
- Components and patterns reused or introduced.
- Interaction states covered.
- Responsive behavior.
- Accessibility considerations.
- Verification performed.
- Known limitations and unresolved questions.

Do not claim that accessibility, usability, or visual verification is complete unless the relevant checks were actually performed.

## Required Rules

Load these rulebook files before applying this workflow using the available rulebook retrieval mechanism:

- `MASTER.md`
- `rules/UI-DESIGN.md`
- `rules/FRONTEND.md`

Load additional rulebooks when the task crosses into other engineering areas.

Examples:

- `rules/ACCESSIBILITY.md`, if available, for dedicated accessibility requirements.
- `rules/TESTING.md` for UI and interaction verification.
- `rules/DESIGN-SYSTEM.md` or `rules/SYSTEM-DESIGN.md`, if available, for shared architecture and design-system decisions.
- `rules/AI-AGENT-WORKFLOW.md` for general agent execution requirements.

The rules above are authoritative. This skill describes the workflow for applying them.

## Project Adaptation

### Existing product

- Inspect before changing.
- Reuse existing components and tokens.
- Preserve established interaction patterns unless there is a justified improvement.
- Keep changes consistent with the surrounding product.
- Avoid unnecessary redesign of unrelated screens.

### New product

- Establish visual foundations and core interaction patterns.
- Define navigation and reusable components.
- Create a consistent token system.
- Specify accessibility and responsive behavior from the beginning.

### Prototype

- Keep fidelity appropriate to the prototype's purpose.
- Distinguish simulated behavior from implemented functionality.
- Do not omit critical error, accessibility, or workflow considerations.

### Cross-platform product

- Maintain consistent product behavior and identity.
- Respect platform-specific interaction conventions.
- Do not force identical layouts across platforms when the interaction models differ.

## Deliverables

Depending on the task, produce one or more of:

- User flow or journey description.
- Screen structure and information hierarchy.
- UI layout specification.
- Component and variant specification.
- Interaction-state specification.
- Responsive behavior specification.
- Accessibility review.
- Design-system recommendations.
- Implementation-ready UI changes.
- UI verification report.

Do not create unnecessary documents for a small, localized UI change.

## Quality Gate

Before considering the task complete, verify:

- [ ] User goal and primary task are clear.
- [ ] Existing design patterns have been inspected.
- [ ] Main flow and relevant edge cases are defined.
- [ ] Visual hierarchy and layout are consistent.
- [ ] Components and interaction states are specified.
- [ ] Responsive behavior is usable.
- [ ] Accessibility requirements are addressed.
- [ ] Content and error messages are understandable.
- [ ] Implementation details follow the actual project stack.
- [ ] Verification results and limitations are reported.

## References

Read [references/example.md](references/example.md) when practical worked scenarios, design patterns, or reusable specification examples would help apply this workflow.

The examples provide guidance, not mandatory templates. Adapt them to the actual product, user needs, platform, design system, architecture, and technology stack.
