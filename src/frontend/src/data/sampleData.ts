import type {
  Activity,
  Alert,
  CropRecommendation,
  Field,
  SoilData,
  Task,
} from "../types";

export const sampleFields: Field[] = [
  {
    id: 1,
    name: "North Field",
    location: "Section A, Block 1",
    area: 12.4,
    cropType: "Wheat",
  },
  {
    id: 2,
    name: "South Field",
    location: "Section B, Block 2",
    area: 8.7,
    cropType: "Corn",
  },
  {
    id: 3,
    name: "East Plot",
    location: "Section C, Block 1",
    area: 5.2,
    cropType: "Soybeans",
  },
  {
    id: 4,
    name: "West Farm",
    location: "Section D, Block 3",
    area: 15.1,
    cropType: "Barley",
  },
];

export const sampleSoilData: SoilData[] = [
  {
    id: 1,
    fieldId: 1,
    fieldName: "North Field",
    ph: 6.8,
    nitrogen: 42,
    phosphorus: 28,
    potassium: 180,
    organicMatter: 3.2,
    moisture: 65,
    date: "2026-03-15",
    notes: "Post-harvest sample. Nitrogen slightly low.",
  },
  {
    id: 2,
    fieldId: 2,
    fieldName: "South Field",
    ph: 5.9,
    nitrogen: 31,
    phosphorus: 19,
    potassium: 145,
    organicMatter: 2.1,
    moisture: 58,
    date: "2026-03-12",
    notes: "pH needs correction. Lime treatment recommended.",
  },
  {
    id: 3,
    fieldId: 3,
    fieldName: "East Plot",
    ph: 7.1,
    nitrogen: 55,
    phosphorus: 36,
    potassium: 210,
    organicMatter: 4.5,
    moisture: 72,
    date: "2026-03-18",
    notes: "Excellent condition. Continue current regimen.",
  },
  {
    id: 4,
    fieldId: 4,
    fieldName: "West Farm",
    ph: 6.3,
    nitrogen: 38,
    phosphorus: 24,
    potassium: 165,
    organicMatter: 2.8,
    moisture: 61,
    date: "2026-03-10",
    notes: "Moderate potassium deficiency detected.",
  },
];

export const sampleAlerts: Alert[] = [
  {
    id: 1,
    fieldId: 2,
    fieldName: "South Field",
    alertType: "pH Imbalance",
    severity: "high",
    message:
      "Soil pH at 5.9 — below optimal range of 6.0–7.0. Immediate liming required.",
    status: "active",
    createdAt: "2026-03-12",
  },
  {
    id: 2,
    fieldId: 4,
    fieldName: "West Farm",
    alertType: "Nutrient Deficiency",
    severity: "medium",
    message:
      "Potassium levels at 165 mg/kg — below target of 200 mg/kg for barley.",
    status: "active",
    createdAt: "2026-03-10",
  },
  {
    id: 3,
    fieldId: 1,
    fieldName: "North Field",
    alertType: "Low Nitrogen",
    severity: "low",
    message:
      "Nitrogen marginally low at 42 kg/ha. Monitor after next irrigation cycle.",
    status: "active",
    createdAt: "2026-03-15",
  },
  {
    id: 4,
    fieldId: 3,
    fieldName: "East Plot",
    alertType: "Moisture Alert",
    severity: "low",
    message:
      "Moisture slightly elevated at 72%. Watch for fungal risk in humid conditions.",
    status: "resolved",
    createdAt: "2026-03-01",
  },
];

export const sampleTasks: Task[] = [
  {
    id: 1,
    fieldId: 2,
    fieldName: "South Field",
    title: "Apply agricultural lime",
    description:
      "Spread 2 tonnes/ha of ground limestone to correct pH imbalance. Target pH: 6.5",
    dueDate: "2026-03-28",
    completed: false,
  },
  {
    id: 2,
    fieldId: 4,
    fieldName: "West Farm",
    title: "Potassium fertilizer application",
    description:
      "Apply potassium sulfate at 150 kg/ha to address deficiency identified in latest soil test.",
    dueDate: "2026-04-02",
    completed: false,
  },
  {
    id: 3,
    fieldId: 1,
    fieldName: "North Field",
    title: "Soil re-test after irrigation",
    description:
      "Collect 10 samples from grid points and send to lab for N-P-K analysis.",
    dueDate: "2026-04-05",
    completed: false,
  },
  {
    id: 4,
    fieldId: 3,
    fieldName: "East Plot",
    title: "Install moisture sensors",
    description:
      "Place 4 wireless moisture sensors at 30cm depth for continuous monitoring.",
    dueDate: "2026-03-25",
    completed: true,
  },
];

export const sampleRecommendations: CropRecommendation[] = [
  {
    id: 1,
    fieldId: 1,
    fieldName: "North Field",
    cropName: "Winter Wheat",
    action:
      "Increase nitrogen top-dressing to 60 kg/ha before heading stage. Apply split dose for efficiency.",
    n: 60,
    p: 28,
    k: 180,
  },
  {
    id: 2,
    fieldId: 2,
    fieldName: "South Field",
    cropName: "Corn",
    action:
      "Delay planting by 2 weeks pending pH correction. Post-liming, consider cover crop of clover.",
    n: 45,
    p: 30,
    k: 160,
  },
  {
    id: 3,
    fieldId: 3,
    fieldName: "East Plot",
    cropName: "Soybeans",
    action:
      "Current soil conditions are optimal. Maintain existing fertilizer schedule and rotation plan.",
    n: 20,
    p: 36,
    k: 210,
  },
  {
    id: 4,
    fieldId: 4,
    fieldName: "West Farm",
    cropName: "Barley",
    action:
      "Apply potassium-rich fertilizer. Consider muriate of potash at 120 kg/ha across field.",
    n: 38,
    p: 24,
    k: 200,
  },
];

export const sampleActivities: Activity[] = [
  {
    id: 1,
    type: "soil_test",
    description:
      "Soil test results received for East Plot — all indicators within optimal range",
    timestamp: "2026-03-18 09:42",
    fieldName: "East Plot",
  },
  {
    id: 2,
    type: "alert",
    description: "New pH imbalance alert triggered for South Field",
    timestamp: "2026-03-12 14:15",
    fieldName: "South Field",
  },
  {
    id: 3,
    type: "task",
    description: "Task completed: Moisture sensors installed in East Plot",
    timestamp: "2026-03-11 11:30",
    fieldName: "East Plot",
  },
  {
    id: 4,
    type: "recommendation",
    description:
      "New crop recommendation generated for West Farm — Barley potassium treatment",
    timestamp: "2026-03-10 16:00",
    fieldName: "West Farm",
  },
  {
    id: 5,
    type: "soil_test",
    description: "Soil test submitted for North Field — awaiting lab results",
    timestamp: "2026-03-15 08:20",
    fieldName: "North Field",
  },
  {
    id: 6,
    type: "field",
    description: "New field registered: West Farm (15.1 ha) — Barley",
    timestamp: "2026-02-28 10:05",
    fieldName: "West Farm",
  },
];

export const fieldHealthScores: Record<number, number> = {
  1: 74,
  2: 52,
  3: 91,
  4: 67,
};
