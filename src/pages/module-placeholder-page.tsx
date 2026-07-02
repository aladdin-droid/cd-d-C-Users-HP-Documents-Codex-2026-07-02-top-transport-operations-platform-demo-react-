import { Settings2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageShell } from "@/components/common/page-shell";

interface ModulePlaceholderPageProps { title: string; description: string; }

export function ModulePlaceholderPage({ title, description }: ModulePlaceholderPageProps) {
  return (
    <PageShell title={title} description={description}>
      <Card className="min-h-[420px]">
        <CardHeader>
          <CardTitle>مساحة جاهزة للتطوير</CardTitle>
          <CardDescription>تم تجهيز الصفحة ضمن نظام التنقل والبنية العامة، وسيتم بناء تفاصيل الموديول في المرحلة المناسبة.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex min-h-[260px] items-center justify-center rounded-lg border border-dashed bg-slate-50">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Settings2 className="h-7 w-7" />
              </div>
              <p className="mt-4 text-lg font-black text-slate-950">{title}</p>
              <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">واجهة تأسيسية فقط، بدون منطق أعمال أو ربط بيانات حقيقي.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
}
