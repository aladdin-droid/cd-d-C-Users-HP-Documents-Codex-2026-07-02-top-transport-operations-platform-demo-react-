import { ArrowUpRight, CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { MetricCard as MetricCardType, StatusTone } from "@/types/operations";
import { cn } from "@/lib/utils";

const toneStyle: Record<StatusTone, string> = {
  neutral: "bg-slate-100 text-slate-600",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-red-50 text-red-700",
  info: "bg-cyan-50 text-cyan-700",
};

const toneIcon = { neutral: Info, success: CircleCheck, warning: TriangleAlert, danger: CircleAlert, info: ArrowUpRight };

interface MetricCardProps { metric: MetricCardType; }

export function MetricCard({ metric }: MetricCardProps) {
  const Icon = toneIcon[metric.tone];
  return (
    <Card className="overflow-hidden">
      <CardContent className="flex items-start justify-between gap-4 p-5">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
          <p className="mt-3 text-3xl font-black text-slate-950">{metric.value}</p>
          <p className="mt-2 text-xs text-muted-foreground">{metric.helper}</p>
        </div>
        <div className={cn("flex h-11 w-11 items-center justify-center rounded-lg", toneStyle[metric.tone])}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </CardContent>
    </Card>
  );
}
