export interface Field {
  id: number;
  name: string;
  location: string;
  area: number;
  cropType: string;
}

export interface SoilData {
  id: number;
  fieldId: number;
  fieldName: string;
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  organicMatter: number;
  moisture: number;
  date: string;
  notes: string;
}

export interface Alert {
  id: number;
  fieldId: number;
  fieldName: string;
  alertType: string;
  severity: "high" | "medium" | "low";
  message: string;
  status: "active" | "resolved";
  createdAt: string;
}

export interface Task {
  id: number;
  fieldId: number;
  fieldName: string;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
}

export interface CropRecommendation {
  id: number;
  fieldId: number;
  fieldName: string;
  cropName: string;
  action: string;
  n: number;
  p: number;
  k: number;
}

export interface Activity {
  id: number;
  type: string;
  description: string;
  timestamp: string;
  fieldName?: string;
}

export interface DashboardStats {
  totalFields: number;
  avgHealthScore: number;
  activeAlerts: number;
  lastUpdated: string;
}
