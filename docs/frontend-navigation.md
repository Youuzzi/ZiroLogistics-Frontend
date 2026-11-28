# Frontend Navigation and Route Map

**Status:** Target product information architecture  
**Repository:** `Youuzzi/ZiroLogistics-Frontend`

## Product hierarchy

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

## Route conventions

Use lowercase, plural nouns for resource collections and nested paths for resources that belong to a parent:

| Navigation | Proposed route | Feature owner |
|---|---|---|
| Dashboard | `/dashboard` | `features/dashboard` |
| Warehouses | `/warehouse-management/warehouses` | `features/warehouse-management/warehouses` |
| Locations | `/warehouse-management/locations` | `features/warehouse-management/locations` |
| Items | `/inventory/items` | `features/inventory/items` |
| Categories | `/inventory/categories` | `features/inventory/categories` |
| Stock Overview | `/inventory/stock` | `features/inventory/stock-overview` |
| Stock Adjustments | `/inventory/adjustments` | `features/inventory/stock-adjustments` |
| Receiving | `/inbound/receiving` | `features/inbound/receiving` |
| Putaway | `/inbound/putaway` | `features/inbound/putaway` |
| Orders | `/outbound/orders` | `features/outbound/orders` |
| Picking | `/outbound/picking` | `features/outbound/picking` |
| Packing | `/outbound/packing` | `features/outbound/packing` |
| Shipping | `/outbound/shipping` | `features/outbound/shipping` |
| Transfers | `/operations/transfers` | `features/operations/transfers` |
| Stock Counts | `/operations/stock-counts` | `features/operations/stock-counts` |
| Replenishment | `/operations/replenishment` | `features/operations/replenishment` |
| Reports | `/reports` | `features/reports` |
| Users | `/administration/users` | `features/administration/users` |
| Roles & Permissions | `/administration/roles-permissions` | `features/administration/roles-permissions` |
| Tenant Settings | `/administration/tenant-settings` | `features/administration/tenant-settings` |

These are target frontend routes, not claims that corresponding backend endpoints are available. Existing routes remain compatible during migration; redirects or aliases must be explicit and tested.

## Navigation metadata rules

- Keep labels, grouping, icons, route IDs, and breadcrumbs in a centralized app navigation definition.
- Do not duplicate menu definitions separately in desktop, tablet, and mobile components.
- Device layouts may present the same navigation hierarchy differently.
- Visibility metadata is not an authorization decision. Backend permissions remain authoritative.
- Mark unavailable or planned destinations clearly; do not route users into fake working screens.
- Route IDs should be stable even if labels change.
- Deep links and browser refresh must continue to resolve correctly.
