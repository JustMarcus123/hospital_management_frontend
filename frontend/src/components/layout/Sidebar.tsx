import { NavLink } from "react-router-dom";
import {
  Activity,
  CalendarDays,
  ChartNoAxesCombined,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  Settings,
  Stethoscope,
  Users,
  UserRound,
  Building2,
} from "lucide-react";
const nav = [
  {
    title: "OVERVIEW",
    items: [{ to: "/admin", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    title: "MANAGEMENT",
    items: [
      { to: "/patients", label: "Patients", icon: Users },
      { to: "/appointments", label: "Appointments", icon: CalendarDays },
      { to: "/doctors", label: "Doctors", icon: Stethoscope },
      { to: "/departments", label: "Departments", icon: Building2 },
      { to: "/userManage", label: "Add Users", icon: Users },
    ],
  },
  {
    title: "FINANCE",
    items: [
      { to: "/billing", label: "Billing & invoices", icon: CreditCard },
      { to: "/reports", label: "Reports", icon: ChartNoAxesCombined },
    ],
  },
];
export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200 bg-white px-4 py-6 lg:flex">
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-white">
          <Activity size={22} />
        </div>
        <div>
          <p className="text-lg font-extrabold tracking-tight text-slate-900">
            CarePoint
          </p>
          <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-slate-400">
            Hospital suite
          </p>
        </div>
      </div>
      <nav className="flex-1 space-y-8">
        {nav.map((group) => (
          <div key={group.title}>
            <p className="mb-3 px-3 text-[10px] font-bold tracking-[.16em] text-slate-400">
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? "bg-blue-50 text-blue-700" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"}`
                  }
                >
                  <item.icon size={18} />
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
      <div className="rounded-2xl bg-slate-50 p-4">
        <div className="mb-2 flex items-center gap-2 text-slate-700">
          <Settings size={16} />
          <span className="text-sm font-semibold">Need help?</span>
        </div>
        <p className="text-xs leading-5 text-slate-500">
          Contact your system administrator for access and support.
        </p>
      </div>
      <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
          MC
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-800">
            Marcus Chongloi
          </p>
          <p className="text-xs text-slate-400">Administrator</p>
        </div>
        <UserRound size={17} className="text-slate-400" />
      </div>
    </aside>
  );
}
