
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  Bell,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
  Menu,
  CalendarDays,
} from "lucide-react";

const pageTitles: Record<string, string> = {
  "/employee": "My Dashboard",
  "/employee/tasks": "My Tasks",
  "/employee/schedule": "My Schedule",
  "/employee/attendance": "My Attendance",
  "/employee/leaves": "My Leaves",
  "/employee/payroll": "My Payroll",
  "/employee/profile": "My Profile",
  "/employee/notifications": "Notifications",
};

export default function EmployeeHeader() {
  const location = useLocation();
  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState("");

  const pageTitle = pageTitles[location.pathname] || "Employee Portal";

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-[76px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Page title */}
        <div className="min-w-0 pl-12 lg:pl-0">
          <div className="flex items-center gap-2">
            <CalendarDays size={16} className="text-blue-600" />
            <span className="text-xs font-medium text-slate-400">
              Employee Portal
            </span>
          </div>
          <h2 className="mt-1 truncate text-lg font-bold text-slate-900">
            {pageTitle}
          </h2>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Search */}
          <div className="relative hidden md:block">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-52 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50 lg:w-64"
            />
          </div>

          {/* Notifications */}
          <button
            onClick={() => navigate("/employee/notifications")}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-blue-600"
            aria-label="Notifications"
          >
            <Bell size={19} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
          </button>

          {/* Profile dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50 sm:gap-3"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-xs font-bold text-white">
                SJ
              </div>

              <div className="hidden text-left sm:block">
                <p className="text-sm font-semibold text-slate-800">
                  Sarah Johnson
                </p>
                <p className="text-xs text-slate-400">Staff Nurse</p>
              </div>

              <ChevronDown
                size={16}
                className="hidden text-slate-400 sm:block"
              />
            </button>

            {profileOpen && (
              <>
                <button
                  aria-label="Close profile menu"
                  className="fixed inset-0 z-40 cursor-default"
                  onClick={() => setProfileOpen(false)}
                />

                <div className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                  <div className="border-b border-slate-100 px-3 py-3">
                    <p className="text-sm font-semibold text-slate-900">
                      Sarah Johnson
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      sarah.j@carepoint.com
                    </p>
                    <span className="mt-2 inline-flex rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700">
                      Active employee
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      navigate("/employee/profile");
                      setProfileOpen(false);
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                  >
                    <UserRound size={17} />
                    My profile
                  </button>

                  <button
                    onClick={() => {
                      navigate("/employee/notifications");
                      setProfileOpen(false);
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                  >
                    <Settings size={17} />
                    Notifications
                  </button>

                  <div className="my-1 border-t border-slate-100" />

                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      // Connect your authentication logout function here.
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-rose-600 hover:bg-rose-50"
                  >
                    <LogOut size={17} />
                    Sign out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
