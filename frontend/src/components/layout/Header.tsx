import { Bell, ChevronDown, Menu, Search } from "lucide-react";
import { Link } from "react-router-dom";
export default function Header() {
  return (
    <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur lg:px-9">
      <div className="flex items-center gap-3">
        <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden">
          <Menu size={20} />
        </button>
        <div className="relative hidden w-72 sm:block">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            placeholder="Search anything..."
            className="h-10 w-full rounded-xl border-0 bg-slate-100 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <p className="text-sm font-semibold text-slate-700 sm:hidden">
          CarePoint
        </p>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden text-right sm:block">
          <span className="block text-xs font-semibold text-slate-700">
            Saturday, December 5
          </span>
          <span className="text-[11px] text-slate-400">
            Good morning, Marcus
          </span>
        </span>
        <button className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100">
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
        </button>
        <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
          <Link to={"/register"}  className="grid h-9 w-9 place-items-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700" >
            MC
          </Link>
          <ChevronDown size={15} className="text-slate-400" />
        </div>
      </div>
    </header>
  );
}
