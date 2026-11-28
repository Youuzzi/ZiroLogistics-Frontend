import { NavLink } from "react-router-dom";
import { Activity, Boxes, X, Warehouse } from "lucide-react";
import logo from "../../assets/Vertical.png";
import { navigationGroups } from "../../app/navigation/navigationConfig";

export default function Sidebar({ mobileOpen = false, onNavigate = () => {} }) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0
      ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div className="flex h-[76px] items-center justify-between border-b border-slate-100 px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 p-1.5">
            <img src={logo} alt="ZiroLogistics" className="h-full w-full object-contain" />
          </div>
          <div>
            <p className="text-[15px] font-bold tracking-tight text-slate-900">ZiroLogistics</p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Warehouse platform</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onNavigate}
          aria-label="Close menu"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
        >
          <X size={18} />
        </button>
      </div>

      <div className="px-5 pt-5">
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-100 text-cyan-700">
              <Warehouse size={16} />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-800">Demo warehouse</p>
              <p className="mt-0.5 text-[10px] text-slate-500">Workspace preview</p>
            </div>
            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-4 py-6" aria-label="Main navigation">
        {navigationGroups.map((group) => (
          <section key={group.id}>
            <h2 className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
              {group.label}
            </h2>
            <div className="space-y-1">
              {group.items.map(({ id, label, path, icon: Icon, status }) => {
                const available = status === "available" && Boolean(path);
                const itemClass = "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium transition-colors";
                return available ? (
                  <NavLink
                    key={id}
                    to={path}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      `${itemClass} ${isActive
                        ? "bg-cyan-50 text-cyan-800 ring-1 ring-cyan-100"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`
                    }
                  >
                    <Icon size={17} strokeWidth={1.8} className="shrink-0 opacity-80" />
                    <span>{label}</span>
                    {id === "dashboard-home" && <Activity size={13} className="ml-auto text-cyan-600" />}
                  </NavLink>
                ) : (
                  <div
                    key={id}
                    aria-disabled="true"
                    title="Planned — not available in this preview"
                    className={`${itemClass} cursor-not-allowed text-slate-400`}
                  >
                    <Icon size={17} strokeWidth={1.8} className="shrink-0 opacity-60" />
                    <span>{label}</span>
                    <span className="ml-auto text-[9px] font-semibold uppercase tracking-wide text-slate-300">Soon</span>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </nav>

      <div className="border-t border-slate-100 p-4">
        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">ZH</div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-slate-800">Workspace preview</p>
            <p className="truncate text-[10px] text-slate-500">Demo session · no live identity</p>
          </div>
          <Boxes size={16} className="text-slate-400" />
        </div>
        <p className="px-2 pt-2 text-[10px] leading-4 text-slate-400">Frontend preview · synthetic data</p>
      </div>
    </aside>
  );
}
