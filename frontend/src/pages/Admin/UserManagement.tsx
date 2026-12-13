
import { useMemo, useState } from "react";
import {
  Activity,
  Search,
  Plus,
  Users,
  UserCheck,
  UserX,
  Clock3,
  MoreHorizontal,
  Pencil,
  Trash2,
  ShieldCheck,
  X,
  Eye,
  EyeOff,
  Mail,
  Phone,
  Building2,
  BriefcaseMedical,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  Filter,
} from "lucide-react";
import { UserRegister } from "@/components/services/userAuthService";

type UserRole =
  | "Administrator"
  | "Doctor"
  | "Nurse"
  | "Receptionist"
  | "Pharmacist"
  | "Accountant"
  | "HR Manager";

type UserStatus = "Active" | "Inactive" | "Pending";

type HospitalUser = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  department: string;
  status: UserStatus;
  joined: string;
};

const initialUsers: HospitalUser[] = [
  {
    id: "USR-1001",
    fullName: "Dr. James Wilson",
    email: "james.wilson@carepoint.com",
    phone: "+91 98765 43210",
    role: "Doctor",
    department: "Cardiology",
    status: "Active",
    joined: "12 Dec 2026",
  },
  {
    id: "USR-1002",
    fullName: "Sarah Johnson",
    email: "sarah.j@carepoint.com",
    phone: "+91 98765 12345",
    role: "Nurse",
    department: "Emergency",
    status: "Active",
    joined: "10 Dec 2026",
  },
  {
    id: "USR-1003",
    fullName: "Michael Brown",
    email: "michael@carepoint.com",
    phone: "+91 99887 77665",
    role: "Receptionist",
    department: "Front Office",
    status: "Pending",
    joined: "09 Dec 2026",
  },
  {
    id: "USR-1004",
    fullName: "Emily Davis",
    email: "emily.d@carepoint.com",
    phone: "+91 98765 55443",
    role: "Pharmacist",
    department: "Pharmacy",
    status: "Active",
    joined: "08 Dec 2026",
  },
  {
    id: "USR-1005",
    fullName: "Robert Taylor",
    email: "robert@carepoint.com",
    phone: "+91 91234 56789",
    role: "Accountant",
    department: "Finance",
    status: "Inactive",
    joined: "05 Dec 2026",
  },
  {
    id: "USR-1006",
    fullName: "Olivia Martin",
    email: "olivia@carepoint.com",
    phone: "+91 99876 54321",
    role: "HR Manager",
    department: "Human Resources",
    status: "Active",
    joined: "02 Dec 2026",
  },
];

const roles: UserRole[] = [
  "Administrator",
  "Doctor",
  "Nurse",
  "Receptionist",
  "Pharmacist",
  "Accountant",
  "HR Manager",
];

const departments = [
  "Administration",
  "Cardiology",
  "Emergency",
  "Front Office",
  "Pharmacy",
  "Finance",
  "Human Resources",
  "General Medicine",
  "Laboratory",
  "Radiology",
  "Other",
];

const emptyForm = {
  fullName: "",
  email: "",
  phone: "",
  role: "Doctor" as UserRole,
  department: "General Medicine",
  password: "",
  confirmPassword: "",
  status: "Active" as UserStatus,
};

function StatusBadge({ status }: { status: UserStatus }) {
  const styles: Record<UserStatus, string> = {
    Active: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    Inactive: "bg-slate-100 text-slate-600 ring-slate-500/20",
    Pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${styles[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(-2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
      {initials}
    </div>
  );
}

export default function UserManagement() {
  const [users, setUsers] = useState<HospitalUser[]>(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All roles");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [showModal, setShowModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  console.log(form)
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const stats = useMemo(
    () => [
      {
        label: "Total users",
        value: users.length,
        icon: Users,
        color: "bg-blue-50 text-blue-600",
      },
      {
        label: "Active users",
        value: users.filter((u) => u.status === "Active").length,
        icon: UserCheck,
        color: "bg-emerald-50 text-emerald-600",
      },
      {
        label: "Inactive users",
        value: users.filter((u) => u.status === "Inactive").length,
        icon: UserX,
        color: "bg-slate-100 text-slate-600",
      },
      {
        label: "Pending activation",
        value: users.filter((u) => u.status === "Pending").length,
        icon: Clock3,
        color: "bg-amber-50 text-amber-600",
      },
    ],
    [users]
  );

  const filteredUsers = users.filter((user) => {
    const query = search.toLowerCase();

    const matchesSearch =
      user.fullName.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.id.toLowerCase().includes(query);

    const matchesRole =
      roleFilter === "All roles" || user.role === roleFilter;

    const matchesStatus =
      statusFilter === "All statuses" || user.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setShowModal(true);
  };

  const openEditModal = (user: HospitalUser) => {
    setEditingId(user.id);
    setForm({
      ...user,
      password: "",
      confirmPassword: "",
    });
    setError("");
    setShowModal(true);
    setOpenMenu(null);
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    setError("");

    setIsSubmitting(true)

    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    if (!editingId && !form.password) {
      setError("Please enter a temporary password.");
      return;
    }

    if (form.password && form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (
      users.some(
        (user) =>
          user.email.toLowerCase() === form.email.trim().toLowerCase() &&
          user.id !== editingId
      )
    ) {
      setError("An account with this email already exists.");
      return;
    }

    try {
      
      const data = await UserRegister(form);
      if(data){
        setSuccess(true);
      }

    } catch (error) {
      error instanceof Error? error.message : "unknown error occur please try again";

    }finally{
      setIsSubmitting(false)
    }

    if (editingId) {
      setUsers((prev) =>
        prev.map((user) =>
          user.id === editingId
            ? {
                ...user,
                name: form.fullName.trim(),
                email: form.email.trim(),
                phone: form.phone.trim(),
                role: form.role,
                department: form.department,
                status: form.status,
              }
            : user
        )
      );
    } else {
      const newUser: HospitalUser = {
        id: `USR-${Date.now().toString().slice(-6)}`,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        role: form.role,
        department: form.department,
        status: form.status,
        joined: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };

      setUsers((prev) => [newUser, ...prev]);
    }

    setShowModal(false);
    setForm(emptyForm);
    setEditingId(null);
  };

  const toggleStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id
          ? {
              ...user,
              status: user.status === "Active" ? "Inactive" : "Active",
            }
          : user
      )
    );
    setOpenMenu(null);
  };

  const deleteUser = (id: string) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    setUsers((prev) => prev.filter((user) => user.id !== id));
    setOpenMenu(null);
  };

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <span>Administration</span>
            <span>/</span>
            <span className="font-medium text-blue-600">User Management</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            User Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Create accounts, assign roles and manage hospital staff access.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Create new user
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={21} />
                </div>
                <Activity size={17} className="text-slate-300" />
              </div>
              <p className="mt-4 text-sm font-medium text-slate-500">
                {stat.label}
              </p>
              <p className="mt-1 text-3xl font-bold text-slate-900">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* User table */}
      <div className="overflow-visible rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-bold text-slate-900">Hospital users</h2>
            <p className="mt-1 text-sm text-slate-500">
              Manage all registered hospital accounts.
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
                placeholder="Search users..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-50 sm:w-64"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400"
            >
              <option>All roles</option>
              {roles.map((role) => (
                <option key={role}>{role}</option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400"
            >
              <option>All statuses</option>
              <option>Active</option>
              <option>Inactive</option>
              <option>Pending</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50/80">
              <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-4">User</th>
                <th className="px-5 py-4">Role</th>
                <th className="px-5 py-4">Department</th>
                <th className="px-5 py-4">Phone</th>
                <th className="px-5 py-4">Joined</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="transition hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={user.fullName} />
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {user.fullName}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {user.email}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          {user.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700">
                      <ShieldCheck size={15} className="text-blue-500" />
                      {user.role}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {user.department}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {user.phone}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-500">
                    {user.joined}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={user.status} />
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={() =>
                          setOpenMenu(openMenu === user.id ? null : user.id)
                        }
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                        aria-label={`Actions for ${user.fullName}`}
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      {openMenu === user.id && (
                        <div className="absolute right-0 z-20 mt-1 w-48 rounded-xl border border-slate-200 bg-white p-1.5 text-left shadow-xl">
                          <button
                            onClick={() => openEditModal(user)}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                          >
                            <Pencil size={15} /> Edit user
                          </button>
                          <button
                            onClick={() => toggleStatus(user.id)}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                          >
                            {user.status === "Active" ? (
                              <UserX size={15} />
                            ) : (
                              <UserCheck size={15} />
                            )}
                            {user.status === "Active"
                              ? "Deactivate"
                              : "Activate"}
                          </button>
                          <div className="my-1 border-t border-slate-100" />
                          <button
                            onClick={() => deleteUser(user.id)}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={15} /> Delete user
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-14 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                      <Users size={22} />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-slate-700">
                      No users found
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>
            Showing {filteredUsers.length} of {users.length} users
          </span>
          <span>Sample data · Connect your API to load real users</span>
        </div>
      </div>

      {/* Create / Edit User Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/40 p-4 backdrop-blur-[2px]">
          <div className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {editingId ? "Edit user account" : "Create new user"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {editingId
                    ? "Update the user's account information and access."
                    : "Add a new staff member to the hospital system."}
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="max-h-[70vh] space-y-6 overflow-y-auto px-6 py-6">
                {/* Personal details */}
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                      <Users size={17} />
                    </div>
                    <h3 className="font-semibold text-slate-900">
                      Personal information
                    </h3>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Full name <span className="text-red-500">*</span>
                      </label>
                      <input
                        required
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        placeholder="Enter full name"
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Email address <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail
                          size={16}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                          required
                          type="email"
                          value={form.email}
                         onChange={(e)=> setForm({
                          ...form, email: e.target.value
                         }) }
                          placeholder="name@hospital.com"
                          className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Phone number <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone
                          size={16}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                          required
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                          }
                          placeholder="+91 00000 00000"
                          className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                <div className="border-t border-slate-100" />

                {/* Role details */}
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <div className="rounded-lg bg-violet-50 p-2 text-violet-600">
                      <BriefcaseMedical size={17} />
                    </div>
                    <h3 className="font-semibold text-slate-900">
                      Role and department
                    </h3>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        User role
                      </label>
                      <select
                        value={form.role}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            role: e.target.value as UserRole,
                          })
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-400"
                      >
                        {roles.map((role) => (
                          <option key={role}>{role}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Department
                      </label>
                      <div className="relative">
                        <Building2
                          size={16}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <select
                          value={form.department}
                          onChange={(e) =>
                            setForm({ ...form, department: e.target.value })
                          }
                          className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-400"
                        >
                          {departments.map((department) => (
                            <option key={department}>{department}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Account status
                      </label>
                      <select
                        value={form.status}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            status: e.target.value as UserStatus,
                          })
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-400"
                      >
                        <option>Active</option>
                        <option>Inactive</option>
                        <option>Pending</option>
                      </select>
                    </div>
                  </div>
                </section>

                <div className="border-t border-slate-100" />

                {/* Login credentials */}
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
                      <KeyRound size={17} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        Login credentials
                      </h3>
                      <p className="text-xs text-slate-500">
                        {editingId
                          ? "Leave blank to keep the existing password."
                          : "Set a temporary password for the new account."}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        {editingId ? "New password" : "Temporary password"}
                        {!editingId && (
                          <span className="text-red-500"> *</span>
                        )}
                      </label>
                      <div className="relative">
                        <input
                          required={!editingId}
                          type={showPassword ? "text" : "password"}
                          value={form.password}
                          onChange={(e) =>
                            setForm({ ...form, password: e.target.value })
                          }
                          placeholder="Minimum 8 characters"
                          className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-11 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                          aria-label="Toggle password visibility"
                        >
                          {showPassword ? (
                            <EyeOff size={17} />
                          ) : (
                            <Eye size={17} />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Confirm password
                        {!editingId && (
                          <span className="text-red-500"> *</span>
                        )}
                      </label>
                      <input
                        required={!editingId || !!form.password}
                        type={showPassword ? "text" : "password"}
                        value={form.confirmPassword}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            confirmPassword: e.target.value,
                          })
                        }
                        placeholder="Confirm password"
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                      />
                    </div>
                  </div>
                </section>

                {error && (
                  <div className="flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                    <AlertCircle size={17} className="shrink-0" />
                    {error}
                  </div>
                )}

                <div className="flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs leading-5 text-blue-700">
                  <ShieldCheck size={17} className="mt-0.5 shrink-0" />
                  <p>
                    User roles determine access to hospital modules. Make sure
                    the assigned role and department are correct before
                    creating the account.
                  </p>
                </div>
              </div>

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-4 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <CheckCircle2 size={17} />
                  {editingId ? "Save changes" : "Create account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
