import { ActorSubclass } from '@dfinity/agent';

export interface Field {
  id: bigint;
  name: string;
  location: string;
  area: number;
  cropType: string;
  createdAt: bigint;
}

export interface SoilData {
  id: bigint;
  fieldId: bigint;
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  organicMatter: number;
  moisture: number;
  recordedAt: bigint;
  notes: string;
}

export interface Alert {
  id: bigint;
  fieldId: bigint;
  alertType: string;
  severity: string;
  message: string;
  resolved: boolean;
  createdAt: bigint;
}

export interface Task {
  id: bigint;
  fieldId: bigint;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  createdAt: bigint;
}

export interface CropRecommendation {
  id: bigint;
  fieldId: bigint;
  cropName: string;
  action: string;
  nRecommendation: number;
  pRecommendation: number;
  kRecommendation: number;
  createdAt: bigint;
}

export interface Activity {
  id: bigint;
  description: string;
  createdAt: bigint;
}

export interface DashboardStats {
  totalFields: bigint;
  avgHealthScore: number;
  activeAlerts: bigint;
  lastUpdated: bigint;
}

export interface _SERVICE {
  _initializeAccessControlWithSecret: (secret: string) => Promise<void>;
  getFields: () => Promise<Field[]>;
  addField: (name: string, location: string, area: number, cropType: string) => Promise<Field>;
  deleteField: (id: bigint) => Promise<boolean>;
  getSoilData: () => Promise<SoilData[]>;
  getSoilDataByField: (fieldId: bigint) => Promise<SoilData[]>;
  addSoilData: (fieldId: bigint, ph: number, nitrogen: number, phosphorus: number, potassium: number, organicMatter: number, moisture: number, notes: string) => Promise<SoilData>;
  getHealthScore: (fieldId: bigint) => Promise<number>;
  getAlerts: () => Promise<Alert[]>;
  addAlert: (fieldId: bigint, alertType: string, severity: string, message: string) => Promise<Alert>;
  resolveAlert: (id: bigint) => Promise<boolean>;
  getTasks: () => Promise<Task[]>;
  addTask: (fieldId: bigint, title: string, description: string, dueDate: string) => Promise<Task>;
  completeTask: (id: bigint) => Promise<boolean>;
  getRecommendations: () => Promise<CropRecommendation[]>;
  addRecommendation: (fieldId: bigint, cropName: string, action: string, n: number, p: number, k: number) => Promise<CropRecommendation>;
  getActivities: () => Promise<Activity[]>;
  getDashboardStats: () => Promise<DashboardStats>;
}

declare const backend: ActorSubclass<_SERVICE>;
export { backend };
