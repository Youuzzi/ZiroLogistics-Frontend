# WMS Frontend Modernization Architecture

**Status:** Active foundation  
**Repository:** `Youuzzi/ZiroLogistics-Frontend`  
**Backend API:** `/api/wms/v1`  
**Approach:** Modernize the existing application incrementally, with UI/domain state separated from mock and HTTP data sources.

## 1. Objectives

- Replace the legacy, page-centric UI and its ad-hoc navigation with a maintainable WMS workspace.
- Establish consistent visual hierarchy, responsive behavior, accessible interaction patterns, and predictable operational flows.
- Build UI workflows against synthetic data first, while keeping repositories replaceable by real API adapters.
- Keep backend security authoritative. Frontend route guards, permission visibility, tenant context, and mock access checks are UX mechanisms only.
- Avoid claiming unsupported backend features are operational. Scheduling screens remain blocked until timezone semantics are agreed with the backend contract.

## 2. Product experience principles

1. **Operations-first:** prioritize work queues, actionable exceptions, and stock/workflow status over decorative dashboards.
2. **Progressive density:** desktop is a high-information workspace; tablet is a focused workflow workspace; mobile is task-oriented and avoids wide tables.
3. **Clear hierarchy:** one primary navigation, contextual page heading/breadcrumb, primary action, secondary actions, and content area.
4. **Consistent states:** every data-backed view supports loading, error, empty, populated, and permission/availability states.
5. **Accessible by default:** keyboard focus, semantic controls, contrast, reduced-motion consideration, and usable touch targets.
6. **Trustworthy data presentation:** units, quantities, statuses, identifiers, timestamps, and destructive/irreversible actions are explicit.

## 3. Proposed navigation and domain map

Navigation is grouped by operational responsibility. Labels and routes can be refined during screen design; modules must map to backend-supported domain families.

- **Overview**
  - Operations Dashboard
- **Warehouse Setup**
  - Warehouses
  - Locations
  - Item Master
  - Categories and Units of Measure
- **Inbound**
  - Receiving
  - Putaway
- **Inventory**
  - Stock Overview
  - Transfers
  - Stock Counts
  - Adjustments
  - Replenishment
  - Inventory Ledger
- **Outbound**
  - Outbound Orders / Shipments
  - Picking
  - Packing
  - Shipping
- **Reports**
  - Operational Summary
- **Administration** (show only when future contract and role context supports it)
  - Tenant Profile
  - Users / Memberships
  - Roles and Permissions

The map describes product navigation, not a guarantee that every screen or endpoint is ready for live integration.

## 4. Frontend architecture

Keep React components free of direct transport calls and mock fixture logic.

Suggested layers:

- `app/`: app bootstrap, route definitions, app-level providers, route error handling.
- `layouts/`: authenticated workspace shell, responsive navigation, page container.
- `components/`: reusable primitives, tables, forms, dialogs, status chips, feedback.
- `features/<domain>/`: domain screens, UI-specific state, components, validation.
- `domain/`: shared domain types, status definitions, quantity/date formatting and rules that are safe to express client-side.
- `data/`: repository interfaces/contracts, mock implementations, API implementations, DTO mapping.
- `lib/`: HTTP client, environment config, utilities.
- `styles/`: tokens, global styles, theme, typography.
- `mocks/`: synthetic fixture data, scenarios, mock repository implementation.

A feature consumes a repository contract. Switching from mock to API changes the provider/configuration and repository implementation, not the screen's internal design.

## 5. Data-source transition

Initial development uses synthetic data and explicit scenario states. A future integration layer will implement endpoint-specific contracts.

- Start with `Mock` repositories for visual development, interaction, validation, and edge states.
- Keep mock data clearly synthetic and do not use it to imply real tenant identity, permissions, inventory, or backend security.
- Implement `API` adapters only after endpoint-specific verification: method/path, DTO shape, permission, response shape, error codes, pagination, idempotency, concurrency/version rules.
- Do not assume one response envelope, one pagination model, or universal POST status codes.
- Do not convert decimal inventory quantities through binary floating-point for arithmetic; use decimal-safe representation/operations.
- Do not silently interpret backend `LocalDateTime` scheduling fields as UTC instants.

## 6. Responsive workspace behavior

- **Wide desktop:** persistent collapsible navigation, context header, full operational tables and split/detail layouts where useful.
- **Tablet:** compact navigation and workflow-focused forms; tables can use horizontal scrolling only when necessary.
- **Mobile:** task-specific cards and concise filters, navigation drawer, prioritized actions, no desktop-sized dashboards squeezed onto a narrow screen.
- Interactive elements should have adequate touch targets and never depend on hover alone.

## 7. Core reusable UI inventory

Build the foundation before multiplying pages:

- Design tokens: surfaces, text, borders, accent, semantic colors, radius, shadows, spacing, typography.
- Buttons: primary, secondary, quiet, destructive; loading and disabled states.
- Inputs: text, search, select, quantity/decimal, date (subject to backend temporal semantics), field validation.
- Data display: page heading, breadcrumbs, stat cards, status badges, tables, row actions, pagination, filter bar.
- Feedback: toast, inline errors, empty states, loading skeletons, retry.
- Overlay: modal/dialog, confirmation, drawer.
- Navigation: sidebar, mobile drawer, active route, grouped menu.
- Operational primitives: quantity display, stock status, workflow timeline, location label.

## 8. Screen delivery order

1. Workspace shell, navigation, theme tokens, responsive breakpoints.
2. Dashboard with synthetic operational summaries and exceptions.
3. Warehouse and location master data.
4. Item master, categories, and UOM.
5. Inventory overview and ledger.
6. Inbound receiving and putaway workflow.
7. Transfers, stock counts, adjustments, replenishment.
8. Outbound, picking, packing, and shipping.
9. Reports.
10. Tenant identity, membership, role/permission screens only after API/security contract readiness.

The ordering is iterative: screens may be prototyped in parallel, but shared UI/data contracts must be stable first.

## 9. Mock scenario coverage

Fixtures should include realistic-but-fake warehouse names, SKU, quantities, units, statuses, dates, and actors. Scenarios must include:

- Normal populated warehouse with multiple locations.
- Empty tenant / no warehouse yet.
- Low-stock and replenishment exceptions.
- Receiving with partial acceptance and putaway pending.
- Outbound with pending pick, short-pick, packed, and shipped states.
- Transfer in progress, partially received, and discrepancy.
- Stock count variance requiring review.
- API-like error, validation failure, permission-hidden action, and retry.

## 10. Quality gates

For every implementation PR:

- `npm run lint`
- `npm run build`
- Review desktop, tablet, and mobile layouts.
- Verify keyboard focus and basic accessibility.
- Test loading, empty, error, populated, and destructive confirmation states for affected screens.
- Check that mock data remains behind repository/data adapters.
- Review diff for accidental legacy files or unused CSS/components.
- CI should run lint and production build; UI tests can be added as the foundation stabilizes.

## 11. Backend integration guardrails

The backend handoff and API v1 reference are the source of truth for live integration. API v1 route families include authentication, invitations, tenant profile, role/permission management, warehouse/location, item master, inventory, receiving/putaway, outbound/picking/packing/shipping, transfers, stock counts/adjustments, replenishment, and operational reports.

Important constraints:

- Tenant context is resolved from the authenticated principal, not trusted client tenant IDs.
- Tenant Owner does not automatically receive inventory-posting rights.
- Client-side permission gating is not authorization.
- Authentication, tenant selection, MFA, platform admin, and support-grant flows are not to be fabricated as fully working features.
- Scheduling UX must not silently assume timezone semantics for current backend `LocalDateTime` fields.
- Endpoint shapes and pagination are endpoint-specific; verify before integrating.

## 12. Current legacy application

The current repository is a small React/Vite application with legacy screens and API services for dashboard, warehouses/bins, items, inbound, outbound, transfers, and ledger. The modernization should replace the old shell and page hierarchy in controlled slices rather than trying to preserve legacy layout assumptions. Preserve useful assets and domain behavior only after verifying their relevance; do not blindly reuse the old UI.

## 13. Work checkpoints

- [x] Inspect repository baseline, dependencies, routes, services, and existing shell.
- [x] Read backend integration handoff and API reference.
- [x] Define/implement initial visual foundation and responsive workspace shell (initial slice; refinement continues).
- [ ] Introduce domain navigation and feature/data layer conventions.
- [x] Build initial dashboard with synthetic data (master-data screens remain queued).
- [ ] Progress operational workflows.
- [ ] Add automated and manual responsive/interaction verification (CI lint/build workflow added; actual run and device review pending).
- [ ] Integrate real APIs incrementally after contract review.
