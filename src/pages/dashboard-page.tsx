import { MapPinned } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MetricCard } from "@/components/common/metric-card";
import { PageShell } from "@/components/common/page-shell";
import { dashboardAlerts, dashboardMetrics, recentActivities } from "@/mock/dashboard";

const severityTone = { "متوسط": "info", "مرتفع": "warning", "حرج": "danger" } as const;

export function DashboardPage() {
  return (
    <PageShell title="الرئيسية" description="نظرة تشغيلية موحدة على الرحلات والأسطول والتنبيهات اليومية باستخدام بيانات تجريبية قابلة للاستبدال لاحقًا.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {dashboardMetrics.map((metric) => <MetricCard key={metric.label} metric={metric} />)}
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <Card className="min-h-[360px] overflow-hidden">
          <CardHeader className="border-b bg-slate-50/80">
            <CardTitle>مساحة الخريطة المستقبلية</CardTitle>
            <CardDescription>مكان مخصص لعرض مواقع الرحلات، نقاط التحميل، مناطق الانتظار، والمسارات الحية.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="relative flex min-h-[290px] items-center justify-center bg-[linear-gradient(90deg,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(0deg,rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:34px_34px]">
              <div className="absolute inset-x-10 top-16 h-1 rounded-full bg-primary/30" />
              <div className="absolute bottom-20 left-20 h-1 w-52 rotate-[-18deg] rounded-full bg-secondary/70" />
              <div className="flex h-24 w-24 items-center justify-center rounded-full border bg-white shadow-soft">
                <MapPinned className="h-10 w-10 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>التنبيهات</CardTitle>
            <CardDescription>إشارات متابعة مختصرة لفريق التشغيل.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {dashboardAlerts.map((alert) => (
              <div key={alert.id} className="rounded-md border bg-white p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-bold">{alert.title}</p>
                  <Badge tone={severityTone[alert.severity]}>{alert.severity}</Badge>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{alert.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>آخر الأنشطة</CardTitle>
          <CardDescription>سجل مختصر للأحداث التشغيلية الأخيرة.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="rounded-md border bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-bold">{activity.title}</p>
                <Badge tone={activity.tone}>{activity.time}</Badge>
              </div>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{activity.description}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </PageShell>
  );
}
