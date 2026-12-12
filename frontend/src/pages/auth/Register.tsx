
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import { RegisterUser } from "@/components/services/authService";

export interface RegisterForm  {
  fullName: string;
  email: string;
  organization: string;
  role: string;
  password: string;
  confirmPassword: string;
};

export default function Register() {
  const [form, setForm] = useState<RegisterForm>({
    fullName: "",
    email: "",
    organization: "",
    role: "Hospital administrator",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false)


  //to handle the form
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };


// to handle the submission
  async function handleSubmit (e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    setIsSubmitting(true);

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Registration API will be connected here.

    try {

        const data = await RegisterUser(form);
        if(data){
          setSuccess("Registration successful");
        }
        
    } catch (error) {
        error instanceof Error ? error.message : "unknown error occur please try again";
    }finally{
        setIsSubmitting(false)
    }

   

   
  };

  const features = [
    "Organize patient and staff information",
    "Coordinate appointments and departments",
    "Keep billing and operations in view",
  ];

  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-[1.15fr_0.85fr]">
      {/* LEFT BRANDING PANEL */}
      <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 p-10 text-white lg:flex xl:p-14">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />

        {/* Brand */}
        <Link to="/adminDashboard" className="relative z-10 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10">
            <Activity className="h-7 w-7 text-cyan-300" />
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              CarePoint
            </h2>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-blue-300">
              Hospital Suite
            </p>
          </div>
        </Link>

        {/* Main content */}
        <div className="relative z-10 max-w-xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">
            Get started
          </p>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white xl:text-6xl">
            Bring your care teams together.
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-blue-100">
            Create a workspace for your hospital and bring everyday
            administrative workflows into one organized place.
          </p>

          <div className="mt-12 space-y-6">
            {features.map((feature, index) => (
              <div key={feature} className="flex items-center gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-400/30 bg-blue-400/10 text-xs font-bold text-cyan-200">
                  {index + 1}
                </div>

                <p className="text-sm font-medium text-blue-50">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <p className="relative z-10 text-xs text-blue-200/80">
          © 2026 CarePoint Hospital Management
        </p>
      </section>

      {/* RIGHT REGISTRATION SECTION */}
      <section className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-10 sm:px-10 lg:bg-white">
        <div className="w-full max-w-md">
          {/* Mobile brand */}
          <Link
            to="/"
            className="mb-10 flex items-center gap-3 lg:hidden"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-950">
              <Activity className="h-6 w-6 text-cyan-300" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                CarePoint
              </h2>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-blue-600">
                Hospital Suite
              </p>
            </div>
          </Link>

          {/* Form heading */}
          <div className="mb-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Create workspace access
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Create your account
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Set up your administrator profile to get started.
            </p>
          </div>

          {/* Success message */}
          {success ? (
            <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <CheckCircle2 className="h-7 w-7 text-green-600" />
              </div>

              <h2 className="text-xl font-bold text-slate-900">
                Account details submitted!
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Your registration form is ready. Connect your backend
                registration API to create your account.
              </p>

              <Link
                to="/"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Go to sign in <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Full name
                </label>

                <div className="relative">
                  <UserRound className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    className="h-12 w-full rounded-lg border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Work email
                </label>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@hospital.com"
                    required
                    className="h-12 w-full rounded-lg border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              {/* Organization */}
              <div>
                <label
                  htmlFor="organization"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Hospital / organization
                </label>

                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                  <input
                    id="organization"
                    name="organization"
                    type="text"
                    value={form.organization}
                    onChange={handleChange}
                    placeholder="Organization name"
                    required
                    className="h-12 w-full rounded-lg border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              {/* Role */}
              <div>
                <label
                  htmlFor="role"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Your role
                </label>

                <select
                  id="role"
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option>Hospital administrator</option>
                  <option>Doctor</option>
                  <option>Nurse</option>
                  <option>Receptionist</option>
                  <option>Billing staff</option>
                  <option>Pharmacist</option>
                  <option>Laboratory technician</option>
                </select>
              </div>

              {/* Password fields */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Password
                  </label>

                  <div className="relative">
                    <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Min. 8 characters"
                      minLength={8}
                      required
                      className="h-12 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-10 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Confirm password
                  </label>

                  <div className="relative">
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={form.confirmPassword}
                      onChange={handleChange}
                      placeholder="Repeat password"
                      required
                      className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 pr-10 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Error message */}
              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
              disabled ={isSubmitting}
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
               {
                isSubmitting? "please wait..": "Create account"
               } 
                <ArrowRight className="h-4 w-4" />
              </button>

              {/* Login link */}
              <p className="pt-2 text-center text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  to="/"
                  className="font-semibold text-blue-600 hover:text-blue-800"
                >
                  Sign in
                </Link>
              </p>

              <p className="pt-1 text-center text-xs text-slate-400">
                Demo interface — registration is not connected to a server yet.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
