
import { useMemo, useState, type FormEvent } from "react";
import {
  Activity,
  Baby,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FlaskConical,
  HeartPulse,
  Hospital,
  Microscope,
  MoreHorizontal,
  Plus,
  Search,
  Stethoscope,
  Users,
  X,
} from "lucide-react";

type Department = {
  id: number;
  name: string;
  code: string;
  head: string;
  employees: number;
  location: string;
  status: "Active" | "Inactive";
  color: string;
  icon: typeof Hospital;
};

const initialDepartments: Department[] = [
  {
    id: 1,
    name: "Cardiology",
    code: "CARD-001",
    head: "Dr. Sarah Johnson",
    employees: 28,
    location: "Block A · Floor 2",
    status: "Active",
    color: "bg-rose-50 text-rose-600",
    icon: HeartPulse,
  },
  {
    id: 2,
    name: "Neurology",
    code: "NEUR-002",
    head: "Dr. Michael Chen",
    employees: 18,
    location: "Block A · Floor 3",
    status: "Active",
    color: "bg-violet-50 text-violet-600",
    icon: Activity,
  },
  {
    id: 3,
    name: "Emergency",
    code: "EMER-003",
    head: "Dr. James Wilson",
    employees: 42,
    location: "Block B · Ground Floor",
    status: "Active",
    color: "bg-orange-50 text-orange-600",
    icon: Hospital,
  },
  {
    id: 4,
    name: "Laboratory",
    code: "LAB-004",
    head: "Dr. Emily Davis",
    employees: 21,
    location: "Block C · Floor 1",
    status: "Active",
    color: "bg-cyan-50 text-cyan-600",
    icon: FlaskConical,
  },
  {
    id: 5,
    name: "Radiology",
    code: "RAD-005",
    head: "Dr. Robert Williams",
    employees: 16,
    location: "Block C · Floor 2",
    status: "Active",
    color: "bg-blue-50 text-blue-600",
    icon: Microscope,
  },
  {
    id: 6,
    name: "Pediatrics",
    code: "PED-006",
    head: "Dr. Olivia Martin",
    employees: 24,
    location: "Block B · Floor 3",
    status: "Active",
    color: "bg-pink-50 text-pink-600",
    icon: Baby,
  },
  {
    id: 7,
    name: "Administration",
    code: "ADMIN-007",
    head: "Robert Anderson",
    employees: 14,
    location: "Main Building · Floor 1",
    status: "Active",
    color: "bg-amber-50 text-amber-600",
    icon: Building2,
  },
  {
    id: 8,
    name: "Pharmacy",
    code: "PHAR-008",
    head: "Dr. Daniel Thomas",
    employees: 12,
    location: "Block B · Ground Floor",
    status: "Inactive",
    color: "bg-emerald-50 text-emerald-600",
    icon: Stethoscope,
  },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

export default function Departments() {
  const [departments, setDepartments] =
    useState<Department[]>(initialDepartments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [newDepartment, setNewDepartment] = useState({
    name: "",
    code: "",
    head: "",
    location: "",
  });

  const filteredDepartments = useMemo(() => {
    return departments.filter((department) => {
      const matchesSearch =
        department.name.toLowerCase().includes(search.toLowerCase()) ||
        department.code.toLowerCase().includes(search.toLowerCase()) ||
        department.head.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || department.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [departments, search, statusFilter]);

  const activeCount = departments.filter(
    (department) => department.status === "Active"
  ).length;

  const totalEmployees = departments.reduce(
    (total, department) => total + department.employees,
    0
  );

  const handleAddDepartment = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const department: Department = {
      id: Date.now(),
      name: newDepartment.name,
      code: newDepartment.code.toUpperCase(),
      head: newDepartment.head,
      employees: 0,
      location: newDepartment.location,
      status: "Active",
      color: "bg-indigo-50 text-indigo-600",
      icon: Hospital,
    };

    setDepartments((previous) => [department, ...previous]);
    setNewDepartment({ name: "", code: "", head: "", location: "" });
    setShowModal(false);
  };

  const toggleStatus = (id: number) => {
    setDepartments((previous) =>
      previous.map((department) =>
        department.id === id
          ? {
              ...department,
              status:
                department.status === "Active" ? "Inactive" : "Active",
            }
          : department
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            Employee Management <span>/</span>
            <span className="text-slate-700">Departments</span>
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Departments
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage hospital departments, team structures, and department heads.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Department
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Departments"
          value={departments.length}
          subtitle="Across the hospital"
          icon={Building2}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Active Departments"
          value={activeCount}
          subtitle="Currently operational"
          icon={CheckCircle2}
          color="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          title="Total Employees"
          value={totalEmployees}
          subtitle="Assigned to departments"
          icon={Users}
          color="bg-violet-50 text-violet-600"
        />
        <StatCard
          title="Department Structure"
          value="Organized"
          subtitle="Department overview"
          icon={ClipboardList}
          color="bg-amber-50 text-amber-600"
        />
      </div>

      {/* Department overview */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              Department Directory
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View and manage all hospital departments.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search departments..."
                className={`${inputClass} pl-10 sm:w-64`}
              />
            </div>

            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`${inputClass} appearance-none pr-9 sm:w-40`}
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredDepartments.map((department) => {
            const Icon = department.icon;

            return (
              <div
                key={department.id}
                className="group rounded-2xl border border-slate-200 p-5 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className={`rounded-xl p-3 ${department.color}`}>
                    <Icon size={22} />
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        department.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {department.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleStatus(department.id)}
                      title="Toggle department status"
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                      <MoreHorizontal size={19} />
                    </button>
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="text-lg font-semibold text-slate-800">
                    {department.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium tracking-wide text-slate-400">
                    {department.code}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-slate-500">Department Head</span>
                    <span className="text-right font-medium text-slate-700">
                      {department.head}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Employees</span>
                    <span className="font-semibold text-slate-800">
                      {department.employees}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-slate-500">Location</span>
                    <span className="text-right text-slate-600">
                      {department.location}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Users size={15} />
                    {department.employees} team members
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleStatus(department.id)}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                  >
                    {department.status === "Active"
                      ? "Deactivate"
                      : "Activate"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredDepartments.length === 0 && (
          <div className="py-16 text-center">
            <Building2 className="mx-auto text-slate-300" size={35} />
            <h3 className="mt-3 font-semibold text-slate-700">
              No departments found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or filter.
            </p>
          </div>
        )}
      </div>

      {/* Add Department Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Add Department
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter the new department details.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleAddDepartment} className="space-y-4 p-6">
              <div>
                <label className="text-sm font-medium text-slate-700">
                  Department Name *
                </label>
                <input
                  required
                  value={newDepartment.name}
                  onChange={(e) =>
                    setNewDepartment({
                      ...newDepartment,
                      name: e.target.value,
                    })
                  }
                  placeholder="e.g. Oncology"
                  className={`${inputClass} mt-2`}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Department Code *
                </label>
                <input
                  required
                  value={newDepartment.code}
                  onChange={(e) =>
                    setNewDepartment({
                      ...newDepartment,
                      code: e.target.value,
                    })
                  }
                  placeholder="e.g. ONCO-009"
                  className={`${inputClass} mt-2`}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Department Head *
                </label>
                <input
                  required
                  value={newDepartment.head}
                  onChange={(e) =>
                    setNewDepartment({
                      ...newDepartment,
                      head: e.target.value,
                    })
                  }
                  placeholder="Enter department head"
                  className={`${inputClass} mt-2`}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Location
                </label>
                <input
                  value={newDepartment.location}
                  onChange={(e) =>
                    setNewDepartment({
                      ...newDepartment,
                      location: e.target.value,
                    })
                  }
                  placeholder="e.g. Block A · Floor 2"
                  className={`${inputClass} mt-2`}
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Plus size={16} />
                  Create Department
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
}: {
  title: string;
  value: string | number;
  subtitle: string;
  icon: typeof Users;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-400">{subtitle}</p>
    </div>
  );
}
