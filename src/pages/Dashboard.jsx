import {
  ArrowRight,
  ArrowDownLeft,
  ArrowUpRight,
  Boxes,
  CircleAlert,
  ClipboardCheck,
  Package,
  PackageCheck,
  Warehouse,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  { label: "Total inventory units", value: "24,860", change: "+4.8%", note: "vs. previous 7 days", icon: Boxes, tone: "cyan" },
  { label: "Active warehouses", value: "04", change: "All online", note: "Across 3 locations", icon: Warehouse, tone: "violet" },
  { label: "Inbound today", value: "128", change: "+12.3%", note: "Units received today", icon: ArrowDownLeft, tone: "blue" },
  { label: "Outbound today", value: "96", change: "On track", note: "Orders fulfilled today", icon: ArrowUpRight, tone: "amber" },
];

const activity = [
  { title: "Receiving completed", detail: "PO-10482 · 24 units accepted", time: "10:42 AM", icon: ArrowDownLeft, tone: "green" },
  { title: "Pick list assigned", detail: "SO-20831 · Zone B / 12 lines", time: "10:18 AM", icon: ClipboardCheck, tone: "blue" },
  { title: "Stock transfer initiated", detail: "WH-A → WH-C · 8 SKUs", time: "09:56 AM", icon: ArrowRight, tone: "violet" },
  { title: "Low stock alert", detail: "SKU-042 · replenishment needed", time: "09:31 AM", icon: CircleAlert, tone: "amber" },
];

const inventory = [
  { name: "Electronics", count: "8,420 units", percent: 78, color: "bg-cyan-500" },
  { name: "Accessories", count: "6,180 units", percent: 61, color: "bg-indigo-500" },
  { name: "Home & living", count: "5,240 units", percent: 47, color: "bg-violet-500" },
  { name: "Other categories", count: "5,020 units", percent: 35, color: "bg-amber-500" },
];

const quickActions = [
  { title: "Receive stock", detail: "Create a receiving record", href: "/inbound", icon: ArrowDownLeft },
  { title: "Fulfill order", detail: "Start outbound processing", href: "/outbound", icon: ArrowUpRight },
  { title: "Transfer inventory", detail: "Move stock between locations", href: "/transfer", icon: ArrowRight },
];

const toneStyles = {
  cyan: "bg-cyan-50 text-cyan-700",
  violet: "bg-violet-50 text-violet-700",
  blue: "bg-blue-50 text-blue-700",
  amber: "bg-amber-50 text-amber-700",
};

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">Good morning, team</h2>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-amber-700">Preview mode</span>
          </div>
          <p className="mt-1.5 text-sm text-slate-500">Here’s what’s happening across your warehouse operations today.</p>
        </div>
        <div className="text-xs text-slate-500">Saturday, November 28 <span className="mx-1.5 text-slate-300">·</span> Demo data</div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, change, note, icon: Icon, tone }) => (
          <article key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/[0.02]">
            <div className="flex items-start justify-between">
              <div className="text-xs font-medium text-slate-500">{label}</div>
              <div className={`rounded-xl p-2.5 ${toneStyles[tone]}`}><Icon size={18} /></div>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-2xl font-bold tracking-tight text-slate-900">{value}</span>
              <span className="text-[11px] font-semibold text-emerald-600">{change}</span>
            </div>
            <p className="mt-1 text-[11px] text-slate-400">{note}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Inventory distribution</h3>
              <p className="mt-1 text-xs text-slate-500">Stock volume by product category</p>
            </div>
            <button type="button" className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600">Last 7 days</button>
          </div>
          <div className="mt-6 space-y-5">
            {inventory.map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-700">{item.name}</span>
                  <span className="text-xs text-slate-500">{item.count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
            <div className="flex items-center gap-2 text-xs text-slate-500"><Package size={15} /> 24,860 total units</div>
            <Link to="/ledger" className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 hover:text-cyan-800">View inventory <ArrowRight size={14} /></Link>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:p-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Recent activity</h3>
              <p className="mt-1 text-xs text-slate-500">Latest warehouse events</p>
            </div>
            <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-500">Today</span>
          </div>
          <div className="mt-5 space-y-4">
            {activity.map(({ title, detail, time, icon: Icon, tone }) => (
              <div key={title} className="flex gap-3">
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${toneStyles[tone]}`}><Icon size={15} /></div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <p className="text-xs font-semibold text-slate-800">{title}</p>
                    <span className="text-[10px] text-slate-400">{time}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500">{detail}</p>
                </div>
              </div>
            ))}
          </div>
          <button type="button" className="mt-5 flex w-full items-center justify-center gap-1.5 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-600 hover:text-cyan-700">View all activity <ArrowRight size={14} /></button>
        </article>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_1.55fr]">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:p-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Quick actions</h3>
              <p className="mt-1 text-xs text-slate-500">Common operations</p>
            </div>
            <PackageCheck size={18} className="text-slate-400" />
          </div>
          <div className="mt-4 space-y-2">
            {quickActions.map(({ title, detail, href, icon: Icon }) => (
              <Link key={title} to={href} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-cyan-200 hover:bg-cyan-50/50">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-600"><Icon size={17} /></span>
                <span className="min-w-0 flex-1"><span className="block text-xs font-semibold text-slate-800">{title}</span><span className="mt-0.5 block text-[11px] text-slate-500">{detail}</span></span>
                <ArrowRight size={15} className="text-slate-400" />
              </Link>
            ))}
          </div>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:p-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Needs attention</h3>
              <p className="mt-1 text-xs text-slate-500">Exceptions requiring follow-up</p>
            </div>
            <CircleAlert size={18} className="text-amber-500" />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-4">
              <p className="text-[11px] font-medium text-amber-800">Low stock</p>
              <p className="mt-1 text-xl font-bold text-slate-900">12 items</p>
              <p className="mt-1 text-[11px] text-amber-700">Below minimum quantity</p>
            </div>
            <div className="rounded-xl border border-rose-100 bg-rose-50/70 p-4">
              <p className="text-[11px] font-medium text-rose-800">Pending putaway</p>
              <p className="mt-1 text-xl font-bold text-slate-900">08 tasks</p>
              <p className="mt-1 text-[11px] text-rose-700">Received stock awaiting location</p>
            </div>
            <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4 sm:col-span-2">
              <p className="text-[11px] font-medium text-blue-800">Cycle count variance review</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">3 counts need confirmation</p>
              <p className="mt-1 text-[11px] text-blue-700">Review before posting adjustments</p>
            </div>
          </div>
        </article>
      </section>
      <p className="text-center text-[10px] text-slate-400">Demo dashboard · synthetic warehouse data for UI preview only</p>
    </div>
  );
}
