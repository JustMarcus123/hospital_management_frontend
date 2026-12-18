

import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  ClipboardList,
  CheckCircle2,
  Circle,
  ArrowRight,
  Bell,
  CalendarCheck,
  CalendarClock,
  Wallet,
  UserRound,
  FileText,
  ChevronRight,
  MapPin,
  Coffee,
  Check,
  Plus,
  Stethoscope,
  AlertCircle,
  Clock,
} from "lucide-react";

const tasks = [
  {
    id: 1,
    title: "Complete patient observation rounds",
    description: "Check vital signs for assigned patients in Ward B.",
    assignedBy: "Head Nurse · Sarah Williams",
    time: "Due at 11:00 AM",
    priority: "High",
    status: "Pending",
  },
  {
    id: 2,
    title: "Update patient medical records",
    description: "Update records for patients discharged today.",
    assignedBy: "Ward Supervisor",
    time: "Due at 01:00 PM",
    priority: "Medium",
    status: "In Progress",
  },
  {
    id: 3,
    title: "Prepare medication checklist",
    description: "Review medication requirements for the evening shift.",
    assignedBy: "Dr. James Wilson",
    time: "Completed at 09:15 AM",
    priority: "Low",
    status: "Completed",
  },
];

const attendance = [
  { day: "Mon", date: "07", status: "present" },
  { day: "Tue", date: "08", status: "present" },
  { day: "Wed", date: "09", status: "present" },
  { day: "Thu", date: "10", status: "absent" },
  { day: "Fri", date: "11", status: "present" },
  { day: "Sat", date: "12", status: "present" },
  { day: "Sun", date: "13", status: "off" },
];

const upcomingEvents = [
  {
    title: "Morning Duty",
    date: "Tomorrow",
    time: "07:00 AM - 03:00 PM",
    location: "Emergency Department · Ward B",
    color: "bg-blue-50 text-blue-600",
    icon: Clock3,
  },
  {
    title: "Department Meeting",
    date: "Wednesday, 16 Dec",
    time: "04:00 PM - 04:30 PM",
    location: "Conference Room 2",
    color: "bg-violet-50 text-violet-600",
    icon: CalendarDays,
  },
];

function StatCard({
  label,
  value,
  description,
  icon: Icon,
  color,
}: {
  label: string;
  value: string;
  description: string;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
        <Icon size={21} />
      </div>
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <h3 className="mt-1 text-2xl font-bold text-slate-900">{value}</h3>
      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  );
}

function PriorityBadge({ priority }: { priority: string }) {
  const styles: Record<string, string> = {
    High: "bg-rose-50 text-rose-700",
    Medium: "bg-amber-50 text-amber-700",
    Low: "bg-slate-100 text-slate-600",
  };

  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[priority]}`}>
      {priority}
    </span>
  );
}

export default function EmployeeDashboard() {
  const [myTasks, setMyTasks] = useState(tasks);

  const completeTask = (id: number) => {
    setMyTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: "Completed" }
          : task
      )
    );
  };

  const completedTasks = myTasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f9fc]">
      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-5 rounded-2xl bg-gradient-to-r from-blue-700 to-blue-600 p-6 text-white shadow-lg shadow-blue-600/10 sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="text-sm font-medium text-blue-100">
            MONDAY, 14 DECEMBER 2026
          </p>
          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
            Good morning, Sarah 👋
          </h1>
          <p className="mt-2 max-w-lg text-sm text-blue-100">
            Welcome to your employee portal. Here's what's happening with your
            work today.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium">
              <CheckCircle2 size={14} /> Active employee
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium">
              <Stethoscope size={14} /> Staff Nurse
            </span>
          </div>
        </div>

        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-2xl font-bold">
          SJ
        </div>
      </section>

      {/* Personal information */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Today's attendance"
          value="Present"
          description="Checked in at 08:45 AM"
          icon={CalendarCheck}
          color="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          label="Assigned tasks"
          value={String(myTasks.length)}
          description={`${completedTasks} completed · ${myTasks.length - completedTasks} remaining`}
          icon={ClipboardList}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Available leaves"
          value="12 Days"
          description="Annual leave balance"
          icon={CalendarDays}
          color="bg-violet-50 text-violet-600"
        />
        <StatCard
          label="Next duty"
          value="Tomorrow"
          description="07:00 AM - 03:00 PM"
          icon={Clock3}
          color="bg-amber-50 text-amber-600"
        />
      </section>

      {/* Main content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Tasks */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h2 className="font-bold text-slate-900">My assigned tasks</h2>
              <p className="mt-1 text-sm text-slate-500">
                Tasks assigned by your department
              </p>
            </div>
            <button className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700">
              View all <ArrowRight size={16} />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {myTasks.map((task) => (
              <div key={task.id} className="p-5 transition hover:bg-slate-50/70">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {task.status === "Completed" ? (
                      <CheckCircle2 className="text-emerald-500" size={20} />
                    ) : (
                      <Circle className="text-slate-300" size={20} />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className={`text-sm font-semibold ${
                        task.status === "Completed"
                          ? "text-slate-400 line-through"
                          : "text-slate-800"
                      }`}>
                        {task.title}
                      </h3>
                      <PriorityBadge priority={task.priority} />
                    </div>

                    <p className="mt-1 text-sm text-slate-500">
                      {task.description}
                    </p>

                    <p className="mt-2 text-xs text-slate-400">
                      {task.assignedBy}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <span className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Clock size={14} />
                        {task.time}
                      </span>

                      {task.status !== "Completed" ? (
                        <button
                          onClick={() => completeTask(task.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          <Check size={14} />
                          Mark completed
                        </button>
                      ) : (
                        <span className="text-xs font-semibold text-emerald-600">
                          Completed
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 p-4">
            <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
              View all assigned tasks <ChevronRight size={16} />
            </button>
          </div>
        </section>

        {/* Schedule */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <h2 className="font-bold text-slate-900">Upcoming schedule</h2>
            <p className="mt-1 text-sm text-slate-500">
              Your upcoming activities
            </p>
          </div>

          <div className="mt-5 space-y-4">
            {upcomingEvents.map((event) => {
              const Icon = event.icon;

              return (
                <div
                  key={event.title}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className={`rounded-xl p-2.5 ${event.color}`}>
                      <Icon size={19} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {event.title}
                      </p>
                      <p className="mt-1 text-xs font-medium text-blue-600">
                        {event.date}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 text-xs text-slate-500">
                    <p className="flex items-center gap-2">
                      <Clock3 size={14} /> {event.time}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin size={14} /> {event.location}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-50 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100">
            View full schedule <ArrowRight size={15} />
          </button>
        </section>
      </div>

      {/* Attendance and leave */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Attendance calendar */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900">My attendance</h2>
              <p className="mt-1 text-sm text-slate-500">
                Your weekly attendance record
              </p>
            </div>
            <CalendarDays size={20} className="text-slate-400" />
          </div>

          <div className="mt-6 grid grid-cols-7 gap-2">
            {attendance.map((day) => (
              <div key={day.date} className="text-center">
                <p className="mb-2 text-xs text-slate-400">{day.day}</p>
                <div className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl text-xs font-bold ${
                  day.status === "present"
                    ? "bg-emerald-50 text-emerald-700"
                    : day.status === "absent"
                    ? "bg-rose-50 text-rose-700"
                    : "bg-slate-100 text-slate-500"
                }`}>
                  {day.date}
                </div>
                <div className={`mx-auto mt-2 h-1.5 w-1.5 rounded-full ${
                  day.status === "present"
                    ? "bg-emerald-500"
                    : day.status === "absent"
                    ? "bg-rose-500"
                    : "bg-slate-300"
                }`} />
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-100 pt-5">
            <div>
              <p className="text-xl font-bold text-emerald-600">22</p>
              <p className="text-xs text-slate-500">Present</p>
            </div>
            <div>
              <p className="text-xl font-bold text-rose-600">02</p>
              <p className="text-xs text-slate-500">Absent</p>
            </div>
            <div>
              <p className="text-xl font-bold text-slate-600">02</p>
              <p className="text-xs text-slate-500">Weekly off</p>
            </div>
          </div>

          <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
            View attendance history <ArrowRight size={15} />
          </button>
        </section>

        {/* Leave overview */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900">My leave balance</h2>
              <p className="mt-1 text-sm text-slate-500">
                Your leave entitlement overview
              </p>
            </div>
            <CalendarClock size={20} className="text-slate-400" />
          </div>

          <div className="mt-5 rounded-xl bg-blue-50 p-5">
            <p className="text-sm font-medium text-blue-700">
              Available annual leave
            </p>
            <div className="mt-1 flex items-end gap-2">
              <h3 className="text-4xl font-bold text-blue-900">12</h3>
              <span className="mb-1 text-sm text-blue-700">days remaining</span>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-blue-100">
              <div className="h-full w-2/3 rounded-full bg-blue-600" />
            </div>
            <p className="mt-2 text-xs text-blue-700">
              8 of 20 annual leave days used
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs text-slate-500">Sick leave</p>
              <p className="mt-1 text-xl font-bold text-slate-900">6 days</p>
              <p className="mt-1 text-xs text-slate-400">Remaining</p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs text-slate-500">Pending requests</p>
              <p className="mt-1 text-xl font-bold text-amber-600">1</p>
              <p className="mt-1 text-xs text-slate-400">Awaiting approval</p>
            </div>
          </div>

          <button
            onClick={() => window.location.assign("/employee/leaves")}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={16} /> Apply for leave
          </button>
        </section>
      </div>

      {/* Bottom section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Employee information */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900">My employment details</h2>
              <p className="mt-1 text-sm text-slate-500">
                Your current employment information
              </p>
            </div>
            <UserRound size={20} className="text-slate-400" />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3">
            {[
              ["Employee ID", "EMP-1002"],
              ["Designation", "Staff Nurse"],
              ["Department", "Emergency"],
              ["Reporting to", "Sarah Williams"],
              ["Joining date", "12 March 2024"],
              ["Employment type", "Full-time"],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-xs text-slate-400">{label}</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {value}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={() => window.location.assign("/employee/profile")}
            className="mt-6 flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View my profile <ArrowRight size={16} />
          </button>
        </section>

        {/* Payroll */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Latest payslip</h2>
            <Wallet size={20} className="text-slate-400" />
          </div>

          <p className="mt-5 text-sm text-slate-500">November 2026</p>
          <h3 className="mt-1 text-3xl font-bold text-slate-900">
            ₹32,500
          </h3>
          <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            <CheckCircle2 size={13} /> Paid
          </span>

          <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Basic salary</span>
              <span className="font-medium text-slate-800">₹25,000</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Allowances</span>
              <span className="font-medium text-slate-800">₹8,500</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Deductions</span>
              <span className="font-medium text-slate-800">₹1,000</span>
            </div>
          </div>

          <button
            onClick={() => window.location.assign("/employee/payroll")}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            View payslips <ArrowRight size={15} />
          </button>
        </section>
      </div>

      {/* Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
        <AlertCircle size={18} className="mt-0.5 shrink-0 text-amber-600" />
        <div>
          <p className="text-sm font-semibold text-amber-900">
            Employee portal information
          </p>
          <p className="mt-1 text-xs leading-5 text-amber-800">
            This is demonstration data. Connect your employee-specific APIs
            so users only see their own tasks, attendance, leave balances,
            schedules and payroll information.
          </p>
        </div>
      </div>
    </div>
  );
}
