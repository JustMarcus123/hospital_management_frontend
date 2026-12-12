
import {
  Search,
  Bell,
  ChevronDown,
  Menu,
  Plus,
} from "lucide-react";
import { useLocation } from "react-router-dom";

export default function EmployeeHeader() {
  const location = useLocation();

  const pageTitles: Record<string, string> = {
    "/employees": "Employee Dashboard",
    "/employees/list": "All Employees",
    "/employees/add": "Add Employee",
    "/employees/departments": "Departments",
    "/employees/attendance": "Attendance Management",
    "/employees/leaves": "Leave Requests",
    "/employees/shifts": "Shift Schedules",
    "/employees/payroll": "Payroll Management",
  };

  const title = pageTitles[location.pathname] || "Employee Management";

  return (
    <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">
      {/* LEFT SECTION */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={21} />
        </button>

        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900">
            {title}
          </h1>

          <p className="hidden text-xs text-slate-400 sm:block">
            CarePoint / Employee Management / {title}
          </p>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-3 sm:gap-5">
        {/* SEARCH */}
        <div className="relative hidden md:block">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search employees..."
            className="h-10 w-56 rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* ADD EMPLOYEE */}
        <button
          type="button"
          className="hidden h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700 sm:flex"
        >
          <Plus size={17} />
          Add employee
        </button>

        {/* NOTIFICATIONS */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50"
        >
          <Bell size={19} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
        </button>

        {/* PROFILE */}
        <button
          type="button"
          className="flex items-center gap-2 border-l border-slate-200 pl-3 sm:pl-5"
        >
          <div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
            HR
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-slate-800">
              HR Manager
            </p>
            <p className="text-xs text-slate-400">
              Human Resources
            </p>
          </div>

          <ChevronDown size={16} className="hidden text-slate-400 sm:block" />
        </button>
      </div>
    </header>
  );
}
