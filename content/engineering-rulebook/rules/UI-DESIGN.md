# UI-DESIGN — User Interface Design Rules

**Scope:** User research context, task flows, information architecture, visual hierarchy, layout, interaction design, responsive and adaptive behavior, accessibility, design systems, content design, and design handoff.

These rules define the standards for designing, evaluating, and improving user interfaces across web applications, mobile applications, desktop software, embedded interfaces, and other interactive products.

---

## 1. User, Context, and Task Clarity

- Identify the primary user, their goal, and the context in which the interface will be used.
- Understand the user's expected outcome before deciding how a screen should look.
- Design around user tasks and workflows rather than individual isolated screens.
- Make the primary action obvious and reduce competing visual emphasis.
- Use familiar interaction patterns unless there is a clear usability benefit to introducing a new one.
- Use clear, concise, and user-oriented language.
- Avoid exposing internal implementation terminology, database concepts, or technical jargon unless users need them.
- Consider user experience across first-time, returning, experienced, and error-recovery scenarios.
- Account for relevant constraints such as device capabilities, connectivity, permissions, localization, and user environment.
- Do not assume every user has the same technical ability, device, input method, or accessibility needs.

**Project-stage adaptation:**

- **New products:** Establish foundational design tokens, navigation patterns, core components, and interaction conventions.
- **Existing products:** Inspect and extend the current design system before introducing new patterns.
- **Prototypes:** Match fidelity to the purpose of the prototype, but do not misrepresent critical interaction behavior.
- **Legacy products:** Improve usability incrementally while preserving necessary compatibility and established workflows.

## 2. User Flows and Information Architecture

- Map the complete task flow, including entry points, intermediate decisions, completion, failure, and recovery.
- Group related information according to user expectations.
- Organize navigation around meaningful user tasks and content categories.
- Keep navigation terminology consistent across the product.
- Make the current location and available next actions understandable.
- Minimize unnecessary steps without removing important confirmation or safety controls.
- Use progressive disclosure for advanced or infrequently used information.
- Preserve context when users move between related screens.
- Avoid dead ends; provide a meaningful next action, back path, or recovery option.
- Account for empty, unavailable, restricted, and partially completed workflows.

## 3. Visual Hierarchy and Layout

- Establish a clear visual hierarchy between page titles, section headings, primary content, actions, and supporting information.
- Use consistent alignment, spacing, grouping, and layout principles.
- Apply a deliberate spacing scale rather than arbitrary values.
- Maintain readable typography, appropriate line lengths, and sufficient separation between content groups.
- Use color to communicate meaning and hierarchy, not as the only indicator of state.
- Apply contrast, size, weight, and placement consistently.
- Avoid unnecessary decoration, excessive borders, redundant cards, and competing visual emphasis.
- Prioritize important information over secondary metadata.
- Use whitespace to improve comprehension without wasting valuable screen space.
- Ensure visual density is appropriate to the product and user task.
- Use consistent iconography and do not rely on ambiguous icons for critical actions without labels or accessible names.

## 4. Design Tokens and Visual Consistency

Use an established design system whenever one exists.

A design system may define:

- Color palettes and semantic color roles.
- Typography families, scales, weights, and line heights.
- Spacing and sizing scales.
- Border widths, radii, and elevation.
- Breakpoints and responsive layout rules.
- Component variants and interaction states.
- Motion and animation conventions.
- Iconography and illustration styles.

Rules:

- Reuse existing tokens before introducing new values.
- Prefer semantic tokens such as `text-primary`, `surface-danger`, and `border-subtle` over scattered hardcoded values.
- Avoid creating near-duplicate tokens for the same visual purpose.
- Define light, dark, high-contrast, or other supported themes consistently.
- Ensure components behave consistently across screens.
- Document intentional exceptions.
- Do not introduce a new visual language without considering the impact on the existing product.

## 5. Interaction Design and Component States

Design all states relevant to each interactive component.

**Core interaction states:**

- Default.
- Hover, where supported.
- Focus.
- Active or pressed.
- Selected.
- Disabled.
- Read-only, where applicable.

**System and content states:**

- Loading.
- Skeleton or progress.
- Empty.
- Partial data.
- Success.
- Warning.
- Error.
- Offline.
- Unauthorized or restricted.
- Degraded service.
- Expired or unavailable content.

For every important state, specify:

- What triggers the state.
- What the user sees.
- Which actions remain available.
- Whether the state is temporary or persistent.
- How the user can recover or continue.
- Whether assistive technology must be notified.

Do not represent an unavailable action as active. Do not use a loading indicator without a meaningful explanation when the operation takes a noticeable amount of time.

## 6. Forms and User Input

- Give every input a visible or programmatically available label.
- Indicate required and optional fields consistently.
- Use appropriate input types, autocomplete behavior, and input modes.
- Provide examples or helper text when the expected format is not obvious.
- Validate input at appropriate points without interrupting users unnecessarily.
- Place validation messages near the relevant fields.
- Provide a form-level summary when multiple errors make it useful.
- Preserve user input when validation or server submission fails.
- Clearly distinguish validation errors from system or network errors.
- Do not rely exclusively on placeholders as labels.
- Avoid asking for information that is already available or unnecessary.
- Use sensible defaults only when they are safe and predictable.
- Prevent accidental duplicate submissions when an operation is in progress.
- Make submission, cancellation, and recovery behavior explicit.
- For sensitive or destructive operations, communicate the consequence before confirmation.

## 7. Feedback and System Communication

- Keep users informed about the result of their actions.
- Provide immediate feedback for interactions where appropriate.
- Use notifications, inline messages, progress indicators, and status messages according to their importance.
- Distinguish informational, success, warning, and error feedback.
- Use actionable error messages that explain what happened and what the user can do next.
- Avoid exposing internal stack traces, database errors, infrastructure details, or secrets.
- Show progress for operations that take noticeable time.
- Communicate whether an action is complete, pending, failed, or still processing.
- Provide retry options when retrying is safe.
- Provide undo or recovery mechanisms where practical.
- Avoid excessive notifications that interrupt the primary task.

## 8. Responsive and Adaptive Design

- Design for the smallest supported viewport or establish equivalent small-screen usability.
- Define layout behavior across supported breakpoints.
- Reflow content instead of merely shrinking desktop layouts.
- Adapt navigation, tables, charts, dialogs, sidebars, and forms to available space.
- Preserve important content and actions on small screens.
- Avoid horizontal scrolling unless it is an intentional and understandable interaction.
- Provide clear affordances for horizontally scrollable content.
- Ensure layouts remain usable with increased text size and browser zoom.
- Avoid fixed dimensions that cause content clipping or overflow.
- Account for safe areas, notches, virtual keyboards, and platform-specific system UI where applicable.
- Consider portrait and landscape orientations where relevant.
- Verify pointer, touch, keyboard, stylus, and other supported input methods.
- Do not assume that responsive behavior is identical across web, native mobile, and desktop applications.

## 9. Accessibility Standards

Design toward WCAG 2.2 Level AA intent for applicable web interfaces and follow the relevant accessibility standards and platform guidance for other environments.

**Perceivable:**

- Provide meaningful text alternatives for informative images.
- Mark decorative images appropriately.
- Maintain sufficient text and non-text contrast.
- Do not communicate information through color alone.
- Support text resizing and reflow.
- Provide captions or alternatives for relevant audio and video content.

**Operable:**

- Ensure all functionality is available through supported input methods.
- Provide visible and predictable focus indicators.
- Maintain logical focus order.
- Avoid keyboard traps.
- Provide appropriate target sizes and spacing.
- Avoid interactions that require precise pointer movement when an accessible alternative is needed.
- Respect reduced-motion preferences.

**Understandable:**

- Use clear labels, instructions, and consistent navigation.
- Identify input errors and explain how to correct them.
- Avoid unexpected context changes.
- Keep interaction patterns predictable.

**Robust:**

- Use semantic controls and structures.
- Provide appropriate accessible names, roles, states, and values.
- Ensure compatibility with assistive technologies.
- Use live announcements for important dynamic updates where appropriate.
- Avoid unnecessary custom interaction patterns when native semantic controls are sufficient.

Accessibility must be considered during design, not added only during final verification.

## 10. Motion and Animation

- Use motion to communicate state changes, relationships, hierarchy, or continuity.
- Avoid animation that delays task completion without a meaningful benefit.
- Keep transitions consistent and purposeful.
- Respect reduced-motion preferences and platform settings.
- Avoid flashing or rapidly changing content that may cause discomfort.
- Ensure animations do not obscure important information.
- Provide understandable alternatives when motion communicates essential information.
- Consider performance on lower-powered devices.

## 11. Content and Localization

- Use concise, descriptive, and consistent interface copy.
- Use action-oriented labels for buttons and links.
- Avoid ambiguous labels such as "Submit" when a more specific action is possible.
- Design layouts for text expansion and different writing systems.
- Support localization of dates, times, numbers, currencies, and units.
- Avoid assuming all languages have the same text direction.
- Account for right-to-left layouts where applicable.
- Avoid embedding essential text in images.
- Test realistic content lengths, including unusually long names and values.
- Ensure truncation does not hide essential information.
- Provide suitable fallback content for missing or unavailable values.

## 12. Data-Dense Interfaces

For tables, dashboards, reports, and administrative interfaces:

- Prioritize the information users need to make decisions.
- Group related values and distinguish primary metrics from supporting metadata.
- Keep column labels, units, and formatting consistent.
- Make sorting, filtering, and pagination understandable.
- Preserve relevant filter and navigation context where appropriate.
- Distinguish missing, zero, unavailable, and not-applicable values.
- Use charts only when they communicate information more clearly than simpler alternatives.
- Provide textual summaries or accessible alternatives for important visualizations.
- Ensure data tables remain usable on smaller screens.
- Avoid excessive visual density and unnecessary decorative elements.

## 13. Destructive and High-Impact Actions

- Make destructive actions visually and textually distinguishable.
- Explain the consequence of irreversible actions.
- Require confirmation when the risk of accidental execution warrants it.
- Avoid unnecessary confirmation dialogs for reversible, low-impact actions.
- Provide undo when technically and operationally feasible.
- Explain permission or ownership consequences before important changes.
- Prevent accidental double execution.
- Communicate the final outcome clearly.
- Consider the user's ability to recover from mistakes.

## 14. Design-System and Component Reuse

- Inspect existing components and tokens before creating new ones.
- Reuse established patterns where they meet the requirement.
- Create new components when they represent reusable behavior or a meaningful visual pattern.
- Use consistent component names, variants, and property conventions.
- Avoid components with excessive unrelated responsibilities.
- Define component behavior independently of a single screen where practical.
- Document component states, responsive behavior, accessibility requirements, and content constraints.
- Keep design-system changes compatible with existing consumers.
- Identify whether a proposed change belongs in a shared component or a local composition.
- Avoid duplicating existing design-system functionality.

## 15. Platform and Technology Adaptation

UI design principles apply across technology stacks, but implementation constraints differ.

Consider the actual project environment:

- Web: HTML semantics, CSS layout, browser behavior, responsive breakpoints, and assistive technology.
- React, Vue, Angular, Svelte, and other frontend frameworks: component composition, state, routing, and framework conventions.
- Flutter and React Native: widget/component behavior, platform conventions, navigation, and device capabilities.
- Native Android: Material guidance, Android accessibility, system navigation, and device variation.
- Native iOS: Apple Human Interface Guidelines, VoiceOver, Dynamic Type, and platform controls.
- Desktop applications: window resizing, keyboard shortcuts, menus, and platform conventions.
- Design tools: component libraries, variants, variables, constraints, prototypes, and handoff specifications.
- Embedded and specialized interfaces: hardware constraints, environmental conditions, input limitations, and safety requirements.

Do not force web-specific implementation patterns onto native platforms or vice versa.

## 16. Design Handoff and Documentation

A design handoff must be specific enough for implementation and verification.

Include relevant details:

- User flow and screen purpose.
- Information hierarchy.
- Layout and spacing specifications.
- Typography and visual tokens.
- Component names and variants.
- Responsive and adaptive behavior.
- Interaction triggers and outcomes.
- Loading, empty, error, and success states.
- Validation and recovery behavior.
- Accessibility requirements.
- Content and localization rules.
- Relevant assets and icon references.
- Open questions and unresolved decisions.

Avoid vague specifications such as "make it responsive" or "use proper spacing" without explaining expected behavior.

## 17. Verification and Review

Before approving a design:

- Walk through the primary user journey.
- Review important alternative and failure paths.
- Validate hierarchy, alignment, spacing, and typography.
- Inspect realistic content and edge cases.
- Check supported screen sizes and zoom levels.
- Verify keyboard and focus behavior.
- Review accessibility semantics and contrast.
- Run automated accessibility checks where applicable.
- Perform manual keyboard and screen-reader checks for critical workflows.
- Review reduced-motion behavior.
- Confirm consistency with existing design-system patterns.
- Confirm that the handoff can be implemented and tested.
- Record unresolved usability, accessibility, and technical risks.

Automated accessibility tools are useful but do not replace manual evaluation.

## 18. Design Review and Decision-Making

When comparing interface alternatives:

- Evaluate how effectively each option supports the primary user task.
- Consider usability, accessibility, consistency, responsiveness, and implementation cost.
- Prefer the simplest solution that satisfies the requirements.
- Identify trade-offs explicitly.
- Do not prioritize visual novelty over usability.
- Validate uncertain assumptions through prototypes, user feedback, or usability testing where practical.
- Document significant design decisions and intentional deviations.

## Final UI Design Checklist

- [ ] Primary user, task, and context are understood.
- [ ] Main user flow and recovery paths are defined.
- [ ] Information hierarchy and primary actions are clear.
- [ ] Layout, spacing, typography, and visual tokens are consistent.
- [ ] Existing components and design-system patterns are reused appropriately.
- [ ] Relevant interaction and system states are specified.
- [ ] Forms, validation, feedback, and destructive actions are understandable.
- [ ] Responsive and adaptive behavior is defined.
- [ ] Accessibility requirements are addressed.
- [ ] Keyboard, focus, touch, and assistive technology behavior are considered.
- [ ] Motion and reduced-motion behavior are appropriate.
- [ ] Realistic content, localization, and edge cases are considered.
- [ ] Handoff specifications are implementable and testable.
- [ ] Design verification and unresolved risks are documented.
