import { BarChart3, Building2, ClipboardList, FileText, Gauge, Map, PackageCheck, Route, Settings, ShieldCheck, Truck, UsersRound, Wrench } from "lucide-react";
import type { NavigationItem } from "@/types/navigation";

export const navigationItems: NavigationItem[] = [
  { title: "الرئيسية", path: "/", icon: Gauge },
  { title: "المبيعات", path: "/sales", icon: ClipboardList },
  { title: "التشغيل", path: "/operations", icon: Route },
  { title: "مركز التوزيع", path: "/dispatch", icon: PackageCheck },
  { title: "الأسطول", path: "/fleet", icon: Truck },
  { title: "الحركة", path: "/movement", icon: Map },
  { title: "الصيانة", path: "/maintenance", icon: Wrench },
  { title: "السائقون", path: "/drivers", icon: UsersRound },
  { title: "مزودو النقل", path: "/carriers", icon: ShieldCheck },
  { title: "العملاء", path: "/customers", icon: Building2 },
  { title: "المستندات", path: "/documents", icon: FileText },
  { title: "التقارير", path: "/reports", icon: BarChart3 },
  { title: "الإعدادات", path: "/settings", icon: Settings },
];
