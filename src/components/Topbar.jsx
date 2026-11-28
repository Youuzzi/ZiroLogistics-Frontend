import { Menu, ChevronDown, Search, HelpCircle } from "lucide-react";
import { useLocation } from "react-router-dom";

const pageNames = {
  "/dashboard": "Overview",
  "/warehouses": "Warehouses",
  "/items": "Item master",
  "/inbound": "Receiving",
  "/outbound": "Outbound",
  "/transfer": "Stock transfer",
  "/ledger": "Inventory ledger",
};

export default function Topbar({ onMenuClick }) {
  const location = useLocation();
  const pageName = pageNames[location.pathname] || "Warehouse operations";

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
        >
          <Menu size={19} />
        </button>
        <div className="min-w-0">
          <div className="hidden items-center gap-1.5 text-[11px] text-slate-400 sm:flex">
            <span>Workspace</span><span>/</span><span className="text-slate-600">{pageName}</span>
          </div>
          <h1 className="truncate text-sm font-semibold text-slate-900 sm:mt-1 sm:text-base">{pageName}</h1>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <div className="hidden h-9 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-400 md:flex">
          <Search size={14} />
          <span>Search workspace</span>
          <kbd className="ml-4 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px]">⌘ K</kbd>
        </div>
        <button type="button" aria-label="Help (preview)" className="rounded-lg p-2 text-slate-500 hover:bg-slate-50">
          <HelpCircle size={18} />
        </button>
        <button type="button" className="flex items-center gap-2 rounded-lg border border-slate-200 px-2 py-1.5 hover:bg-slate-50 sm:px-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white">D</span>
          <span className="hidden text-xs font-medium text-slate-700 sm:block">Demo tenant</span>
          <ChevronDown size={14} className="text-slate-400" />
        </button>
      </div>
    </header>
  );
}
