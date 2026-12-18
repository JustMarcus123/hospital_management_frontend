
import { useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Eye,
  FileText,
  Search,
  Users,
  X,
  XCircle,
  BriefcaseBusiness,
  MessageSquareText,
} from "lucide-react";

type LeaveStatus = "Pending" | "Approved" | "Rejected";

type LeaveRequest = {
  id: number;
  employeeId: string;
  employee: string;
  initials: string;
  avatarColor: string;
  designation: string;
  department: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  days: number;
  appliedOn: string;
  reason: string;
  status: LeaveStatus;
};

const initialRequests: LeaveRequest[] = [
  {
    id: 1,
    employeeId: "EMP-002",
    employee: "Michael Chen",
    initials: "MC",
    avatarColor: "bg-blue-100 text-blue-700",
    designation: "Staff Nurse",
    department: "Emergency",
    leaveType: "Sick Leave",
    startDate: "2026-12-15",
    endDate: "2026-12-17",
    days: 3,
    appliedOn: "2026-12-10",
    reason: "I am experiencing a fever and need time to recover.",
    status: "Pending",
  },
  {
    id: 2,
    employeeId: "EMP-006",
    employee: "James Wilson",
    initials: "JW",
    avatarColor: "bg-emerald-100 text-emerald-700",
    designation: "Emergency Physician",
    department: "Emergency",
    leaveType: "Casual Leave",
    startDate: "2026-12-20",
    endDate: "2026-12-21",
    days: 2,
    appliedOn: "2026-12-09",
    reason: "Personal commitments that require my attention.",
    status: "Pending",
  },
  {
    id: 3,
    employeeId: "EMP-009",
    employee: "Olivia Martin",
    initials: "OM",
    avatarColor: "bg-pink-100 text-pink-700",
    designation: "Pediatrician",
    department: "Pediatrics",
    leaveType: "Annual Leave",
    startDate: "2026-12-25",
    endDate: "2026-12-29",
    days: 5,
    appliedOn: "2026-12-08",
    reason: "Planning a family vacation during the holiday period.",
    status: "Approved",
  },
  {
    id: 4,
    employeeId: "EMP-012",
    employee: "Daniel Thomas",
    initials: "DT",
    avatarColor: "bg-cyan-100 text-cyan-700",
    designation: "Pharmacist",
    department: "Pharmacy",
    leaveType: "Casual Leave",
    startDate: "2026-12-18",
    endDate: "2026-12-18",
    days: 1,
    appliedOn: "2026-12-07",
    reason: "Personal work outside the city.",
    status: "Pending",
  },
  {
    id: 5,
    employeeId: "EMP-014",
    employee: "Emily Davis",
    initials: "ED",
    avatarColor: "bg-violet-100 text-violet-700",
    designation: "Lab Technician",
    department: "Laboratory",
    leaveType: "Sick Leave",
    startDate: "2026-12-04",
    endDate: "2026-12-05",
    days: 2,
    appliedOn: "2026-12-03",
    reason: "Medical rest advised by my doctor.",
    status: "Approved",
  },
  {
    id: 6,
    employeeId: "EMP-017",
    employee: "Robert Williams",
    initials: "RW",
    avatarColor: "bg-amber-100 text-amber-700",
    designation: "Radiologist",
    department: "Radiology",
    leaveType: "Annual Leave",
    startDate: "2026-12-12",
    endDate: "2026-12-14",
    days: 3,
    appliedOn: "2026-12-05",
    reason: "Personal vacation.",
    status: "Rejected",
  },
];

const statusStyles: Record<LeaveStatus, string> = {
  Pending: "bg-amber-50 text-amber-700",
  Approved: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-red-50 text-red-700",
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function LeaveRequests() {
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [selectedRequest, setSelectedRequest] =
    useState<LeaveRequest | null>(null);
  const [rejectionId, setRejectionId] = useState<number | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesSearch =
        request.employee.toLowerCase().includes(search.toLowerCase()) ||
        request.employeeId.toLowerCase().includes(search.toLowerCase()) ||
        request.department.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All Status" || request.status === statusFilter;

      const matchesType =
        typeFilter === "All Types" || request.leaveType === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [requests, search, statusFilter, typeFilter]);

  const pendingCount = requests.filter(
    (request) => request.status === "Pending"
  ).length;
  const approvedCount = requests.filter(
    (request) => request.status === "Approved"
  ).length;
  const rejectedCount = requests.filter(
    (request) => request.status === "Rejected"
  ).length;
  const totalDays = requests
    .filter((request) => request.status === "Approved")
    .reduce((sum, request) => sum + request.days, 0);

  const updateStatus = (id: number, status: LeaveStatus, reason = "") => {
    setRequests((previous) =>
      previous.map((request) =>
        request.id === id
          ? {
              ...request,
              status,
              reason:
                status === "Rejected" && reason
                  ? `${request.reason}\nHR note: ${reason}`
                  : request.reason,
            }
          : request
      )
    );

    setSelectedRequest(null);
    setRejectionId(null);
    setRejectionReason("");
  };

  const confirmReject = () => {
    if (rejectionId === null) return;
    updateStatus(rejectionId, "Rejected", rejectionReason);
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            Employee Management <span>/</span>
            <span className="text-slate-700">Leave Requests</span>
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Leave Requests
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review, approve, and manage employee leave applications.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-700">
          <Clock3 size={17} />
          {pendingCount} requests need attention
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Requests"
          value={requests.length}
          subtitle="All submitted applications"
          icon={FileText}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Pending Requests"
          value={pendingCount}
          subtitle="Awaiting HR decision"
          icon={Clock3}
          color="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="Approved Requests"
          value={approvedCount}
          subtitle="Successfully approved"
          icon={CheckCircle2}
          color="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          title="Approved Leave Days"
          value={totalDays}
          subtitle={`${rejectedCount} rejected requests`}
          icon={CalendarDays}
          color="bg-violet-50 text-violet-600"
        />
      </div>

      {/* Pending requests */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="font-semibold text-slate-800">
              Awaiting Approval
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Leave applications that require an HR decision.
            </p>
          </div>
          <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
            {pendingCount} pending
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {requests
            .filter((request) => request.status === "Pending")
            .slice(0, 3)
            .map((request) => (
              <div
                key={request.id}
                className="flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${request.avatarColor}`}
                  >
                    {request.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">
                      {request.employee}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {request.employeeId} · {request.designation}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="rounded-md bg-slate-100 px-2 py-1">
                        {request.leaveType}
                      </span>
                      <span>
                        {formatDate(request.startDate)} –{" "}
                        {formatDate(request.endDate)}
                      </span>
                      <span className="font-semibold text-slate-700">
                        {request.days} {request.days === 1 ? "day" : "days"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setSelectedRequest(request)}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                  >
                    <Eye size={15} />
                    Details
                  </button>
                  <button
                    onClick={() => updateStatus(request.id, "Approved")}
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    <Check size={15} />
                    Approve
                  </button>
                  <button
                    onClick={() => setRejectionId(request.id)}
                    className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    <X size={15} />
                    Reject
                  </button>
                </div>
              </div>
            ))}

          {pendingCount === 0 && (
            <div className="p-10 text-center">
              <CheckCircle2 className="mx-auto text-emerald-500" size={32} />
              <p className="mt-3 font-semibold text-slate-700">
                No pending requests
              </p>
              <p className="mt-1 text-sm text-slate-500">
                All leave applications have been reviewed.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* All requests */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              All Leave Applications
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Complete history of employee leave requests.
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
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`${inputClass} appearance-none pr-9 sm:w-44`}
              >
                <option>All Types</option>
                <option>Annual Leave</option>
                <option>Sick Leave</option>
                <option>Casual Leave</option>
                <option>Maternity Leave</option>
                <option>Unpaid Leave</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>

            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`${inputClass} appearance-none pr-9 sm:w-40`}
              >
                <option>All Status</option>
                <option>Pending</option>
                <option>Approved</option>
                <option>Rejected</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Leave Type</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4">Applied On</th>
                <th className="px-6 py-4">Days</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRequests.map((request) => (
                <tr key={request.id} className="hover:bg-slate-50/70">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${request.avatarColor}`}
                      >
                        {request.initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {request.employee}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {request.employeeId} · {request.department}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {request.leaveType}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    <p>{formatDate(request.startDate)}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      to {formatDate(request.endDate)}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {formatDate(request.appliedOn)}
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-slate-700">
                    {request.days}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[request.status]}`}
                    >
                      {request.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setSelectedRequest(request)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                      title="View request"
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredRequests.length === 0 && (
          <div className="py-14 text-center">
            <FileText className="mx-auto text-slate-300" size={34} />
            <p className="mt-3 font-semibold text-slate-700">
              No leave requests found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or filters.
            </p>
          </div>
        )}

        <div className="border-t border-slate-100 px-6 py-4 text-sm text-slate-500">
          Showing {filteredRequests.length} of {requests.length} requests
        </div>
      </div>

      {/* Request details modal */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Leave Request Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Review the employee's application.
                </p>
              </div>
              <button
                onClick={() => setSelectedRequest(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full font-bold ${selectedRequest.avatarColor}`}
                >
                  {selectedRequest.initials}
                </div>
                <div>
                  <p className="font-semibold text-slate-800">
                    {selectedRequest.employee}
                  </p>
                  <p className="text-sm text-slate-500">
                    {selectedRequest.employeeId} · {selectedRequest.designation}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Detail label="Department" value={selectedRequest.department} />
                <Detail label="Leave Type" value={selectedRequest.leaveType} />
                <Detail
                  label="Start Date"
                  value={formatDate(selectedRequest.startDate)}
                />
                <Detail
                  label="End Date"
                  value={formatDate(selectedRequest.endDate)}
                />
                <Detail
                  label="Total Days"
                  value={`${selectedRequest.days} days`}
                />
                <Detail
                  label="Applied On"
                  value={formatDate(selectedRequest.appliedOn)}
                />
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Reason for leave
                </p>
                <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700">
                  {selectedRequest.reason}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[selectedRequest.status]}`}
                >
                  {selectedRequest.status}
                </span>
                <span className="text-xs text-slate-400">
                  Request #{selectedRequest.id}
                </span>
              </div>

              {selectedRequest.status === "Pending" && (
                <div className="flex gap-3 border-t border-slate-100 pt-5">
                  <button
                    onClick={() =>
                      updateStatus(selectedRequest.id, "Rejected")
                    }
                    className="flex-1 rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() =>
                      updateStatus(selectedRequest.id, "Approved")
                    }
                    className="flex-1 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    Approve Request
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Rejection modal */}
      {rejectionId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Reject Leave Request
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  You can provide a reason for the rejection.
                </p>
              </div>
              <button
                onClick={() => {
                  setRejectionId(null);
                  setRejectionReason("");
                }}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <label className="mt-5 block text-sm font-medium text-slate-700">
              Rejection note
              <textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Explain why this request is being rejected..."
                rows={4}
                className={`${inputClass} mt-2 resize-none`}
              />
            </label>

            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => {
                  setRejectionId(null);
                  setRejectionReason("");
                }}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmReject}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                Confirm Rejection
              </button>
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

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-700">{value}</p>
    </div>
  );
}
