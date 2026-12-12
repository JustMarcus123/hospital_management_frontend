
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  SlidersHorizontal,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  Users,
  UserCheck,
  UserX,
  Clock,
  ChevronLeft,
  ChevronRight,
  Download,
} from "lucide-react";

const employees = [
  { id: "EMP001", name: "Dr. Michael Anderson", email: "michael@carepoint.com", phone: "+91 98765 43210", department: "Medical", designation: "Cardiologist", joined: "12 Jan 2024", status: "Active", initials: "MA", color: "bg-blue-100 text-blue-700" },
  { id: "EMP002", name: "Sarah Johnson", email: "sarah@carepoint.com", phone: "+91 98765 43211", department: "Nursing", designation: "Senior Nurse", joined: "08 Mar 2023", status: "Active", initials: "SJ", color: "bg-pink-100 text-pink-700" },
  { id: "EMP003", name: "David Wilson", email: "david@carepoint.com", phone: "+91 98765 43212", department: "Laboratory", designation: "Lab Technician", joined: "21 Jun 2024", status: "On Leave", initials: "DW", color: "bg-indigo-100 text-indigo-700" },
  { id: "EMP004", name: "Emily Brown", email: "emily@carepoint.com", phone: "+91 98765 43213", department: "Administration", designation: "Receptionist", joined: "15 Sep 2023", status: "Active", initials: "EB", color: "bg-violet-100 text-violet-700" },
  { id: "EMP005", name: "Robert Miller", email: "robert@carepoint.com", phone: "+91 98765 43214", department: "Pharmacy", designation: "Pharmacist", joined: "04 Feb 2025", status: "Active", initials: "RM", color: "bg-amber-100 text-amber-700" },
  { id: "EMP006", name: "Olivia Martin", email: "olivia@carepoint.com", phone: "+91 98765 43215", department: "Nursing", designation: "Staff Nurse", joined: "19 Apr 2024", status: "Inactive", initials: "OM", color: "bg-rose-100 text-rose-700" },
  { id: "EMP007", name: "James Thompson", email: "james@carepoint.com", phone: "+91 98765 43216", department: "Finance", designation: "Accountant", joined: "11 Nov 2022", status: "Active", initials: "JT", color: "bg-emerald-100 text-emerald-700" },
  { id: "EMP008", name: "Jessica Taylor", email: "jessica@carepoint.com", phone: "+91 98765 43217", department: "Medical", designation: "General Physician", joined: "25 Aug 2024", status: "Active", initials: "JT", color: "bg-cyan-100 text-cyan-700" },
];

const departments = [
  "All Departments",
  "Medical",
  "Nursing",
  "Laboratory",
  "Administration",
  "Pharmacy",
  "Finance",
];

const statusStyles: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700",
  "On Leave": "bg-amber-50 text-amber-700",
  Inactive: "bg-slate-100 text-slate-500",
};

export default function EmployeeList() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [status, setStatus] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch =
        employee.name.toLowerCase().includes(search.toLowerCase()) ||
        employee.id.toLowerCase().includes(search.toLowerCase()) ||
        employee.email.toLowerCase().includes(search.toLowerCase());

      const matchesDepartment =
        department === "All Departments" ||
        employee.department === department;

      const matchesStatus =
        status === "All" || employee.status === status;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [search, department, status]);

  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(filteredEmployees.length / pageSize));
  const visibleEmployees = filteredEmployees.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const activeCount = employees.filter((e) => e.status === "Active").length;
  const leaveCount = employees.filter((e) => e.status === "On Leave").length;
  const inactiveCount = employees.filter((e) => e.status === "Inactive").length;

  return (
    <div className="space-y-7">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Employees
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage your hospital workforce and employee information.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 shadow-sm hover:bg-slate-50">
            <Download size={16} />
            Export
          </button>

          <button
            onClick={() => window.location.assign("/employees/add")}
            className="flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={17} />
            Add Employee
          </button>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Employees", value: employees.length, icon: Users, color: "bg-blue-50 text-blue-600" },
          { label: "Active Employees", value: activeCount, icon: UserCheck, color: "bg-emerald-50 text-emerald-600" },
          { label: "On Leave", value: leaveCount, icon: Clock, color: "bg-amber-50 text-amber-600" },
          { label: "Inactive", value: inactiveCount, icon: UserX, color: "bg-slate-100 text-slate-500" },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className={`grid h-11 w-11 place-items-center rounded-xl ${stat.color}`}>
                  <Icon size={21} />
                </div>
                <MoreHorizontal size={19} className="text-slate-400" />
              </div>
              <p className="mt-4 text-sm font-medium text-slate-500">{stat.label}</p>
              <h3 className="mt-1 text-3xl font-bold text-slate-900">{stat.value}</h3>
            </div>
          );
        })}
      </div>

      {/* EMPLOYEE TABLE */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* FILTER TOOLBAR */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h3 className="font-bold text-slate-900">Employee Directory</h3>
            <p className="mt-1 text-xs text-slate-500">
              View and manage all registered employees.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search name, ID or email..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 sm:w-64"
              />
            </div>

            <select
              value={department}
              onChange={(e) => {
                setDepartment(e.target.value);
                setCurrentPage(1);
              }}
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              {departments.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70">
                {["Employee", "Employee ID", "Department", "Designation", "Joined Date", "Status", ""].map((heading) => (
                  <th key={heading} className="px-5 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {visibleEmployees.map((employee) => (
                <tr key={employee.id} className="transition hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-bold ${employee.color}`}>
                        {employee.initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{employee.name}</p>
                        <p className="mt-0.5 text-xs text-slate-400">{employee.email}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-xs font-semibold text-slate-500">
                    {employee.id}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {employee.department}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {employee.designation}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-500">
                    {employee.joined}
                  </td>

                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${statusStyles[employee.status]}`}>
                      {employee.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button title="View employee" className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600">
                        <Eye size={17} />
                      </button>
                      <button title="Edit employee" className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600">
                        <Pencil size={16} />
                      </button>
                      <button title="More actions" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                        <MoreHorizontal size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {visibleEmployees.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <Users size={30} className="mx-auto text-slate-300" />
                    <p className="mt-3 text-sm font-semibold text-slate-700">No employees found</p>
                    <p className="mt-1 text-xs text-slate-400">Try changing your search or filters.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-800">
              {filteredEmployees.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}
              {" - "}
              {Math.min(currentPage * pageSize, filteredEmployees.length)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-800">{filteredEmployees.length}</span>{" "}
            employees
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-2 text-xs font-semibold text-slate-600">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
