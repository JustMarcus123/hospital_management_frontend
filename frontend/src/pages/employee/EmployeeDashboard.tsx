
import {
  Users,
  UserCheck,
  UserMinus,
  UserPlus,
  CalendarDays,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  BriefcaseBusiness,
  CalendarCheck,
  CircleAlert,
  Plus,
  ChevronRight,
  TrendingUp,
  Wallet,
} from "lucide-react";

const stats = [
  {
    title: "Total Employees",
    value: "248",
    change: "+12 this month",
    trend: "up",
    icon: Users,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    title: "Present Today",
    value: "216",
    change: "87.1% attendance",
    trend: "up",
    icon: UserCheck,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    title: "On Leave",
    value: "18",
    change: "6 pending requests",
    trend: "down",
    icon: UserMinus,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    title: "Open Positions",
    value: "14",
    change: "5 departments hiring",
    trend: "up",
    icon: BriefcaseBusiness,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
  },
];

const departments = [
  { name: "Medical", employees: 86, percentage: 35, color: "bg-blue-600" },
  { name: "Nursing", employees: 72, percentage: 29, color: "bg-emerald-500" },
  { name: "Administration", employees: 34, percentage: 14, color: "bg-violet-500" },
  { name: "Laboratory", employees: 28, percentage: 11, color: "bg-amber-500" },
  { name: "Pharmacy", employees: 18, percentage: 7, color: "bg-pink-500" },
  { name: "Other", employees: 10, percentage: 4, color: "bg-slate-400" },
];

const attendance = [
  { day: "Mon", present: 91, absent: 9 },
  { day: "Tue", present: 88, absent: 12 },
  { day: "Wed", present: 94, absent: 6 },
  { day: "Thu", present: 86, absent: 14 },
  { day: "Fri", present: 92, absent: 8 },
  { day: "Sat", present: 78, absent: 22 },
  { day: "Sun", present: 65, absent: 35 },
];

const leaveRequests = [
  {
    name: "Sarah Johnson",
    role: "Staff Nurse",
    department: "Nursing",
    type: "Annual Leave",
    dates: "12 – 14 Dec",
    initials: "SJ",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "David Wilson",
    role: "Lab Technician",
    department: "Laboratory",
    type: "Sick Leave",
    dates: "13 – 15 Dec",
    initials: "DW",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Emily Brown",
    role: "Receptionist",
    department: "Administration",
    type: "Personal Leave",
    dates: "16 Dec",
    initials: "EB",
    color: "bg-violet-100 text-violet-700",
  },
];

const recentEmployees = [
  {
    name: "Michael Anderson",
    role: "Cardiologist",
    department: "Medical",
    date: "10 Dec 2026",
    initials: "MA",
    color: "bg-blue-100 text-blue-700",
    status: "Active",
  },
  {
    name: "Jessica Taylor",
    role: "Registered Nurse",
    department: "Nursing",
    date: "09 Dec 2026",
    initials: "JT",
    color: "bg-pink-100 text-pink-700",
    status: "Active",
  },
  {
    name: "Robert Miller",
    role: "Pharmacist",
    department: "Pharmacy",
    date: "08 Dec 2026",
    initials: "RM",
    color: "bg-amber-100 text-amber-700",
    status: "Active",
  },
];

const birthdays = [
  {
    name: "Olivia Martin",
    role: "Senior Nurse",
    date: "Today",
    initials: "OM",
  },
  {
    name: "James Thompson",
    role: "Accountant",
    date: "Tomorrow",
    initials: "JT",
  },
];

export default function EmployeeDashboard() {
  return (
    <div className="space-y-7">

      {/* PAGE INTRO */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Workforce Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor your hospital workforce, attendance and employee activities.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50">
            <CalendarDays size={16} />
            December 2026
          </button>

          <button className="flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
            <Plus size={17} />
            Add Employee
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className={`grid h-11 w-11 place-items-center rounded-xl ${stat.iconBg}`}>
                  <Icon size={21} className={stat.iconColor} />
                </div>

                <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50">
                  <MoreHorizontal size={19} />
                </button>
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <div className="mt-1 flex flex-wrap items-end justify-between gap-2">
                <h3 className="text-3xl font-bold tracking-tight text-slate-900">
                  {stat.value}
                </h3>

                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                  {stat.trend === "up" ? (
                    <ArrowUpRight size={14} />
                  ) : (
                    <ArrowDownRight size={14} />
                  )}
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ATTENDANCE + DEPARTMENT DISTRIBUTION */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* ATTENDANCE CHART */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-bold text-slate-900">
                Attendance Overview
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Weekly employee attendance statistics
              </p>
            </div>

            <button className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">
              This week
            </button>
          </div>

          <div className="mt-7 flex items-center gap-5">
            <div>
              <p className="text-xs text-slate-500">Average attendance</p>
              <h3 className="mt-1 text-3xl font-bold text-slate-900">
                87.7%
              </h3>
              <p className="mt-1 flex items-center gap-1 text-xs font-medium text-emerald-600">
                <TrendingUp size={14} />
                3.2% from last week
              </p>
            </div>

            <div className="ml-auto flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                <span className="text-xs text-slate-500">Present</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                <span className="text-xs text-slate-500">Absent</span>
              </div>
            </div>
          </div>

          {/* BAR CHART */}
          <div className="mt-8 flex h-48 items-end justify-between gap-3 border-b border-slate-100 pb-2">
            {attendance.map((item) => (
              <div
                key={item.day}
                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
              >
                <div className="flex h-full w-full max-w-10 flex-col justify-end overflow-hidden rounded-t-lg bg-slate-100">
                  <div
                    className="w-full rounded-t-lg bg-blue-600 transition-all"
                    style={{ height: `${item.present}%` }}
                    title={`${item.present}% present`}
                  />
                </div>

                <span className="text-xs font-medium text-slate-400">
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* DEPARTMENT DISTRIBUTION */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900">
                Department Overview
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Employee distribution
              </p>
            </div>

            <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50">
              <MoreHorizontal size={19} />
            </button>
          </div>

          <div className="mt-7 flex items-center gap-5">
            <div className="grid h-28 w-28 shrink-0 place-items-center rounded-full"
              style={{
                background:
                  "conic-gradient(#2563eb 0% 35%, #10b981 35% 64%, #8b5cf6 64% 78%, #f59e0b 78% 89%, #ec4899 89% 96%, #94a3b8 96% 100%)",
              }}
            >
              <div className="grid h-[78px] w-[78px] place-items-center rounded-full bg-white">
                <div className="text-center">
                  <p className="text-xl font-bold text-slate-900">248</p>
                  <p className="text-[9px] text-slate-400">Employees</p>
                </div>
              </div>
            </div>

            <div className="min-w-0 flex-1 space-y-2.5">
              {departments.slice(0, 4).map((department) => (
                <div key={department.name} className="flex items-center gap-2">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${department.color}`} />
                  <span className="min-w-0 flex-1 truncate text-xs text-slate-500">
                    {department.name}
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    {department.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {departments.map((department) => (
              <div key={department.name}>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-medium text-slate-600">
                    {department.name}
                  </span>
                  <span className="text-slate-400">
                    {department.employees} employees
                  </span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${department.color}`}
                    style={{ width: `${department.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LEAVE REQUESTS + QUICK ACTIONS */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* LEAVE REQUESTS */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h3 className="font-bold text-slate-900">
                Pending Leave Requests
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Review employee leave applications
              </p>
            </div>

            <button className="text-xs font-semibold text-blue-600 hover:text-blue-700">
              View all
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {leaveRequests.map((request) => (
              <div
                key={request.name}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3">
                  <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-bold ${request.color}`}>
                    {request.initials}
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {request.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {request.role} · {request.department}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div>
                    <p className="text-xs font-semibold text-slate-700">
                      {request.type}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {request.dates}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">
                      Review
                    </button>
                    <button className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100">
                      Approve
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-bold text-slate-900">Quick Actions</h3>
          <p className="mt-1 text-xs text-slate-500">
            Common workforce operations
          </p>

          <div className="mt-6 space-y-3">
            {[
              {
                label: "Register employee",
                description: "Add a new staff member",
                icon: UserPlus,
                color: "bg-blue-50 text-blue-600",
              },
              {
                label: "Mark attendance",
                description: "Manage daily attendance",
                icon: CalendarCheck,
                color: "bg-emerald-50 text-emerald-600",
              },
              {
                label: "Review leave requests",
                description: "Approve or reject requests",
                icon: CalendarDays,
                color: "bg-amber-50 text-amber-600",
              },
              {
                label: "Manage payroll",
                description: "View employee salaries",
                icon: Wallet,
                color: "bg-violet-50 text-violet-600",
              },
            ].map((action) => {
              const Icon = action.icon;

              return (
                <button
                  key={action.label}
                  className="flex w-full items-center gap-3 rounded-xl border border-slate-100 p-3 text-left transition hover:border-blue-100 hover:bg-blue-50/40"
                >
                  <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${action.color}`}>
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-800">
                      {action.label}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {action.description}
                    </p>
                  </div>

                  <ChevronRight size={17} className="text-slate-400" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* RECENT EMPLOYEES + BIRTHDAYS */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* RECENT EMPLOYEES */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h3 className="font-bold text-slate-900">
                Recently Added Employees
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Latest staff registrations
              </p>
            </div>

            <button className="text-xs font-semibold text-blue-600 hover:text-blue-700">
              View employees
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70">
                  <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Employee
                  </th>
                  <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Department
                  </th>
                  <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Joined Date
                  </th>
                  <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {recentEmployees.map((employee) => (
                  <tr key={employee.name} className="transition hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`grid h-9 w-9 place-items-center rounded-full text-xs font-bold ${employee.color}`}>
                          {employee.initials}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {employee.name}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-400">
                            {employee.role}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-500">
                      {employee.department}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-500">
                      {employee.date}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                        {employee.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* BIRTHDAYS */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900">
                Upcoming Birthdays
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Celebrate your team
              </p>
            </div>

            <span className="text-xl">🎂</span>
          </div>

          <div className="mt-6 space-y-5">
            {birthdays.map((person) => (
              <div key={person.name} className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-pink-50 text-xs font-bold text-pink-700">
                  {person.initials}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-800">
                    {person.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {person.role}
                  </p>
                </div>

                <span className="rounded-lg bg-pink-50 px-2.5 py-1 text-[10px] font-semibold text-pink-600">
                  {person.date}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-blue-50 p-4">
            <div className="flex items-center gap-2 text-blue-700">
              <CircleAlert size={16} />
              <p className="text-xs font-bold">HR Reminder</p>
            </div>
            <p className="mt-2 text-xs leading-5 text-blue-700/80">
              Review pending leave requests and finalize next week's shift schedules.
            </p>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400">
        <p>CarePoint Hospital Management System</p>
        <p>Employee Management Workspace</p>
      </div>
    </div>
  );
}
