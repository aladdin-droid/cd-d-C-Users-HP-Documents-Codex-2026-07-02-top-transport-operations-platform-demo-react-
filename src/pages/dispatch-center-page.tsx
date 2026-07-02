import { Filter, Search, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { PageShell } from "@/components/common/page-shell";
import { activeTrips, dispatchAlerts, fleetStatus, readySalesOrders } from "@/mock/dispatch";
import type { SalesOrder } from "@/types/operations";

const priorityTone = { "عادي": "neutral", "مرتفع": "warning", "عاجل": "danger" } as const;
const severityTone = { "متوسط": "info", "مرتفع": "warning", "حرج": "danger" } as const;
const selectedTrip = activeTrips[0];

function SalesOrderRow({ order }: { order: SalesOrder }) {
  return (
    <div className="grid gap-3 rounded-md border bg-white p-4 md:grid-cols-[1fr_1fr_auto] md:items-center">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-black text-slate-950">{order.id}</p>
          <Badge tone={priorityTone[order.priority]}>{order.priority}</Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{order.customer}</p>
      </div>
      <div className="text-sm">
        <p className="font-semibold">{order.route}</p>
        <p className="mt-1 text-muted-foreground">{order.cargo} - {order.readiness}</p>
      </div>
      <Button variant="outline" size="sm">تجهيز</Button>
    </div>
  );
}

export function DispatchCenterPage() {
  return (
    <PageShell title="مركز التوزيع" description="شاشة التشغيل المحورية لإسناد الرحلات ومتابعة الأوامر الجاهزة والأسطول والتنبيهات، ببيانات Mock فقط في هذه المرحلة." actions={<Button size="lg" className="shadow-soft"><Truck className="h-5 w-5" />إسناد رحلة</Button>}>
      <Card>
        <CardContent className="grid gap-3 p-4 lg:grid-cols-[1fr_auto_auto]">
          <div className="relative">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pr-9" placeholder="بحث في أوامر البيع، الرحلات، السائقين، المعدات" />
          </div>
          <Select aria-label="فلتر الحالة" defaultValue="all">
            <option value="all">كل الحالات</option>
            <option value="ready">جاهز للتنفيذ</option>
            <option value="active">رحلات نشطة</option>
            <option value="alerts">مع تنبيهات</option>
          </Select>
          <Button variant="outline"><Filter className="h-4 w-4" />الفلاتر</Button>
        </CardContent>
      </Card>
      <div className="grid gap-4 xl:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-4">
          <Card>
            <CardHeader><CardTitle>أوامر البيع الجاهزة للتنفيذ</CardTitle><CardDescription>قائمة أولية للأوامر المرشحة للإسناد.</CardDescription></CardHeader>
            <CardContent className="space-y-3">{readySalesOrders.map((order) => <SalesOrderRow key={order.id} order={order} />)}</CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>الرحلات النشطة</CardTitle><CardDescription>متابعة سريعة للرحلات المفتوحة حاليًا.</CardDescription></CardHeader>
            <CardContent className="space-y-3">
              {activeTrips.map((trip) => (
                <div key={trip.id} className="rounded-md border bg-white p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><p className="font-black text-slate-950">{trip.id} - {trip.customer}</p><p className="mt-1 text-sm text-muted-foreground">{trip.route} | {trip.driver} | {trip.truck}</p></div>
                    <Badge tone="info">{trip.status}</Badge>
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-primary" style={{ width: trip.progress + "%" }} /></div>
                  <p className="mt-2 text-xs text-muted-foreground">نسبة التقدم {trip.progress}% - الوصول المتوقع {trip.eta}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
        <aside className="space-y-4">
          <Card>
            <CardHeader><CardTitle>تفاصيل الرحلة المختارة</CardTitle><CardDescription>لوحة جانبية مخصصة للتفاصيل عند اختيار رحلة.</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-md bg-slate-50 p-4"><p className="text-xs text-muted-foreground">رقم الرحلة</p><p className="mt-1 text-xl font-black">{selectedTrip.id}</p></div>
              <div className="grid gap-3 text-sm">
                <div className="flex justify-between gap-3"><span className="text-muted-foreground">العميل</span><strong>{selectedTrip.customer}</strong></div>
                <div className="flex justify-between gap-3"><span className="text-muted-foreground">السائق</span><strong>{selectedTrip.driver}</strong></div>
                <div className="flex justify-between gap-3"><span className="text-muted-foreground">المعدة</span><strong>{selectedTrip.truck}</strong></div>
                <div className="flex justify-between gap-3"><span className="text-muted-foreground">المسار</span><strong>{selectedTrip.route}</strong></div>
                <div className="flex justify-between gap-3"><span className="text-muted-foreground">الحالة</span><strong>{selectedTrip.status}</strong></div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>حالة الأسطول</CardTitle></CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">{fleetStatus.map((item) => <div key={item.label} className="rounded-md border bg-white p-4"><Badge tone={item.tone}>{item.label}</Badge><p className="mt-3 text-2xl font-black">{item.count}</p></div>)}</CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>تنبيهات التوزيع</CardTitle></CardHeader>
            <CardContent className="space-y-3">{dispatchAlerts.map((alert) => <div key={alert.id} className="rounded-md border bg-white p-3"><div className="flex items-center justify-between gap-2"><p className="text-sm font-bold">{alert.title}</p><Badge tone={severityTone[alert.severity]}>{alert.severity}</Badge></div><p className="mt-2 text-xs leading-5 text-muted-foreground">{alert.description}</p></div>)}</CardContent>
          </Card>
        </aside>
      </div>
    </PageShell>
  );
}
