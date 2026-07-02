import type { ActivityItem, AlertItem, MetricCard } from "@/types/operations";

export const dashboardMetrics: MetricCard[] = [
  { label: "عدد الرحلات اليوم", value: "48", helper: "+12% عن أمس", tone: "info" },
  { label: "الرحلات الجارية", value: "19", helper: "على المسارات النشطة", tone: "success" },
  { label: "الرحلات المتأخرة", value: "5", helper: "تحتاج متابعة", tone: "warning" },
  { label: "المعدات الجاهزة", value: "73", helper: "متاحة للتكليف", tone: "success" },
  { label: "المعدات تحت الصيانة", value: "11", helper: "مجدولة اليوم", tone: "danger" },
  { label: "التنبيهات", value: "8", helper: "3 منها حرجة", tone: "warning" },
];

export const recentActivities: ActivityItem[] = [
  { id: "act-1", title: "تم تأكيد تحميل رحلة", description: "العميل: الخليج للمواد الصناعية - خط الرياض/جدة", time: "منذ 8 دقائق", tone: "success" },
  { id: "act-2", title: "تأخير متوقع", description: "معدة TOP-214 تواجه ازدحامًا على مسار الدمام", time: "منذ 21 دقيقة", tone: "warning" },
  { id: "act-3", title: "انتهاء فحص صيانة", description: "المقطورة TR-078 أصبحت جاهزة للتشغيل", time: "منذ 43 دقيقة", tone: "info" },
  { id: "act-4", title: "مستند جديد", description: "تم رفع بوليصة شحن للرحلة T-1049", time: "قبل ساعة", tone: "neutral" },
];

export const dashboardAlerts: AlertItem[] = [
  { id: "al-1", title: "رحلة متأخرة عن نافذة التسليم", description: "الرحلة T-1038 تحتاج قرار إعادة جدولة", severity: "حرج" },
  { id: "al-2", title: "نقص في الشاحنات المبردة", description: "طلبات جاهزة للتنفيذ تتطلب 3 وحدات مبردة", severity: "مرتفع" },
  { id: "al-3", title: "سائق بانتظار اعتماد المستندات", description: "ملف السائق D-221 مكتمل وينتظر المراجعة", severity: "متوسط" },
];
