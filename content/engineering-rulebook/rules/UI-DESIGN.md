# UI-DESIGN — Visual Interface and Interaction Rules

**Version:** 1.1 (reviewed)

**Scope:** Visual design, layout, typography, styling, responsive behavior, interaction feedback, motion, and the minimal frontend logic needed to support requested UI behavior.

## Adapt to the project stage

- For a new interface, identify users, primary tasks, and content hierarchy. Establish a small set of visual tokens and design the first responsive flow, including empty and error states.
- For an existing interface, inspect the current screens and tokens. Extend the visual language and check the changed flow at relevant viewport sizes.

## 1. Inspect the visual system first

- Inspect existing screens, components, stylesheets, theme files, design tokens, assets, and responsive breakpoints before designing.
- Reuse the existing color palette, typography, spacing scale, radii, shadows, icon set, and component library.
- Do not introduce new colors, fonts, icon libraries, gradients, shadows, or design patterns unless the existing system cannot satisfy the requirement.
- When extending a product, make the new UI look like it belongs to the same product.
- Do not replace a functioning design system with a new one for a small task.

## 2. Alignment and layout

- Align related elements to a small, consistent set of layout edges. Prefer a clear shared left edge, right edge, and baseline/grid rather than arbitrary offsets.
- Use a consistent spacing scale. Avoid one-off margin and padding values unless there is a clear visual reason.
- Establish a predictable page container, content width, grid, and responsive gutters.
- Align labels, inputs, headings, cards, icons, and actions consistently.
- Use whitespace intentionally to show grouping and hierarchy.
- Keep related controls visually close; separate unrelated groups.
- Avoid cramped layouts and excessive empty space.
- Do not use absolute positioning to solve a layout problem that should be solved with normal flow, grid, or flex layout.
- Prevent content from being clipped by fixed heights. Let content grow where appropriate.
- Use consistent card heights only when it improves scanning and does not truncate important content.
- Do not create horizontal page scrolling at supported viewport widths. Fix the source of overflow rather than hiding it with `overflow-x: hidden` when that would conceal broken content.
- Test long labels, large numbers, localization, zoom, and narrow screens.

## 3. Page identity and visual completeness

- Give every meaningful page or major view a clear title that describes its purpose.
- When the product uses page previews, dashboards, navigation thumbnails, or content cards, provide a relevant preview image or visual thumbnail. Do not add decorative preview pictures to forms, utility screens, or views where they add no user value.
- Use meaningful page headings and a logical heading hierarchy.
- Every screen should have a deliberate composition: clear primary action, supporting content, and visible hierarchy.
- Avoid placeholder icons, unrelated stock imagery, empty decorative panels, and generic filler content.
- Use images that match the content and maintain consistent aspect ratios, cropping, and focal points.
- Provide meaningful alternative text for informative images; mark purely decorative images appropriately.

## 4. Typography and readability

- Use the existing type scale and font families.
- Establish clear hierarchy among page title, section title, body, helper text, labels, metadata, and captions.
- Keep line lengths comfortable for reading.
- Use adequate line height and spacing.
- Never place text on a background where contrast makes it difficult to read.
- Check text contrast in every theme and every component state, including hover, focus, disabled, selected, error, and overlay states.
- Do not communicate meaning using color alone.
- Avoid excessively small text for important information.
- Buttons should keep their labels on one line by default. Use non-wrapping text and enough horizontal space; if space is limited, redesign the button, shorten the label without losing meaning, or allow a deliberate responsive layout. Do not clip the label.
- Prevent awkward wrapping in navigation items, chips, badges, tabs, and compact controls. Allow normal wrapping in paragraphs and long-form content.
- Ensure text remains readable at browser zoom and system text scaling.

## 5. Color, gradients, and surfaces

- Reuse existing semantic color tokens before creating new values.
- Define colors by role where possible: primary, secondary, surface, text, muted, border, success, warning, danger, and focus.
- Check foreground/background contrast for every combination.
- Use gradients subtly. Avoid harsh color stops, visible banding, abrupt transitions, or gradients that reduce readability.
- Blend overlapping gradients and surfaces intentionally so they do not create accidental hard seams.
- If two translucent visual layers overlap, make the combined result look intentional. Adjust opacity, blending, blur, or boundaries so the overlap does not produce a dirty seam or distracting patch.
- Use shadows that harmonize with the surface or accent color when a colored shadow is part of the visual language. Keep shadows subtle and do not use colored shadows by default.
- Keep borders, shadows, radii, and elevation consistent across similar components.
- Do not use color as the only indicator of focus, error, status, or selection.

## 6. Interaction states

Every interactive element must have clear and visually distinguishable states:
- Default
- Hover (where hover exists)
- Focus-visible
- Active/pressed
- Selected
- Disabled
- Loading/busy
- Success/error where relevant

- Never remove the keyboard focus outline without providing an equally visible replacement.
- Use `:focus-visible` or the platform's equivalent to provide clear keyboard focus.
- Ensure focus indicators are not clipped, obscured, or hidden behind sticky elements.
- Make clickable targets large enough and spaced well enough for the target platform.
- Do not make static text or decorative elements look interactive.
- Do not use hover as the only way to reveal essential actions or information.
- Make disabled states distinguishable but still readable.
- Show clear feedback after an action; do not leave users wondering whether a click worked.
- Prevent double submission where duplicate actions could cause problems.

## 7. Motion and transitions

- Motion should clarify cause and effect, hierarchy, continuity, or state change. Do not animate merely for decoration.
- Use smooth, consistent transitions. Avoid choppy, abrupt, or inconsistent motion.
- Prefer animating opacity and transforms over properties that trigger repeated layout or expensive painting, when appropriate.
- Use consistent duration and easing tokens. Small feedback transitions should feel quick; larger transitions may take longer but must not delay the task.
- Avoid animations that cause layout jumps, flicker, content reflow, or accidental scroll movement.
- Keep page transitions predictable. Preserve visual continuity and avoid sudden jumps when navigating or updating content.
- Reserve space for content that loads asynchronously to reduce layout shift.
- Avoid animating large areas, complex filters, or expensive effects without measuring the impact.
- Respect `prefers-reduced-motion` and equivalent platform settings. Provide a reduced-motion alternative.
- Never make essential information depend on completing an animation.
- Avoid infinite motion unless it communicates an ongoing state and can be paused or reduced.

## 8. Responsive behavior

- Design for the actual supported viewport range, not only the developer's monitor.
- Use fluid layouts and sensible breakpoints; do not simply shrink desktop content.
- Ensure navigation, forms, tables, dialogs, cards, and actions remain usable on small screens.
- Avoid horizontal overflow. For genuinely wide data such as tables, use an intentional contained scrolling region or an alternate mobile presentation rather than page-level sideways scrolling.
- Ensure sticky headers, footers, drawers, and modals do not cover important content or focus.
- Test portrait/landscape and touch behavior where relevant.
- Do not assume hover, a mouse, or a large viewport.

## 9. Forms and data presentation

- Associate labels with inputs. Do not rely on placeholder text as the only label.
- Place validation messages near the relevant field and explain how to fix the issue.
- Preserve entered values when validation fails unless there is a security reason not to.
- Make required and optional fields clear.
- Use consistent formatting for dates, currencies, percentages, units, and numbers.
- Tables need readable headings, alignment, responsive handling, and clear empty/loading/error states.
- Use skeletons only when they reflect the eventual content layout; avoid shimmer overload.
- Empty states should explain what is missing and provide a relevant next action when possible.

## 10. Accessibility baseline

- Follow WCAG 2.2 AA as the baseline where applicable; verify the actual criterion rather than claiming blanket compliance.
- Use semantic elements and native controls before custom widgets.
- Ensure all functionality is keyboard-operable.
- Maintain visible focus and logical focus order.
- Provide accessible names for controls and meaningful labels for form fields.
- Support screen readers with correct roles, states, and announcements for dynamic updates.
- Maintain sufficient contrast for text and essential non-text UI.
- Do not trap keyboard focus except within correctly implemented modal/dialog patterns.
- Ensure dialogs return focus to the invoking control when closed.
- Respect reduced motion, zoom, text scaling, and reflow.
- Test with keyboard-only navigation and at least one assistive-technology workflow when practical.

## 11. Visual QA checklist

Before declaring UI work complete:
- [ ] Existing design system reused.
- [ ] Main alignment edges and spacing are consistent.
- [ ] Page/view has a meaningful title.
- [ ] Preview imagery used only where it adds value.
- [ ] No unintended horizontal page scrolling.
- [ ] No clipped, overlapping, or hidden content.
- [ ] Buttons and compact controls have deliberate wrapping behavior.
- [ ] Contrast checked across colors and states.
- [ ] Keyboard focus remains visible.
- [ ] Hover, focus, pressed, disabled, loading and error states reviewed.
- [ ] Motion is smooth, purposeful, and reduced-motion aware.
- [ ] No unexpected layout shift or page jump.
- [ ] Responsive layouts checked at representative sizes.
- [ ] Images have appropriate alt treatment.
- [ ] Actual rendered UI inspected, not just source code.

## 12. UI-only boundary

A UI-only task does not mean frontend logic is strictly off-limits. The agent may change frontend logic when it is genuinely required to achieve the requested UI behavior.

Allowed, when directly relevant:
- Conditional rendering and component state handling.
- Responsive behavior and interaction/event handling.
- Form validation presentation and UI-related validation behavior.
- Loading, empty, and error-state handling.
- Navigation behavior directly associated with the requested interface.
- Data formatting and presentation logic.
- Small adjustments to existing frontend component structure.

Boundaries:
- Keep logic changes directly related to the requested UI task and make the smallest change that works.
- Reuse the existing state-management approach, data flow, and application patterns.
- Do not refactor unrelated frontend functionality.
- Do not change business rules, API contracts, database schemas, authentication, or backend behavior unless explicitly requested or technically unavoidable.
- Do not replace real application data with hardcoded or mock data to make a screen look complete. Use placeholders only when permitted and clearly identify them.
- Do not silently introduce behavior changes beyond the requested scope.
- If the requirement depends on changes outside the frontend presentation layer, explain the dependency and proposed change before proceeding.

The goal is to make the UI work correctly, not merely look correct, while keeping implementation changes focused, minimal, and consistent with the existing architecture.
