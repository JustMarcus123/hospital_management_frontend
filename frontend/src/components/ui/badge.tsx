import { cn } from "../../lib/utils";
type Props = {
  children: React.ReactNode;
  tone?: "green" | "blue" | "amber" | "red" | "gray";
  className?: string;
};
const tones = {
  green: "bg-emerald-50 text-emerald-700",
  blue: "bg-blue-50 text-blue-700",
  amber: "bg-amber-50 text-amber-700",
  red: "bg-rose-50 text-rose-700",
  gray: "bg-slate-100 text-slate-600",
};
export function Badge({ children, tone = "gray", className }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
