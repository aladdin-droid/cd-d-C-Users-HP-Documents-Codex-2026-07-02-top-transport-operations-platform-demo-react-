import type { ReactNode } from "react";
import type { StatusTone } from "@/types/operations";
import { cn } from "@/lib/utils";

const toneClass: Record<StatusTone, string> = {
  neutral: "bg-muted text-muted-foreground ring-muted",
  success: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  warning: "bg-amber-50 text-amber-700 ring-amber-200",
  danger: "bg-red-50 text-red-700 ring-red-200",
  info: "bg-cyan-50 text-cyan-700 ring-cyan-200",
};

interface BadgeProps {
  children: ReactNode;
  tone?: StatusTone;
  className?: string;
}

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset", toneClass[tone], className)}>{children}</span>;
}
