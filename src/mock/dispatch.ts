import type { ActiveTrip, AlertItem, FleetStatus, SalesOrder } from "@/types/operations";

export const readySalesOrders: SalesOrder[] = [
  { id: "SO-24018", customer: "شركة المدار للكيماويات", route: "ينبع -> الرياض", cargo: "مواد صناعية", readiness: "جاهز للتنفيذ", priority: "عاجل" },
  { id: "SO-24019", customer: "الشرق للتجزئة", route: "جدة -> الدمام", cargo: "بضائع عامة", readiness: "جاهز بعد التحقق", priority: "مرتفع" },
  { id: "SO-24020", customer: "المتحدة للأغذية", route: "القصيم -> جدة", cargo: "منتجات مبردة", readiness: "جاهز للتنفيذ", priority: "عادي" },
  { id: "SO-24021", customer: "روافد البناء", route: "الرياض -> نيوم", cargo: "معدات بناء", readiness: "ينتظر نافذة التحميل", priority: "مرتفع" },
];

export const activeTrips: ActiveTrip[] = [
  { id: "TR-1049", customer: "الشرق للتجزئة", driver: "سالم الحربي", truck: "TOP-128", route: "جدة -> الدمام", progress: 68, status: "في الطريق", eta: "04:30 م" },
  { id: "TR-1050", customer: "المتحدة للأغذية", driver: "ناصر القحطاني", truck: "TOP-219", route: "القصيم -> جدة", progress: 32, status: "تحميل", eta: "08:15 م" },
  { id: "TR-1051", customer: "روافد البناء", driver: "ماجد العتيبي", truck: "TOP-307", route: "الرياض -> نيوم", progress: 14, status: "بانتظار تصريح", eta: "غدًا 10:00 ص" },
];

export const fleetStatus: FleetStatus[] = [
  { label: "متاح", count: 42, tone: "success" },
  { label: "في رحلة", count: 31, tone: "info" },
  { label: "تحت الصيانة", count: 9, tone: "warning" },
  { label: "خارج الخدمة", count: 3, tone: "danger" },
];

export const dispatchAlerts: AlertItem[] = [
  { id: "da-1", title: "أمر عاجل بلا معدة مخصصة", description: "SO-24018 يتطلب رأس شاحنة متاح خلال ساعة", severity: "حرج" },
  { id: "da-2", title: "تضارب نافذة تحميل", description: "رحلتان تستخدمان نفس بوابة التحميل رقم 4", severity: "مرتفع" },
  { id: "da-3", title: "سائق قريب من حد الساعات", description: "السائق سالم الحربي يحتاج بديلًا احتياطيًا", severity: "متوسط" },
];
