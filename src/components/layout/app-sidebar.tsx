import { NavLink } from "react-router-dom";
import { Truck } from "lucide-react";
import { navigationItems } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function AppSidebar() {
  return (
    <aside className="hidden h-screen w-72 shrink-0 border-l bg-slate-950 text-white lg:sticky lg:top-0 lg:flex lg:flex-col">
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-slate-950">
          <Truck className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <p className="text-lg font-black tracking-wide">TOP</p>
          <p className="text-xs text-slate-300">Transport Operations Platform</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink key={item.path} to={item.path} end={item.path === "/"} className={({ isActive }) => cn("flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white", isActive && "bg-white text-slate-950 shadow-sm hover:bg-white hover:text-slate-950")}>
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-4 text-xs text-slate-300">
        <p className="font-semibold text-white">TOP Operations</p>
        <p className="mt-1 leading-5">بيئة تأسيسية قابلة للتوسع لوحدات النقل الثقيل.</p>
      </div>
    </aside>
  );
}
