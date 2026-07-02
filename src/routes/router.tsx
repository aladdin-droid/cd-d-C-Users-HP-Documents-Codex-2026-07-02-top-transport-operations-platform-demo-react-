import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "@/layouts/app-layout";
import { DashboardPage } from "@/pages/dashboard-page";
import { DispatchCenterPage } from "@/pages/dispatch-center-page";
import { ModulePlaceholderPage } from "@/pages/module-placeholder-page";

const modulePages = [
  { path: "sales", title: "المبيعات", description: "صفحة تأسيسية لإدارة أوامر البيع والتعاقدات المستقبلية." },
  { path: "operations", title: "التشغيل", description: "صفحة تأسيسية لإدارة العمليات اليومية قبل إضافة منطق الأعمال." },
  { path: "fleet", title: "الأسطول", description: "صفحة تأسيسية لإدارة المعدات والوحدات وحالات الجاهزية." },
  { path: "movement", title: "الحركة", description: "صفحة تأسيسية لمتابعة حركة المعدات والرحلات." },
  { path: "maintenance", title: "الصيانة", description: "صفحة تأسيسية لتخطيط ومتابعة الصيانة لاحقًا." },
  { path: "drivers", title: "السائقون", description: "صفحة تأسيسية لإدارة بيانات السائقين والاعتمادات." },
  { path: "carriers", title: "مزودو النقل", description: "صفحة تأسيسية لإدارة شركات النقل والمقاولين." },
  { path: "customers", title: "العملاء", description: "صفحة تأسيسية لإدارة حسابات العملاء وعلاقاتهم." },
  { path: "documents", title: "المستندات", description: "صفحة تأسيسية لإدارة ملفات التشغيل والمرفقات." },
  { path: "reports", title: "التقارير", description: "صفحة تأسيسية للتقارير ولوحات القياس المستقبلية." },
  { path: "settings", title: "الإعدادات", description: "صفحة تأسيسية لإعدادات النظام والصلاحيات لاحقًا." },
];

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "dispatch", element: <DispatchCenterPage /> },
      ...modulePages.map((page) => ({
        path: page.path,
        element: <ModulePlaceholderPage title={page.title} description={page.description} />,
      })),
    ],
  },
]);
