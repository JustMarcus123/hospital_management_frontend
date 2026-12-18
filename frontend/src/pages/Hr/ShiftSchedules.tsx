
import { useMemo, useState, type FormEvent } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Plus,
  Search,
  Sun,
  Sunset,
  Moon,
  Users,
  X,
  Building2,
  MoreHorizontal,
} from "lucide-react";

type ShiftType = "Morning" | "Evening" | "Night";

type Shift = {
  id: number;
  employee: string;
  employeeId: string;
  designation: string;
  department: string;
  day: number;
  shift: ShiftType;
};

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const initialShifts: Shift[] = [
  { id: 1, employee: "Sarah Johnson", employeeId: "EMP-001", designation: "Cardiologist", department: "Cardiology", day: 0, shift: "Morning" },
  { id: 2, employee: "Michael Chen", employeeId: "EMP-002", designation: "Staff Nurse", department: "Emergency", day: 0, shift: "Evening" },
  { id: 3, employee: "Emily Davis", employeeId: "EMP-003", designation: "Lab Technician", department: "Laboratory", day: 0, shift: "Morning" },
  { id: 4, employee: "James Wilson", employeeId: "EMP-004", designation: "Emergency Physician", department: "Emergency", day: 0, shift: "Night" },
  { id: 5, employee: "Olivia Martin", employeeId: "EMP-005", designation: "Pediatrician", department: "Pediatrics", day: 1, shift: "Morning" },
  { id: 6, employee: "Daniel Thomas", employeeId: "EMP-006", designation: "Pharmacist", department: "Pharmacy", day: 1, shift: "Evening" },
  { id: 7, employee: "Robert Williams", employeeId: "EMP-007", designation: "Radiologist", department: "Radiology", day: 1, shift: "Night" },
  { id: 8, employee: "Sarah Johnson", employeeId: "EMP-001", designation: "Cardiologist", department: "Cardiology", day: 2, shift: "Morning" },
  { id: 9, employee: "Michael Chen", employeeId: "EMP-002", designation: "Staff Nurse", department: "Emergency", day: 2, shift: "Night" },
  { id: 10, employee: "Emily Davis", employeeId: "EMP-003", designation: "Lab Technician", department: "Laboratory", day: 2, shift: "Evening" },
  { id: 11, employee: "James Wilson", employeeId: "EMP-004", designation: "Emergency Physician", department: "Emergency", day: 3, shift: "Morning" },
  { id: 12, employee: "Olivia Martin", employeeId: "EMP-005", designation: "Pediatrician", department: "Pediatrics", day: 3, shift: "Evening" },
  { id: 13, employee: "Daniel Thomas", employeeId: "EMP-006", designation: "Pharmacist", department: "Pharmacy", day: 3, shift: "Night" },
  { id: 14, employee: "Robert Williams", employeeId: "EMP-007", designation: "Radiologist", department: "Radiology", day: 4, shift: "Morning" },
  { id: 15, employee: "Sarah Johnson", employeeId: "EMP-001", designation: "Cardiologist", department: "Cardiology", day: 4, shift: "Evening" },
  { id: 16, employee: "Michael Chen", employeeId: "EMP-002", designation: "Staff Nurse", department: "Emergency", day: 5, shift: "Morning" },
  { id: 17, employee: "Emily Davis", employeeId: "EMP-003", designation: "Lab Technician", department: "Laboratory", day: 5, shift: "Night" },
  { id: 18, employee: "James Wilson", employeeId: "EMP-004", designation: "Emergency Physician", department: "Emergency", day: 6, shift: "Evening" },
];

const employees = [
  { name: "Sarah Johnson", id: "EMP-001", designation: "Cardiologist", department: "Cardiology" },
  { name: "Michael Chen", id: "EMP-002", designation: "Staff Nurse", department: "Emergency" },
  { name: "Emily Davis", id: "EMP-003", designation: "Lab Technician", department: "Laboratory" },
  { name: "James Wilson", id: "EMP-004", designation: "Emergency Physician", department: "Emergency" },
  { name: "Olivia Martin", id: "EMP-005", designation: "Pediatrician", department: "Pediatrics" },
  { name: "Daniel Thomas", id: "EMP-006", designation: "Pharmacist", department: "Pharmacy" },
  { name: "Robert Williams", id: "EMP-007", designation: "Radiologist", department: "Radiology" },
];

const shiftConfig: Record<ShiftType, { time: string; color: string; icon: typeof Sun }> = {
  Morning: {
    time: "07:00 AM – 03:00 PM",
    color: "bg-amber-50 border-amber-200 text-amber-700",
    icon: Sun,
  },
  Evening: {
    time: "03:00 PM – 11:00 PM",
    color: "bg-blue-50 border-blue-200 text-blue-700",
    icon: Sunset,
  },
  Night: {
    time: "11:00 PM – 07:00 AM",
    color: "bg-violet-50 border-violet-200 text-violet-700",
    icon: Moon,
  },
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

function getWeekStart(date: Date) {
  const result = new Date(date);
  const day = result.getDay();
  result.setDate(result.getDate() + (day === 0 ? -6 : 1 - day));
  result.setHours(0, 0, 0, 0);
  return result;
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
  });
}

export default function ShiftSchedules() {
  const [shifts, setShifts] = useState(initialShifts);
  const [weekStart, setWeekStart] = useState(() => getWeekStart(new Date()));
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingShift, setEditingShift] = useState<Shift | null>(null);

  const [form, setForm] = useState({
    employeeId: "",
    day: "0",
    shift: "Morning" as ShiftType,
  });

  const weekDates = useMemo(
    () =>
      Array.from({ length: 7 }, (_, index) => {
        const date = new Date(weekStart);
        date.setDate(weekStart.getDate() + index);
        return date;
      }),
    [weekStart]
  );

  const filteredShifts = useMemo(() => {
    return shifts.filter((shift) => {
      const matchesDepartment =
        departmentFilter === "All Departments" ||
        shift.department === departmentFilter;

      const matchesSearch =
        shift.employee.toLowerCase().includes(search.toLowerCase()) ||
        shift.employeeId.toLowerCase().includes(search.toLowerCase());

      return matchesDepartment && matchesSearch;
    });
  }, [shifts, departmentFilter, search]);

  const totalAssigned = filteredShifts.length;
  const morningCount = filteredShifts.filter((s) => s.shift === "Morning").length;
  const eveningCount = filteredShifts.filter((s) => s.shift === "Evening").length;
  const nightCount = filteredShifts.filter((s) => s.shift === "Night").length;

  const openAddModal = () => {
    setEditingShift(null);
    setForm({ employeeId: "", day: "0", shift: "Morning" });
    setShowModal(true);
  };

  const openEditModal = (shift: Shift) => {
    setEditingShift(shift);
    setForm({
      employeeId: shift.employeeId,
      day: String(shift.day),
      shift: shift.shift,
    });
    setShowModal(true);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const employee = employees.find((item) => item.id === form.employeeId);
    if (!employee) return;

    if (editingShift) {
      setShifts((previous) =>
        previous.map((item) =>
          item.id === editingShift.id
            ? {
                ...item,
                employee: employee.name,
                employeeId: employee.id,
                designation: employee.designation,
                department: employee.department,
                day: Number(form.day),
                shift: form.shift,
              }
            : item
        )
      );
    } else {
      const newShift: Shift = {
        id: Date.now(),
        employee: employee.name,
        employeeId: employee.id,
        designation: employee.designation,
        department: employee.department,
        day: Number(form.day),
        shift: form.shift,
      };

      setShifts((previous) => [...previous, newShift]);
    }

    setShowModal(false);
  };

  const deleteShift = (id: number) => {
    setShifts((previous) => previous.filter((shift) => shift.id !== id));
  };

  const changeWeek = (amount: number) => {
    setWeekStart((previous) => {
      const next = new Date(previous);
      next.setDate(next.getDate() + amount * 7);
      return next;
    });
  };

  const getShiftForDay = (day: number, type: ShiftType) =>
    filteredShifts.filter((shift) => shift.day === day && shift.shift === type);

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            Employee Management <span>/</span>
            <span className="text-slate-700">Shift Schedules</span>
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Shift Schedules
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Plan and manage employee work shifts across hospital departments.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Assign Shift
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Assignments"
          value={totalAssigned}
          subtitle="Visible shift assignments"
          icon={Users}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Morning Shift"
          value={morningCount}
          subtitle="07:00 AM – 03:00 PM"
          icon={Sun}
          color="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="Evening Shift"
          value={eveningCount}
          subtitle="03:00 PM – 11:00 PM"
          icon={Sunset}
          color="bg-cyan-50 text-cyan-600"
        />
        <StatCard
          title="Night Shift"
          value={nightCount}
          subtitle="11:00 PM – 07:00 AM"
          icon={Moon}
          color="bg-violet-50 text-violet-600"
        />
      </div>

      {/* Schedule controls */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:flex-row xl:items-center">
        <div>
          <h2 className="font-semibold text-slate-800">Weekly Schedule</h2>
          <p className="mt-1 text-sm text-slate-500">
            View employee assignments for the selected week.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-1">
            <button
              onClick={() => changeWeek(-1)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              aria-label="Previous week"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="min-w-40 text-center text-sm font-semibold text-slate-700">
              {formatDate(weekDates[0])} – {formatDate(weekDates[6])}
            </span>
            <button
              onClick={() => changeWeek(1)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              aria-label="Next week"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <button
            onClick={() => setWeekStart(getWeekStart(new Date()))}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            Today
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search employee or ID..."
            className={`${inputClass} pl-10`}
          />
        </div>

        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
          className={`${inputClass} sm:w-64`}
        >
          <option>All Departments</option>
          <option>Cardiology</option>
          <option>Emergency</option>
          <option>Laboratory</option>
          <option>Pediatrics</option>
          <option>Pharmacy</option>
          <option>Radiology</option>
        </select>
      </div>

      {/* Shift legend */}
      <div className="flex flex-wrap gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        {(["Morning", "Evening", "Night"] as ShiftType[]).map((type) => {
          const config = shiftConfig[type];
          const Icon = config.icon;

          return (
            <div key={type} className="flex items-center gap-2">
              <div className={`rounded-lg border p-2 ${config.color}`}>
                <Icon size={16} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700">{type}</p>
                <p className="text-xs text-slate-400">{config.time}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Weekly calendar */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="font-semibold text-slate-800">
              Employee Shift Calendar
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Select an assignment to edit or remove it.
            </p>
          </div>
          <CalendarDays className="text-slate-400" size={20} />
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[1050px]">
            <div className="grid grid-cols-[130px_repeat(7,minmax(0,1fr))] border-b border-slate-100 bg-slate-50">
              <div className="px-4 py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Shift
              </div>

              {weekDates.map((date, index) => (
                <div
                  key={index}
                  className="border-l border-slate-100 px-3 py-3 text-center"
                >
                  <p className="text-xs font-medium text-slate-400">
                    {weekdays[index].slice(0, 3)}
                  </p>
                  <p className="mt-1 text-lg font-bold text-slate-800">
                    {date.getDate()}
                  </p>
                </div>
              ))}
            </div>

            {(["Morning", "Evening", "Night"] as ShiftType[]).map((type) => {
              const config = shiftConfig[type];
              const Icon = config.icon;

              return (
                <div
                  key={type}
                  className="grid grid-cols-[130px_repeat(7,minmax(0,1fr))] border-b border-slate-100 last:border-0"
                >
                  <div className="flex flex-col justify-center border-r border-slate-100 bg-slate-50/60 p-4">
                    <div className={`mb-2 w-fit rounded-lg border p-2 ${config.color}`}>
                      <Icon size={17} />
                    </div>
                    <p className="text-sm font-semibold text-slate-800">
                      {type}
                    </p>
                    <p className="mt-1 text-[10px] leading-4 text-slate-400">
                      {config.time}
                    </p>
                  </div>

                  {weekdays.map((_, dayIndex) => {
                    const dayShifts = getShiftForDay(dayIndex, type);

                    return (
                      <div
                        key={dayIndex}
                        className="min-h-36 space-y-2 border-r border-slate-100 p-2 last:border-r-0"
                      >
                        {dayShifts.map((shift) => (
                          <div
                            key={shift.id}
                            className={`group relative rounded-lg border p-2.5 ${config.color}`}
                          >
                            <p className="truncate text-xs font-semibold">
                              {shift.employee}
                            </p>
                            <p className="mt-1 truncate text-[10px] opacity-75">
                              {shift.department}
                            </p>

                            <div className="mt-2 flex justify-between">
                              <button
                                onClick={() => openEditModal(shift)}
                                className="text-[10px] font-semibold underline"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => deleteShift(shift.id)}
                                className="text-[10px] font-semibold underline"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ))}

                        {dayShifts.length === 0 && (
                          <div className="flex h-full min-h-28 items-center justify-center">
                            <span className="text-xs text-slate-300">—</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-400">
          {filteredShifts.length} assignments displayed for this weekly view.
        </div>
      </div>

      {/* Assign / Edit modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {editingShift ? "Edit Shift Assignment" : "Assign New Shift"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Choose an employee, day, and shift.
                </p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              <label className="block text-sm font-medium text-slate-700">
                Employee *
                <select
                  required
                  value={form.employeeId}
                  onChange={(e) =>
                    setForm({ ...form, employeeId: e.target.value })
                  }
                  className={`${inputClass} mt-2`}
                >
                  <option value="">Select employee</option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name} — {employee.department}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm font-medium text-slate-700">
                Day of Week *
                <select
                  value={form.day}
                  onChange={(e) => setForm({ ...form, day: e.target.value })}
                  className={`${inputClass} mt-2`}
                >
                  {weekdays.map((day, index) => (
                    <option key={day} value={index}>
                      {day}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm font-medium text-slate-700">
                Shift Type *
                <select
                  value={form.shift}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      shift: e.target.value as ShiftType,
                    })
                  }
                  className={`${inputClass} mt-2`}
                >
                  <option value="Morning">Morning — 07 AM to 03 PM</option>
                  <option value="Evening">Evening — 03 PM to 11 PM</option>
                  <option value="Night">Night — 11 PM to 07 AM</option>
                </select>
              </label>

              <div className="rounded-xl bg-blue-50 p-4">
                <div className="flex items-center gap-2 text-blue-700">
                  <Clock3 size={17} />
                  <span className="text-sm font-semibold">
                    {shiftConfig[form.shift].time}
                  </span>
                </div>
                <p className="mt-1 text-xs text-blue-600">
                  Scheduled working duration: 8 hours
                </p>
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
                  {editingShift ? "Save Changes" : "Assign Shift"}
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
