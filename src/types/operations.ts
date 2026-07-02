export type StatusTone = "neutral" | "success" | "warning" | "danger" | "info";

export interface MetricCard {
  label: string;
  value: string;
  helper: string;
  tone: StatusTone;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  time: string;
  tone: StatusTone;
}

export interface AlertItem {
  id: string;
  title: string;
  description: string;
  severity: "متوسط" | "مرتفع" | "حرج";
}

export interface SalesOrder {
  id: string;
  customer: string;
  route: string;
  cargo: string;
  readiness: string;
  priority: "عادي" | "مرتفع" | "عاجل";
}

export interface ActiveTrip {
  id: string;
  customer: string;
  driver: string;
  truck: string;
  route: string;
  progress: number;
  status: string;
  eta: string;
}

export interface FleetStatus {
  label: string;
  count: number;
  tone: StatusTone;
}
