import {
  Activity,
  ArrowUpRight,
  BedDouble,
  CalendarCheck,
  CircleDollarSign,
  Clock3,
  Users,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import PageHeader from "../components/shared/PageHeader";
import { appointments, doctors } from "../data/mock";
const stats = [
  {
    label: "Total patients",
    value: "2,845",
    change: "+12.8%",
    icon: Users,
    color: "bg-blue-50 text-blue-600",
  },
  {
    label: "Appointments",
    value: "184",
    change: "+8.2%",
    icon: CalendarCheck,
    color: "bg-violet-50 text-violet-600",
  },
  {
    label: "Available beds",
    value: "42 / 120",
    change: "35% occupied",
    icon: BedDouble,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Total revenue",
    value: "₹8,42,500",
    change: "+14.6%",
    icon: CircleDollarSign,
    color: "bg-amber-50 text-amber-600",
  },
];
export default function Dashboard() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Here’s what’s happening at your hospital today."
        action={<Badge tone="green">● System operational</Badge>}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">{s.label}</p>
                  <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                    {s.value}
                  </p>
                </div>
                <div
                  className={`grid h-11 w-11 place-items-center rounded-xl ${s.color}`}
                >
                  <s.icon size={21} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-emerald-600">
                <ArrowUpRight size={14} />
                {s.change}
                <span className="font-normal text-slate-400">
                  vs last month
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-6 grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Patient overview</CardTitle>
              <p className="mt-1 text-xs text-slate-400">
                Patient visits over the last 7 days
              </p>
            </div>
            <Badge tone="blue">This week</Badge>
          </CardHeader>
          <CardContent>
            <div className="flex h-64 items-end justify-between gap-3 border-b border-slate-100 px-2 pb-2 pt-5">
              {[
                { d: "Mon", v: 45 },
                { d: "Tue", v: 67 },
                { d: "Wed", v: 53 },
                { d: "Thu", v: 82 },
                { d: "Fri", v: 62 },
                { d: "Sat", v: 92 },
                { d: "Sun", v: 38 },
              ].map((x) => (
                <div
                  key={x.d}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className="w-full rounded-t-lg bg-blue-500/90 transition hover:bg-blue-600"
                      style={{ height: `${x.v}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400">{x.d}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <span className="h-2 w-2 rounded-full bg-blue-500" /> Patient
              visits{" "}
              <span className="ml-auto font-semibold text-slate-700">
                1,284 total
              </span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Department capacity</CardTitle>
              <p className="mt-1 text-xs text-slate-400">
                Current bed occupancy
              </p>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            {[
              { n: "Cardiology", v: 78, c: "bg-blue-500" },
              { n: "Neurology", v: 56, c: "bg-violet-500" },
              { n: "Orthopedics", v: 42, c: "bg-emerald-500" },
              { n: "Pediatrics", v: 64, c: "bg-amber-500" },
            ].map((d) => (
              <div key={d.n}>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-medium text-slate-700">{d.n}</span>
                  <span className="text-slate-400">{d.v}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${d.c}`}
                    style={{ width: `${d.v}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <div className="mt-6 grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Upcoming appointments</CardTitle>
              <p className="mt-1 text-xs text-slate-400">
                Today’s patient schedule
              </p>
            </div>
            <a
              href="/appointments"
              className="text-xs font-semibold text-blue-600"
            >
              View all
            </a>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="pb-3 font-semibold">Time</th>
                  <th className="pb-3 font-semibold">Patient</th>
                  <th className="pb-3 font-semibold">Doctor</th>
                  <th className="pb-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a) => (
                  <tr key={a.time} className="border-b last:border-0">
                    <td className="py-3 text-xs text-slate-500">{a.time}</td>
                    <td className="py-3 font-semibold text-slate-700">
                      {a.name}
                    </td>
                    <td className="py-3 text-xs text-slate-500">{a.doctor}</td>
                    <td className="py-3">
                      <Badge
                        tone={
                          a.status === "Confirmed"
                            ? "green"
                            : a.status === "Waiting"
                              ? "amber"
                              : "red"
                        }
                      >
                        {a.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Medical team</CardTitle>
              <p className="mt-1 text-xs text-slate-400">Doctor availability</p>
            </div>
            <Activity size={17} className="text-slate-400" />
          </CardHeader>
          <CardContent className="space-y-4">
            {doctors.map((d) => (
              <div key={d.name} className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                  {d.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {d.name}
                  </p>
                  <p className="text-xs text-slate-400">
                    {d.specialty} · {d.patients} patients
                  </p>
                </div>
                <Badge
                  tone={
                    d.status === "Available"
                      ? "green"
                      : d.status === "In surgery"
                        ? "amber"
                        : "gray"
                  }
                >
                  {d.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <p className="mt-8 text-center text-xs text-slate-400">
        CarePoint Hospital Management · Demo data for frontend development
      </p>
    </>
  );
}
