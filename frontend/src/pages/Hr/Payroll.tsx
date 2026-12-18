
import { useMemo, useState } from "react";
import {
  Banknote,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Download,
  Eye,
  FileText,
  IndianRupee,
  Search,
  Users,
  X,
  Wallet,
} from "lucide-react";

type PayrollStatus = "Paid" | "Pending" | "Processing";

type PayrollRecord = {
  id: number;
  employeeId: string;
  name: string;
  initials: string;
  avatarColor: string;
  designation: string;
  department: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  status: PayrollStatus;
  paymentDate: string;
};

const initialPayroll: PayrollRecord[] = [
  {
    id: 1,
    employeeId: "EMP-001",
    name: "Sarah Johnson",
    initials: "SJ",
    avatarColor: "bg-rose-100 text-rose-700",
    designation: "Senior Cardiologist",
    department: "Cardiology",
    basicSalary: 95000,
    allowances: 12000,
    deductions: 8500,
    netSalary: 98500,
    status: "Paid",
    paymentDate: "2026-12-01",
  },
  {
    id: 2,
    employeeId: "EMP-002",
    name: "Michael Chen",
    initials: "MC",
    avatarColor: "bg-blue-100 text-blue-700",
    designation: "Staff Nurse",
    department: "Emergency",
    basicSalary: 42000,
    allowances: 5000,
    deductions: 3200,
    netSalary: 43800,
    status: "Paid",
    paymentDate: "2026-12-01",
  },
  {
    id: 3,
    employeeId: "EMP-003",
    name: "Emily Davis",
    initials: "ED",
    avatarColor: "bg-violet-100 text-violet-700",
    designation: "Lab Technician",
    department: "Laboratory",
    basicSalary: 35000,
    allowances: 4000,
    deductions: 2500,
    netSalary: 36500,
    status: "Pending",
    paymentDate: "2026-12-10",
  },
  {
    id: 4,
    employeeId: "EMP-004",
    name: "James Wilson",
    initials: "JW",
    avatarColor: "bg-emerald-100 text-emerald-700",
    designation: "Emergency Physician",
    department: "Emergency",
    basicSalary: 85000,
    allowances: 10000,
    deductions: 7000,
    netSalary: 88000,
    status: "Processing",
    paymentDate: "2026-12-12",
  },
  {
    id: 5,
    employeeId: "EMP-005",
    name: "Olivia Martin",
    initials: "OM",
    avatarColor: "bg-pink-100 text-pink-700",
    designation: "Pediatrician",
    department: "Pediatrics",
    basicSalary: 78000,
    allowances: 9000,
    deductions: 6500,
    netSalary: 80500,
    status: "Paid",
    paymentDate: "2026-12-01",
  },
  {
    id: 6,
    employeeId: "EMP-006",
    name: "Daniel Thomas",
    initials: "DT",
    avatarColor: "bg-cyan-100 text-cyan-700",
    designation: "Pharmacist",
    department: "Pharmacy",
    basicSalary: 38000,
    allowances: 4500,
    deductions: 2800,
    netSalary: 39700,
    status: "Pending",
    paymentDate: "2026-12-10",
  },
  {
    id: 7,
    employeeId: "EMP-007",
    name: "Robert Williams",
    initials: "RW",
    avatarColor: "bg-amber-100 text-amber-700",
    designation: "Radiologist",
    department: "Radiology",
    basicSalary: 72000,
    allowances: 8500,
    deductions: 6000,
    netSalary: 74500,
    status: "Paid",
    paymentDate: "2026-12-01",
  },
];

const statusStyles: Record<PayrollStatus, string> = {
  Paid: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Processing: "bg-blue-50 text-blue-700",
};

const inputClass =
  "rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

const currency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function Payroll() {
  const [records, setRecords] = useState(initialPayroll);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [selectedRecord, setSelectedRecord] =
    useState<PayrollRecord | null>(null);
  const [payrollMonth, setPayrollMonth] = useState("2026-12");

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesSearch =
        record.name.toLowerCase().includes(search.toLowerCase()) ||
        record.employeeId.toLowerCase().includes(search.toLowerCase());

      const matchesDepartment =
        departmentFilter === "All Departments" ||
        record.department === departmentFilter;

      const matchesStatus =
        statusFilter === "All Status" || record.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [records, search, departmentFilter, statusFilter]);

  const totalPayroll = records.reduce(
    (sum, record) => sum + record.netSalary,
    0
  );

  const paidAmount = records
    .filter((record) => record.status === "Paid")
    .reduce((sum, record) => sum + record.netSalary, 0);

  const pendingAmount = records
    .filter((record) => record.status === "Pending")
    .reduce((sum, record) => sum + record.netSalary, 0);

  const paidCount = records.filter((record) => record.status === "Paid").length;

  const markAsPaid = (id: number) => {
    setRecords((previous) =>
      previous.map((record) =>
        record.id === id ? { ...record, status: "Paid" } : record
      )
    );
    setSelectedRecord(null);
  };

  const exportCsv = () => {
    const headers = [
      "Employee ID",
      "Employee",
      "Department",
      "Basic Salary",
      "Allowances",
      "Deductions",
      "Net Salary",
      "Status",
    ];

    const rows = filteredRecords.map((record) => [
      record.employeeId,
      record.name,
      record.department,
      record.basicSalary,
      record.allowances,
      record.deductions,
      record.netSalary,
      record.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8;" })
    );

    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `payroll-${payrollMonth}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            Employee Management <span>/</span>
            <span className="text-slate-700">Payroll</span>
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Payroll Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review employee salaries, deductions, and monthly payroll payments.
          </p>
        </div>

        <button
          onClick={exportCsv}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 shadow-sm hover:bg-slate-50"
        >
          <Download size={17} />
          Export Payroll
        </button>
      </div>

      {/* Payroll month */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <CalendarDays size={21} />
          </div>
          <div>
            <p className="font-semibold text-slate-800">Payroll Period</p>
            <p className="mt-1 text-sm text-slate-500">
              Select the payroll month to review.
            </p>
          </div>
        </div>

        <input
          type="month"
          value={payrollMonth}
          onChange={(e) => setPayrollMonth(e.target.value)}
          className={inputClass}
        />
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Net Payroll"
          value={currency(totalPayroll)}
          subtitle="Total listed employee salaries"
          icon={Wallet}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Paid Amount"
          value={currency(paidAmount)}
          subtitle={`${paidCount} employees paid`}
          icon={CheckCircle2}
          color="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          title="Pending Amount"
          value={currency(pendingAmount)}
          subtitle="Awaiting payment"
          icon={Clock3}
          color="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="Employees"
          value={records.length.toString()}
          subtitle="Included in this sample payroll"
          icon={Users}
          color="bg-violet-50 text-violet-600"
        />
      </div>

      {/* Payroll progress */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-slate-800">
                Payment Progress
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Distribution of employee payment statuses.
              </p>
            </div>
            <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
              {records.length} employees
            </span>
          </div>

          <div className="mt-7">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-800">
                {records.length
                  ? Math.round((paidCount / records.length) * 100)
                  : 0}
                % completed
              </p>
              <p className="text-xs text-slate-400">
                {paidCount} of {records.length} payments
              </p>
            </div>

            <div className="flex h-4 overflow-hidden rounded-full bg-slate-100">
              {records.length > 0 && (
                <>
                  <div
                    className="bg-emerald-500"
                    style={{
                      width: `${
                        (paidCount / records.length) * 100
                      }%`,
                    }}
                  />
                  <div
                    className="bg-amber-400"
                    style={{
                      width: `${
                        (records.filter((r) => r.status === "Pending").length /
                          records.length) *
                        100
                      }%`,
                    }}
                  />
                  <div
                    className="bg-blue-500"
                    style={{
                      width: `${
                        (records.filter((r) => r.status === "Processing").length /
                          records.length) *
                        100
                      }%`,
                    }}
                  />
                </>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-6">
              {[
                { label: "Paid", color: "bg-emerald-500", count: paidCount },
                {
                  label: "Pending",
                  color: "bg-amber-400",
                  count: records.filter((r) => r.status === "Pending").length,
                },
                {
                  label: "Processing",
                  color: "bg-blue-500",
                  count: records.filter((r) => r.status === "Processing").length,
                },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                  <span className="text-sm text-slate-500">
                    {item.label}
                  </span>
                  <span className="text-sm font-bold text-slate-800">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900 p-6 text-white shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/10 p-3 text-emerald-300">
              <Banknote size={22} />
            </div>
            <div>
              <h2 className="font-semibold">Payroll Summary</h2>
              <p className="mt-1 text-xs text-slate-400">Current selection</p>
            </div>
          </div>

          <p className="mt-7 text-sm text-slate-400">Total payroll value</p>
          <p className="mt-1 text-3xl font-bold">
            {currency(totalPayroll)}
          </p>

          <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Paid</span>
              <span className="font-semibold text-emerald-300">
                {currency(paidAmount)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Pending</span>
              <span className="font-semibold text-amber-300">
                {currency(pendingAmount)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Payroll table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              Employee Payroll Records
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Salary details and payment status for each employee.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search employee..."
                className={`${inputClass} pl-9 sm:w-56`}
              />
            </div>

            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className={`${inputClass} sm:w-48`}
            >
              <option>All Departments</option>
              <option>Cardiology</option>
              <option>Emergency</option>
              <option>Laboratory</option>
              <option>Pediatrics</option>
              <option>Pharmacy</option>
              <option>Radiology</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={`${inputClass} sm:w-40`}
            >
              <option>All Status</option>
              <option>Paid</option>
              <option>Pending</option>
              <option>Processing</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Basic Salary</th>
                <th className="px-6 py-4">Allowances</th>
                <th className="px-6 py-4">Deductions</th>
                <th className="px-6 py-4">Net Salary</th>
                <th className="px-6 py-4">Payment Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50/70">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${record.avatarColor}`}
                      >
                        {record.initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {record.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {record.employeeId} · {record.department}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {currency(record.basicSalary)}
                  </td>
                  <td className="px-6 py-4 text-sm text-emerald-600">
                    +{currency(record.allowances)}
                  </td>
                  <td className="px-6 py-4 text-sm text-red-500">
                    -{currency(record.deductions)}
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-800">
                    {currency(record.netSalary)}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {formatDate(record.paymentDate)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[record.status]}`}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setSelectedRecord(record)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                      title="View salary details"
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredRecords.length === 0 && (
          <div className="py-14 text-center">
            <Users className="mx-auto text-slate-300" size={34} />
            <p className="mt-3 font-semibold text-slate-700">
              No payroll records found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or filters.
            </p>
          </div>
        )}

        <div className="border-t border-slate-100 px-6 py-4 text-sm text-slate-500">
          Showing {filteredRecords.length} of {records.length} employees
        </div>
      </div>

      {/* Salary details modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Salary Breakdown
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Employee payroll details.
                </p>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full font-bold ${selectedRecord.avatarColor}`}
                >
                  {selectedRecord.initials}
                </div>
                <div>
                  <p className="font-semibold text-slate-800">
                    {selectedRecord.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedRecord.employeeId} · {selectedRecord.designation}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Net Salary
                </p>
                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {currency(selectedRecord.netSalary)}
                </p>
                <span
                  className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedRecord.status]}`}
                >
                  {selectedRecord.status}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <SalaryLine
                  label="Basic Salary"
                  amount={selectedRecord.basicSalary}
                />
                <SalaryLine
                  label="Allowances"
                  amount={selectedRecord.allowances}
                  positive
                />
                <SalaryLine
                  label="Deductions"
                  amount={selectedRecord.deductions}
                  negative
                />
                <div className="border-t border-slate-200 pt-4">
                  <SalaryLine
                    label="Net Salary"
                    amount={selectedRecord.netSalary}
                    bold
                  />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-200 p-4">
                <div>
                  <p className="text-xs text-slate-400">Payment Date</p>
                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    {formatDate(selectedRecord.paymentDate)}
                  </p>
                </div>
                <CalendarDays size={20} className="text-slate-400" />
              </div>

              {selectedRecord.status !== "Paid" && (
                <button
                  onClick={() => markAsPaid(selectedRecord.id)}
                  className="mt-5 w-full rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  Mark as Paid
                </button>
              )}
            </div>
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
  value: string;
  subtitle: string;
  icon: typeof Users;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-3 text-xl font-bold text-slate-900">{value}</h3>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-400">{subtitle}</p>
    </div>
  );
}

function SalaryLine({
  label,
  amount,
  positive = false,
  negative = false,
  bold = false,
}: {
  label: string;
  amount: number;
  positive?: boolean;
  negative?: boolean;
  bold?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span
        className={`text-sm ${
          bold ? "font-bold text-slate-900" : "text-slate-500"
        }`}
      >
        {label}
      </span>
      <span
        className={`text-sm ${
          bold
            ? "font-bold text-slate-900"
            : positive
              ? "font-medium text-emerald-600"
              : negative
                ? "font-medium text-red-500"
                : "font-medium text-slate-700"
        }`}
      >
        {positive ? "+" : negative ? "-" : ""}
        {currency(amount)}
      </span>
    </div>
  );
}
