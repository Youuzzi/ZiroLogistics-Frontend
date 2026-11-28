# WMS Frontend Architecture

**Status:** Target architecture for the active modernization  
**Repository:** `Youuzzi/ZiroLogistics-Frontend`  
**Backend API prefix:** `/api/wms/v1`

## 1. Architecture goals

- Keep product navigation, source-code organization, domain rules, and data access clearly separated.
- Organize features around warehouse business capabilities rather than legacy page names.
- Support desktop, tablet, and mobile as deliberately designed experiences, not a desktop layout squeezed into smaller widths.
- Keep mock data replaceable by verified API adapters without rewriting screens.
- Make ownership, dependencies, tests, and audit boundaries easy to understand.
- Do not represent frontend visibility rules or mock authentication as backend security.

## 2. Product navigation

The application navigation is the product-facing information architecture:

```text
ZiroLogistics WMS
├── Dashboard
├── Warehouse Management
│   ├── Warehouses
│   └── Locations
├── Inventory
│   ├── Items
│   ├── Categories
│   ├── Stock Overview
│   └── Stock Adjustments
├── Inbound
│   ├── Receiving
│   └── Putaway
├── Outbound
│   ├── Orders
│   ├── Picking
│   ├── Packing
│   └── Shipping
├── Operations
│   ├── Transfers
│   ├── Stock Counts
│   └── Replenishment
├── Reports
└── Administration
    ├── Users
    ├── Roles & Permissions
    └── Tenant Settings
```

This navigation is the source of truth for user-facing labels, grouping, breadcrumbs, route metadata, and device navigation variants. A menu entry does not imply that its backend endpoint or authorization contract is ready. Administration and sensitive actions must remain unavailable or clearly marked until their backend contracts are verified.

## 3. Target source structure

```text
src/
├── app/
│   ├── router/
│   ├── providers/
│   ├── config/
│   └── navigation/
├── layouts/
│   ├── desktop/
│   ├── tablet/
│   ├── mobile/
│   └── shared/
├── components/
│   ├── ui/
│   ├── navigation/
│   ├── data-display/
│   ├── forms/
│   ├── feedback/
│   └── overlays/
├── features/
│   ├── dashboard/
│   ├── warehouse-management/
│   │   ├── warehouses/
│   │   └── locations/
│   ├── inventory/
│   │   ├── items/
│   │   ├── categories/
│   │   ├── stock-overview/
│   │   └── stock-adjustments/
│   ├── inbound/
│   │   ├── receiving/
│   │   └── putaway/
│   ├── outbound/
│   │   ├── orders/
│   │   ├── picking/
│   │   ├── packing/
│   │   └── shipping/
│   ├── operations/
│   │   ├── transfers/
│   │   ├── stock-counts/
│   │   └── replenishment/
│   ├── reports/
│   └── administration/
│       ├── users/
│       ├── roles-permissions/
│       └── tenant-settings/
├── domain/
│   ├── warehouse/
│   ├── inventory/
│   ├── inbound/
│   ├── outbound/
│   ├── operations/
│   ├── identity/
│   ├── tenancy/
│   └── permissions/
├── data/
│   ├── mock/
│   ├── repositories/
│   ├── contracts/
│   └── adapters/
├── hooks/
│   ├── shared/
│   └── device/
├── lib/
│   ├── api/
│   ├── auth/
│   ├── formatting/
│   ├── validation/
│   └── utilities/
├── styles/
│   ├── tokens/
│   ├── themes/
│   └── global/
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
└── tests/
    ├── unit/
    ├── integration/
    └── fixtures/
```

This is the target structure, not a requirement to create empty directories. A directory is introduced when a real module or responsibility needs it. Existing files are migrated in controlled slices, with imports and routes updated and verified in the same change. Do not delete legacy files until their behavior has been migrated and references audited.

## 4. Responsibilities and dependency rules

- `app/`: application bootstrap, providers, route registration, environment configuration, and navigation metadata.
- `layouts/`: device-appropriate application shells and shared page framing. Layouts may differ by device; domain rules must not be duplicated there.
- `components/`: reusable presentation primitives without feature-specific business rules.
- `features/`: user-facing workflows grouped by business capability. Each feature owns its pages, local components, hooks, validation, and orchestration.
- `domain/`: shared business concepts, invariants, and safe client-side domain logic. It must not import React or transport clients.
- `data/`: repository contracts, synthetic fixtures, mock repositories, API adapters, and DTO mapping.
- `hooks/`: genuinely shared hooks and device capability hooks; feature-specific hooks stay inside their feature.
- `lib/`: cross-cutting technical utilities such as HTTP client, formatting, validation primitives, and auth integration.
- `styles/`: design tokens, themes, and global styles.
- `assets/`: owned static visual assets.
- `tests/`: cross-feature test setup and shared fixtures. Feature-specific tests may live beside their feature.

Dependency direction: UI/features consume domain contracts and repository interfaces; data adapters implement those interfaces. Domain code must not depend on UI, React, or HTTP. Features must not reach into another feature's private files; expose intentional public exports or shared domain contracts instead.

## 5. Feature module convention

A feature should contain only folders it actually needs. Example:

```text
features/inventory/items/
├── components/
├── pages/
├── hooks/
├── services/
├── schemas/
├── utils/
├── __tests__/
└── index.js
```

- `pages/`: route-level screens.
- `components/`: feature-specific presentation.
- `hooks/`: feature state and interactions.
- `services/`: feature use-case orchestration; no direct component-level transport calls.
- `schemas/`: input and payload validation.
- `utils/`: feature-local helpers.
- `__tests__/`: tests close to the behavior.
- `index.js`: intentional public exports only.

Avoid creating placeholder files or abstraction layers without a concrete use.

## 6. Multi-device experience

Desktop, tablet, and mobile are first-class experiences. Their information hierarchy and interaction patterns are designed intentionally for each context. Shared business logic and domain data can be reused while navigation, density, page composition, and task flow adapt to the device. See [Responsive Guidelines](./frontend-responsive-guidelines.md).

## 7. Data-source strategy

Screens consume repository contracts, not mock fixtures or HTTP calls directly. Mock and API adapters implement the same verified contract. See [Data Integration](./frontend-data-integration.md).

## 8. Backend and security guardrails

- Backend authorization and tenant isolation remain authoritative.
- Client-side route guards and hidden menu items are usability controls, not security boundaries.
- Tenant context is derived from the authenticated backend principal; never trust a client-supplied tenant identifier as authorization.
- Tenant Owner does not automatically receive inventory-posting rights.
- Do not fabricate authentication, MFA, platform administration, support-grant, or tenant lifecycle behavior.
- Verify each endpoint's method, path, DTO, permission, pagination, error contract, idempotency, and concurrency semantics before wiring it.
- Do not silently interpret backend `LocalDateTime` scheduling fields as UTC instants.
- Do not use binary floating-point for inventory quantity arithmetic where decimal-safe handling is required.

## 9. Quality and audit requirements

Every implementation slice must:
- pass `npm run lint` and `npm run build`;
- include tests for changed business behavior and important state transitions;
- review desktop, tablet, and mobile behavior;
- cover loading, error, empty, populated, and unavailable states where applicable;
- check keyboard access, visible focus, semantic controls, and touch targets;
- keep mock data behind repository adapters;
- inspect imports and references before moving or deleting files;
- update architecture/navigation docs when the product or code structure changes.

## 10. Migration policy

The current repository contains legacy `pages/`, `components/`, `api/`, and `util/` paths. They are migration sources, not the target architecture. Move one coherent feature at a time:
1. identify current route, UI behavior, API calls, and tests;
2. define its domain and repository boundary;
3. migrate implementation and update imports/routes;
4. verify lint, build, and affected workflows;
5. remove old files only after confirming no remaining references;
6. update this document and navigation map.

Do not perform a broad file move that leaves broken imports or silently drops existing workflows.
