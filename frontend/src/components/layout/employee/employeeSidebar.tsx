
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  CalendarCheck,
  CalendarDays,
  Clock3,
  Wallet,
  UserRound,
  Bell,
  LogOut,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  {
    title: "WORKSPACE",
    links: [
      {
        name: "Overview",
        path: "/employee",
        icon: LayoutDashboard,
        end: true,
      },
      {
        name: "My Tasks",
        path: "/employee/tasks",
        icon: ClipboardList,
      },
      {
        name: "My Schedule",
        path: "/employee/schedule",
        icon: CalendarDays,
      },
    ],
  },
  {
    title: "MY RECORDS",
    links: [
      {
        name: "Attendance",
        path: "/employee/attendance",
        icon: CalendarCheck,
      },
      {
        name: "My Leaves",
        path: "/employee/leaves",
        icon: Clock3,
      },
      {
        name: "My Payroll",
        path: "/employee/payroll",
        icon: Wallet,
      },
    ],
  },
  {
    title: "ACCOUNT",
    links: [
      {
        name: "My Profile",
        path: "/employee/profile",
        icon: UserRound,
      },
      {
        name: "Notifications",
        path: "/employee/notifications",
        icon: Bell,
      },
    ],
  },
];

export default function EmployeeSideBar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm lg:hidden"
        aria-label="Open sidebar"
      >
        <Menu size={20} />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          onClick={closeMobile}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-200 bg-white transition-all duration-300
        ${collapsed ? "w-20" : "w-64"}
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex h-[76px] items-center justify-between border-b border-slate-100 px-5">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <HeartPulse size={23} />
            </div>

            {!collapsed && (
              <div className="min-w-0">
                <h1 className="text-lg font-bold tracking-tight text-slate-900">
                  CarePoint
                </h1>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                  Employee Portal
                </p>
              </div>
            )}
          </div>

          <button
            onClick={() => {
              setCollapsed(!collapsed);
              closeMobile();
            }}
            className="hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 lg:block"
            aria-label="Toggle sidebar"
          >
            {collapsed ? (
              <ChevronRight size={18} />
            ) : (
              <ChevronLeft size={18} />
            )}
          </button>

          <button
            onClick={closeMobile}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={19} />
          </button>
        </div>

        {/* Employee mini profile */}
        {!collapsed && (
          <div className="mx-4 mt-5 rounded-xl border border-blue-100 bg-blue-50/60 p-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white">
                SJ
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-800">
                  Sarah Johnson
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-500">
                  Staff Nurse
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs font-medium text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Active employee
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-6">
          {navigation.map((section) => (
            <div key={section.title}>
              {!collapsed && (
                <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.12em] text-slate-400">
                  {section.title}
                </p>
              )}

              <div className="space-y-1">
                {section.links.map((link) => {
                  const Icon = link.icon;

                  return (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      end={link.end}
                      onClick={closeMobile}
                      title={collapsed ? link.name : undefined}
                      className={({ isActive }) =>
                        `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                          isActive
                            ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20"
                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            size={19}
                            className={`shrink-0 ${
                              isActive
                                ? "text-white"
                                : "text-slate-400 group-hover:text-slate-700"
                            }`}
                          />
                          {!collapsed && <span>{link.name}</span>}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Employee help */}
        {!collapsed && (
          <div className="mx-4 mb-4 rounded-xl bg-slate-50 p-4">
            <div className="flex items-center gap-2">
              <HeartPulse size={17} className="text-blue-600" />
              <p className="text-xs font-semibold text-slate-800">
                Need assistance?
              </p>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Contact your HR department for support with your employee
              account.
            </p>
            <button className="mt-3 text-xs font-semibold text-blue-600 hover:text-blue-700">
              Contact HR
            </button>
          </div>
        )}

        {/* Logout */}
        <div className="border-t border-slate-100 p-3">
          <button
            onClick={() => {
              // Connect your authentication logout function here.
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
            title={collapsed ? "Sign out" : undefined}
          >
            <LogOut size={19} />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
