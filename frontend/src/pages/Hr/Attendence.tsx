
import { useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Download,
  Search,
  Users,
  XCircle,
  AlertCircle,
  ChevronDown,
  MoreHorizontal,
  ArrowDownToLine,
} from "lucide-react";

type AttendanceStatus = "Present" | "Late" | "Absent" | "On Leave";

type AttendanceRecord = {
  id: number;
  employeeId: string;
  name: string;
  designation: string;
  department: string;
  checkIn: string;
  checkOut: string;
  hours: string;
  status: AttendanceStatus;
  initials: string;
  avatarColor: string;
};

const initialRecords: AttendanceRecord[] = [
  {
    id: 1,
    employeeId: "EMP-001",
    name: "Dr. Sarah Johnson",
    designation: "Senior Cardiologist",
    department: "Cardiology",
    checkIn: "08:45 AM",
    checkOut: "05:15 PM",
    hours: "8h 30m",
    status: "Present",
    initials: "SJ",
    avatarColor: "bg-rose-100 text-rose-700",
  },
  {
    id: 2,
    employeeId: "EMP-002",
    name: "Michael Chen",
    designation: "Staff Nurse",
    department: "Emergency",
    checkIn: "09:18 AM",
    checkOut: "05:30 PM",
    hours: "8h 12m",
    status: "Late",
    initials: "MC",
    avatarColor: "bg-blue-100 text-blue-700",
  },
  {
    id: 3,
    employeeId: "EMP-003",
    name: "Emily Davis",
    designation: "Lab Technician",
    department: "Laboratory",
    checkIn: "08:30 AM",
    checkOut: "05:00 PM",
    hours: "8h 30m",
    status: "Present",
    initials: "ED",
    avatarColor: "bg-violet-100 text-violet-700",
  },
  {
    id: 4,
    employeeId: "EMP-004",
    name: "Robert Williams",
    designation: "Radiologist",
    department: "Radiology",
    checkIn: "--",
    checkOut: "--",
    hours: "--",
    status: "Absent",
    initials: "RW",
    avatarColor: "bg-amber-100 text-amber-700",
  },
  {
    id: 5,
    employeeId: "EMP-005",
    name: "Olivia Martin",
    designation: "Pediatrician",
    department: "Pediatrics",
    checkIn: "08:52 AM",
    checkOut: "05:10 PM",
    hours: "8h 18m",
    status: "Present",
    initials: "OM",
    avatarColor: "bg-pink-100 text-pink-700",
  },
  {
    id: 6,
    employeeId: "EMP-006",
    name: "James Wilson",
    designation: "Emergency Physician",
    department: "Emergency",
    checkIn: "--",
    checkOut: "--",
    hours: "--",
    status: "On Leave",
    initials: "JW",
    avatarColor: "bg-emerald-100 text-emerald-700",
  },
  {
    id: 7,
    employeeId: "EMP-007",
    name: "Daniel Thomas",
    designation: "Pharmacist",
    department: "Pharmacy",
    checkIn: "09:25 AM",
    checkOut: "05:20 PM",
    hours: "7h 55m",
    status: "Late",
    initials: "DT",
    avatarColor: "bg-cyan-100 text-cyan-700",
  },
  {
    id: 8,
    employeeId: "EMP-008",
    name: "Robert Anderson",
    designation: "HR Executive",
    department: "Administration",
    checkIn: "08:40 AM",
    checkOut: "05:00 PM",
    hours: "8h 20m",
    status: "Present",
    initials: "RA",
    avatarColor: "bg-orange-100 text-orange-700",
  },
];

const statusStyles: Record<AttendanceStatus, string> = {
  Present: "bg-emerald-50 text-emerald-700",
  Late: "bg-amber-50 text-amber-700",
  Absent: "bg-red-50 text-red-700",
  "On Leave": "bg-blue-50 text-blue-700",
};

const inputClass =
  "rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

export default function Attendance() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [status, setStatus] = useState("All Status");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesSearch =
        record.name.toLowerCase().includes(search.toLowerCase()) ||
        record.employeeId.toLowerCase().includes(search.toLowerCase());

      const matchesDepartment =
        department === "All Departments" ||
        record.department === department;

      const matchesStatus = status === "All Status" || record.status === status;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [records, search, department, status]);

  const presentCount = records.filter((r) => r.status === "Present").length;
  const lateCount = records.filter((r) => r.status === "Late").length;
  const absentCount = records.filter((r) => r.status === "Absent").length;
  const leaveCount = records.filter((r) => r.status === "On Leave").length;

  const updateStatus = (id: number, nextStatus: AttendanceStatus) => {
    setRecords((previous) =>
      previous.map((record) =>
        record.id === id
          ? {
              ...record,
              status: nextStatus,
              checkIn:
                nextStatus === "Present" || nextStatus === "Late"
                  ? record.checkIn === "--"
                    ? "09:00 AM"
                    : record.checkIn
                  : "--",
              checkOut:
                nextStatus === "Present" || nextStatus === "Late"
                  ? record.checkOut === "--"
                    ? "05:00 PM"
                    : record.checkOut
                  : "--",
              hours:
                nextStatus === "Present" || nextStatus === "Late"
                  ? record.hours === "--"
                    ? "8h 00m"
                    : record.hours
                  : "--",
            }
          : record
      )
    );
  };

  const exportCsv = () => {
    const headers = [
      "Employee ID",
      "Name",
      "Department",
      "Check In",
      "Check Out",
      "Working Hours",
      "Status",
    ];

    const rows = filteredRecords.map((record) => [
      record.employeeId,
      record.name,
      record.department,
      record.checkIn,
      record.checkOut,
      record.hours,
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
    anchor.download = `attendance-${selectedDate}.csv`;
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
            <span className="text-slate-700">Attendance</span>
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Attendance Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor daily attendance, working hours, and employee punctuality.
          </p>
        </div>

        <button
          onClick={exportCsv}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50"
        >
          <Download size={17} />
          Export Report
        </button>
      </div>

      {/* Date selector */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <CalendarDays size={21} />
          </div>
          <div>
            <p className="font-semibold text-slate-800">Daily Attendance</p>
            <p className="mt-1 text-sm text-slate-500">
              Select a date to view attendance records.
            </p>
          </div>
        </div>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className={inputClass}
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Present Today"
          value={presentCount}
          subtitle="Employees marked present"
          icon={CheckCircle2}
          color="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          title="Late Arrivals"
          value={lateCount}
          subtitle="Employees checked in late"
          icon={Clock3}
          color="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="Absent"
          value={absentCount}
          subtitle="Employees not present"
          icon={XCircle}
          color="bg-red-50 text-red-600"
        />
        <StatCard
          title="On Leave"
          value={leaveCount}
          subtitle="Approved leave records"
          icon={Users}
          color="bg-blue-50 text-blue-600"
        />
      </div>

      {/* Attendance rate */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-slate-800">
                Attendance Overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Current attendance distribution.
              </p>
            </div>
            <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
              {records.length} records
            </span>
          </div>

          <div className="mt-7">
            <div className="mb-2 flex items-end justify-between">
              <div>
                <p className="text-3xl font-bold text-slate-900">
                  {records.length
                    ? Math.round(
                        ((presentCount + lateCount) / records.length) * 100
                      )
                    : 0}
                  %
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Attendance rate
                </p>
              </div>
              <p className="text-xs text-slate-400">Based on sample records</p>
            </div>

            <div className="flex h-4 overflow-hidden rounded-full bg-slate-100">
              {records.length > 0 && (
                <>
                  <div
                    className="bg-emerald-500"
                    style={{
                      width: `${(presentCount / records.length) * 100}%`,
                    }}
                  />
                  <div
                    className="bg-amber-400"
                    style={{
                      width: `${(lateCount / records.length) * 100}%`,
                    }}
                  />
                  <div
                    className="bg-red-400"
                    style={{
                      width: `${(absentCount / records.length) * 100}%`,
                    }}
                  />
                  <div
                    className="bg-blue-400"
                    style={{
                      width: `${(leaveCount / records.length) * 100}%`,
                    }}
                  />
                </>
              )}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Present", value: presentCount, color: "bg-emerald-500" },
                { label: "Late", value: lateCount, color: "bg-amber-400" },
                { label: "Absent", value: absentCount, color: "bg-red-400" },
                { label: "On Leave", value: leaveCount, color: "bg-blue-400" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                  <div>
                    <p className="text-xs text-slate-500">{item.label}</p>
                    <p className="text-sm font-bold text-slate-800">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900 p-6 text-white shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/10 p-3 text-blue-300">
              <AlertCircle size={21} />
            </div>
            <div>
              <h2 className="font-semibold">HR Attention</h2>
              <p className="mt-1 text-xs text-slate-400">
                Attendance follow-up
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-5">
            <div>
              <p className="text-3xl font-bold">{lateCount}</p>
              <p className="mt-1 text-sm text-slate-300">
                Late arrivals requiring review
              </p>
            </div>
            <div className="h-px bg-white/10" />
            <div>
              <p className="text-3xl font-bold">{absentCount}</p>
              <p className="mt-1 text-sm text-slate-300">
                Absences requiring follow-up
              </p>
            </div>
          </div>

          <p className="mt-7 rounded-xl bg-white/10 p-3 text-xs leading-5 text-slate-300">
            Review attendance exceptions and confirm whether employees have
            submitted an explanation or leave request.
          </p>
        </div>
      </div>

      {/* Records table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              Attendance Records
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Employee check-in and check-out details.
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

            <div className="relative">
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className={`${inputClass} appearance-none pr-9 sm:w-48`}
              >
                <option>All Departments</option>
                <option>Cardiology</option>
                <option>Emergency</option>
                <option>Laboratory</option>
                <option>Radiology</option>
                <option>Pediatrics</option>
                <option>Administration</option>
                <option>Pharmacy</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>

            <div className="relative">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className={`${inputClass} appearance-none pr-9 sm:w-40`}
              >
                <option>All Status</option>
                <option>Present</option>
                <option>Late</option>
                <option>Absent</option>
                <option>On Leave</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Check In</th>
                <th className="px-6 py-4">Check Out</th>
                <th className="px-6 py-4">Working Hours</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Update Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((record) => (
                <tr
                  key={record.id}
                  className="transition hover:bg-slate-50/70"
                >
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
                          {record.employeeId} · {record.designation}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {record.department}
                  </td>

                  <td className="px-6 py-4 text-sm font-medium text-slate-700">
                    {record.checkIn}
                  </td>

                  <td className="px-6 py-4 text-sm font-medium text-slate-700">
                    {record.checkOut}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {record.hours}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[record.status]}`}
                    >
                      {record.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <select
                      value={record.status}
                      onChange={(e) =>
                        updateStatus(
                          record.id,
                          e.target.value as AttendanceStatus
                        )
                      }
                      className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs text-slate-600 outline-none focus:border-blue-500"
                    >
                      <option>Present</option>
                      <option>Late</option>
                      <option>Absent</option>
                      <option>On Leave</option>
                    </select>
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
              No attendance records found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try adjusting your search or filters.
            </p>
          </div>
        )}

        <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-6 py-4 text-sm text-slate-500 sm:flex-row sm:items-center">
          <p>
            Showing {filteredRecords.length} of {records.length} employees
          </p>
          <button
            onClick={exportCsv}
            className="inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700"
          >
            <ArrowDownToLine size={16} />
            Download filtered records
          </button>
        </div>
      </div>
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
  value: number;
  subtitle: string;
  icon: typeof Users;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-3 text-2xl font-bold text-slate-900">{value}</h3>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-400">{subtitle}</p>
    </div>
  );
}
