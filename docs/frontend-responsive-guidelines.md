# Responsive and Multi-Device UX Guidelines

**Status:** Required design and implementation standard

## Principle

ZiroLogistics WMS is designed as a multi-device operational product. Do not design a desktop page and then shrink it until it fits a phone. Desktop, tablet, and mobile each receive an intentional information hierarchy and interaction model while sharing domain rules and data contracts.

## Device experience

### Desktop — high-information workspace
- Persistent sidebar with clear grouped navigation.
- Full operational tables with sorting, filtering, pagination, and row actions.
- Multi-column forms and split/detail panels when they improve throughput.
- Dense information is acceptable when hierarchy, spacing, and readability remain clear.
- Support keyboard and mouse workflows.

### Tablet — focused operational workspace
- Use a compact rail, collapsible navigation, or drawer based on available width.
- Recompose complex tables into prioritized columns, list/detail patterns, or purposeful horizontal scrolling.
- Use touch-friendly controls and avoid hover-only actions.
- Keep common warehouse tasks reachable without desktop-only interaction.

### Mobile — task-oriented workflow
- Use mobile-specific navigation such as bottom navigation for primary destinations and a drawer for the full hierarchy where appropriate.
- Prioritize search, scan, task queue, key status, quantity, location, and primary action.
- Replace wide data tables with cards, compact lists, or dedicated detail screens.
- Break long forms into logical sections or steps when that reduces errors.
- Keep primary actions reachable and controls comfortable for touch.
- Avoid dense dashboards that simply stack every desktop widget.

## Responsive behavior rules

- Choose breakpoints from content fit and interaction needs, not device brand names.
- Use fluid sizing and layout composition; do not globally scale down typography or controls to force fit.
- Define what information is essential, secondary, and expandable for each screen.
- Tables must have a deliberate narrow-screen strategy; never silently clip important columns.
- Dialogs should become full-screen or bottom-sheet experiences where appropriate.
- Navigation, page headings, filters, and actions must remain understandable at all supported widths.
- Support keyboard, touch, and assistive technologies; do not rely on hover.
- Respect reduced-motion preferences and visible focus.
- Verify portrait and landscape where the workflow reasonably supports both.

## Feature design checklist

For every feature, document:
1. primary task and user context;
2. desktop composition;
3. tablet composition;
4. mobile composition;
5. essential versus secondary information;
6. navigation and action placement;
7. loading, empty, error, and unavailable states;
8. keyboard, touch, and accessibility behavior.

## Verification matrix

At minimum, manually review representative narrow mobile, wide mobile, tablet portrait, tablet landscape, and desktop widths. Test long labels, large quantities, empty datasets, validation messages, open overlays, and table/list overflow. Automated visual or component tests should be added as the design system stabilizes.
