
import { useState, type FormEvent, type ChangeEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Users,
  CalendarCheck,
} from "lucide-react";
import { LoginUser } from "@/components/services/authService";
import { useAuth } from "@/context/AuthContext";
import { RoleHome } from "@/components/RoleHomes";


type LoginForm = {
  email: string;
  password: string;
};

export default function Login() {
  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting ] = useState(false)


  const navigate = useNavigate()


  const {setUser}= useAuth()


  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  async function handleSubmit (e: FormEvent<HTMLFormElement>){
    e.preventDefault();
    setError("");

    setIsSubmitting(true)

    if (!form.email || !form.password) {
      setError("Please enter your email and password.");
      return;
    }

    // Connect your login API here.
    // Example: await loginApi(form);

    try {
      
      const data = await LoginUser(form)
      if(data){
        setSuccess(true)
      }
      setUser(data.user);

      const userRole = data.user?.role;

      window.setTimeout(()=>{
       const destination = RoleHome(userRole);
       navigate(destination,{replace: true});
      })
    } catch (error) {
       error instanceof Error ? error.message : "unknown error occur please try again";
    }finally{
      setIsSubmitting(false);
    }


    
  };

  const features = [
    {
      icon: Users,
      title: "Patient management",
      description: "Access patient records and information.",
    },
    {
      icon: CalendarCheck,
      title: "Appointment scheduling",
      description: "Manage appointments and care schedules.",
    },
    {
      icon: ShieldCheck,
      title: "Secure workspace",
      description: "Keep your hospital operations organized.",
    },
  ];

  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-[1.15fr_0.85fr]">
      {/* LEFT BRANDING PANEL */}
      <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 p-10 text-white lg:flex xl:p-14">

        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />

        {/* Brand */}
        <Link to="/" className="relative z-10 flex items-center gap-3">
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
            Welcome back
          </p>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white xl:text-6xl">
            Better care starts with better coordination.
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-blue-100">
            Your hospital workspace, patient information, and daily
            operations — all connected in one place.
          </p>

          {/* Features */}
          <div className="mt-12 space-y-7">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.title} className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-400/10">
                    <Icon className="h-5 w-5 text-cyan-300" />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {feature.title}
                    </h3>

                    <p className="mt-1 text-xs text-blue-200">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Copyright */}
        <p className="relative z-10 text-xs text-blue-200/80">
          © 2026 CarePoint Hospital Management
        </p>
      </section>

      {/* RIGHT LOGIN SECTION */}
      <section className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-10 sm:px-10 lg:bg-white">
        <div className="w-full max-w-md">

          {/* Mobile branding */}
          <Link
            to="/"
            className="mb-12 flex items-center gap-3 lg:hidden"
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
          <div className="mb-9">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Welcome back
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Sign in to CarePoint
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Enter your credentials to access your hospital workspace.
            </p>
          </div>

          {/* Success message */}
          {success ? (
            <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <CheckCircle2 className="h-7 w-7 text-green-600" />
              </div>

              <h2 className="text-xl font-bold text-slate-900">
                Login form submitted!
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Your form is ready. Connect your authentication API
                to verify credentials and establish a user session.
              </p>

              <button
                type="button"
                onClick={() => setSuccess(false)}
                className="mt-6 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Back to login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">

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
                    autoComplete="email"
                    required
                    className="h-12 w-full rounded-lg border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-xs font-semibold text-blue-600 hover:text-blue-800"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="h-12 w-full rounded-lg border border-slate-200 bg-white pl-12 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember me */}
              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-blue-600"
                  />
                  Remember me
                </label>
              </div>

              {/* Error message */}
              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                {isSubmitting? "please wait...":"Sign in"}
                
                <ArrowRight className="h-4 w-4" />
              </button>

              {/* Register link */}
              <p className="pt-3 text-center text-sm text-slate-500">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="font-semibold text-blue-600 hover:text-blue-800"
                >
                  Create account
                </Link>
              </p>

              {/* Demo notice */}
              <p className="pt-1 text-center text-xs text-slate-400">
                Demo interface — authentication is not connected to a server yet.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
