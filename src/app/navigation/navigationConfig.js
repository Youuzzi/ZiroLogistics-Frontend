import {
  Activity,
  ArrowDownToLine,
  ArrowLeftRight,
  ArrowUpFromLine,
  Boxes,
  ClipboardList,
  LayoutDashboard,
  Package,
  ShieldCheck,
  Warehouse,
  ChartNoAxesCombined,
  ClipboardCheck,
  Users,
  MapPin,
  Tags,
  Settings,
  Truck,
  ScanLine,
  PackageCheck,
  RefreshCw,
} from "lucide-react";

// Product navigation is centralized here. "planned" entries are intentionally
// non-interactive until their screens and backend contracts are ready.
export const navigationGroups = [
  {
    id: "dashboard",
    label: "Dashboard",
    items: [
      { id: "dashboard-home", label: "Dashboard", path: "/dashboard", icon: LayoutDashboard, status: "available" },
    ],
  },
  {
    id: "warehouse-management",
    label: "Warehouse Management",
    items: [
      { id: "warehouses", label: "Warehouses", path: "/warehouses", icon: Warehouse, status: "available" },
      { id: "locations", label: "Locations", path: null, icon: MapPin, status: "planned" },
    ],
  },
  {
    id: "inventory",
    label: "Inventory",
    items: [
      { id: "items", label: "Items", path: "/items", icon: Package, status: "available" },
      { id: "categories", label: "Categories", path: null, icon: Tags, status: "planned" },
      { id: "stock-overview", label: "Stock Overview", path: "/ledger", icon: Boxes, status: "available" },
      { id: "stock-adjustments", label: "Stock Adjustments", path: null, icon: ClipboardCheck, status: "planned" },
    ],
  },
  {
    id: "inbound",
    label: "Inbound",
    items: [
      { id: "receiving", label: "Receiving", path: "/inbound", icon: ArrowDownToLine, status: "available" },
      { id: "putaway", label: "Putaway", path: null, icon: ScanLine, status: "planned" },
    ],
  },
  {
    id: "outbound",
    label: "Outbound",
    items: [
      { id: "orders", label: "Orders", path: "/outbound", icon: ClipboardList, status: "available" },
      { id: "picking", label: "Picking", path: null, icon: Package, status: "planned" },
      { id: "packing", label: "Packing", path: null, icon: PackageCheck, status: "planned" },
      { id: "shipping", label: "Shipping", path: null, icon: Truck, status: "planned" },
    ],
  },
  {
    id: "operations",
    label: "Operations",
    items: [
      { id: "transfers", label: "Transfers", path: "/transfer", icon: ArrowLeftRight, status: "available" },
      { id: "stock-counts", label: "Stock Counts", path: null, icon: ClipboardCheck, status: "planned" },
      { id: "replenishment", label: "Replenishment", path: null, icon: RefreshCw, status: "planned" },
    ],
  },
  {
    id: "reports",
    label: "Reports",
    items: [
      { id: "reports-home", label: "Reports", path: null, icon: ChartNoAxesCombined, status: "planned" },
    ],
  },
  {
    id: "administration",
    label: "Administration",
    items: [
      { id: "users", label: "Users", path: null, icon: Users, status: "planned" },
      { id: "roles-permissions", label: "Roles & Permissions", path: null, icon: ShieldCheck, status: "planned" },
      { id: "tenant-settings", label: "Tenant Settings", path: null, icon: Settings, status: "planned" },
    ],
  },
];

export const isNavigationItemAvailable = (item) =>
  item.status === "available" && Boolean(item.path);
