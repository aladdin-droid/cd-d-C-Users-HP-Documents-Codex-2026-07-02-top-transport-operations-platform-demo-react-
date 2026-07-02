import { Bell, Menu, Search, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function TopHeader() {
  return (
    <header className="sticky top-0 z-20 border-b bg-background/92 backdrop-blur">
      <div className="flex min-h-20 items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Button variant="outline" size="icon" className="lg:hidden" aria-label="فتح القائمة">
          <Menu className="h-5 w-5" />
        </Button>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">TOP Platform</p>
          <h1 className="truncate text-xl font-black sm:text-2xl">منصة تشغيل النقل الثقيل</h1>
        </div>
        <div className="hidden w-full max-w-md items-center gap-2 md:flex">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pr-9" placeholder="بحث عام في العمليات والرحلات والعملاء" />
          </div>
        </div>
        <Button variant="outline" size="icon" aria-label="الإشعارات"><Bell className="h-5 w-5" /></Button>
        <Button variant="ghost" size="icon" aria-label="إعدادات سريعة"><Settings className="h-5 w-5" /></Button>
      </div>
    </header>
  );
}
