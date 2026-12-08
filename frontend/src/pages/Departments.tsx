import PageHeader from "@/components/shared/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Building2, Plus } from "lucide-react";


const dept = [
  ["Cardiology", "Dr. Sarah Johnson", "12 beds", "78%"],
  ["Neurology", "Dr. Michael Chen", "18 beds", "56%"],
  ["Orthopedics", "Dr. Emily Davis", "24 beds", "42%"],
  ["Pediatrics", "Dr. James Wilson", "16 beds", "64%"],
  ["Dermatology", "Dr. Anna Patel", "10 beds", "32%"],
  ["General Medicine", "Dr. Robert Lee", "40 beds", "61%"],
];

export function Departments() {
  return (
    <>
      <PageHeader
        title="Departments"
        description="Hospital departments, staffing and bed capacity."
        action={
          <Button>
            <Plus size={17} /> Add department
          </Button>
        }
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {dept.map((d) => (
          <Card key={d[0]}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-600">
                  <Building2 size={20} />
                </div>
                <Badge tone="blue">{d[3]} occupied</Badge>
              </div>
              <h3 className="mt-4 font-bold text-slate-800">{d[0]}</h3>
              <p className="mt-1 text-xs text-slate-400">{d[1]}</p>
              <div className="mt-5 flex justify-between text-xs">
                <span className="text-slate-400">Bed capacity</span>
                <span className="font-semibold text-slate-700">{d[2]}</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-blue-500"
                  style={{ width: d[3] }}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}