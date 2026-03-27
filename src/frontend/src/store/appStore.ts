import { useCallback, useState } from "react";
import {
  fieldHealthScores,
  sampleActivities,
  sampleAlerts,
  sampleFields,
  sampleRecommendations,
  sampleSoilData,
  sampleTasks,
} from "../data/sampleData";
import type {
  Activity,
  Alert,
  CropRecommendation,
  Field,
  SoilData,
  Task,
} from "../types";

let fieldIdCounter = sampleFields.length + 1;
let soilDataIdCounter = sampleSoilData.length + 1;
let alertIdCounter = sampleAlerts.length + 1;
let taskIdCounter = sampleTasks.length + 1;
let recIdCounter = sampleRecommendations.length + 1;
let activityIdCounter = sampleActivities.length + 1;

export function useAppStore() {
  const [fields, setFields] = useState<Field[]>(sampleFields);
  const [soilData, setSoilData] = useState<SoilData[]>(sampleSoilData);
  const [alerts, setAlerts] = useState<Alert[]>(sampleAlerts);
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>(
    sampleRecommendations,
  );
  const [activities, setActivities] = useState<Activity[]>(sampleActivities);
  const [healthScores, setHealthScores] =
    useState<Record<number, number>>(fieldHealthScores);

  const addField = useCallback(
    (name: string, location: string, area: number, cropType: string) => {
      const newField: Field = {
        id: fieldIdCounter++,
        name,
        location,
        area,
        cropType,
      };
      setFields((prev) => [...prev, newField]);
      setHealthScores((prev) => ({
        ...prev,
        [newField.id]: Math.floor(Math.random() * 30) + 60,
      }));
      setActivities((prev) => [
        {
          id: activityIdCounter++,
          type: "field",
          description: `New field registered: ${name} (${area} ha) — ${cropType}`,
          timestamp: new Date().toISOString().slice(0, 16).replace("T", " "),
          fieldName: name,
        },
        ...prev,
      ]);
      return newField;
    },
    [],
  );

  const deleteField = useCallback((id: number) => {
    setFields((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const addSoilData = useCallback(
    (data: Omit<SoilData, "id" | "fieldName">) => {
      const field = fields.find((f) => f.id === data.fieldId);
      const newData: SoilData = {
        ...data,
        id: soilDataIdCounter++,
        fieldName: field?.name || "Unknown",
      };
      setSoilData((prev) => [...prev, newData]);
      setActivities((prev) => [
        {
          id: activityIdCounter++,
          type: "soil_test",
          description: `Soil test data added for ${field?.name}`,
          timestamp: new Date().toISOString().slice(0, 16).replace("T", " "),
          fieldName: field?.name,
        },
        ...prev,
      ]);
      return newData;
    },
    [fields],
  );

  const addAlert = useCallback(
    (
      fieldId: number,
      alertType: string,
      severity: "high" | "medium" | "low",
      message: string,
    ) => {
      const field = fields.find((f) => f.id === fieldId);
      const newAlert: Alert = {
        id: alertIdCounter++,
        fieldId,
        fieldName: field?.name || "Unknown",
        alertType,
        severity,
        message,
        status: "active",
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setAlerts((prev) => [...prev, newAlert]);
      return newAlert;
    },
    [fields],
  );

  const resolveAlert = useCallback((id: number) => {
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: "resolved" as const } : a,
      ),
    );
  }, []);

  const addTask = useCallback(
    (fieldId: number, title: string, description: string, dueDate: string) => {
      const field = fields.find((f) => f.id === fieldId);
      const newTask: Task = {
        id: taskIdCounter++,
        fieldId,
        fieldName: field?.name || "Unknown",
        title,
        description,
        dueDate,
        completed: false,
      };
      setTasks((prev) => [...prev, newTask]);
      return newTask;
    },
    [fields],
  );

  const completeTask = useCallback((id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: true } : t)),
    );
  }, []);

  const addRecommendation = useCallback(
    (
      fieldId: number,
      cropName: string,
      action: string,
      n: number,
      p: number,
      k: number,
    ) => {
      const field = fields.find((f) => f.id === fieldId);
      const newRec: CropRecommendation = {
        id: recIdCounter++,
        fieldId,
        fieldName: field?.name || "Unknown",
        cropName,
        action,
        n,
        p,
        k,
      };
      setRecommendations((prev) => [...prev, newRec]);
      return newRec;
    },
    [fields],
  );

  const activeAlerts = alerts.filter((a) => a.status === "active").length;
  const avgHealthScore =
    fields.length > 0
      ? Math.round(
          Object.values(healthScores).reduce((a, b) => a + b, 0) /
            Object.values(healthScores).length,
        )
      : 0;

  return {
    fields,
    soilData,
    alerts,
    tasks,
    recommendations,
    activities,
    healthScores,
    addField,
    deleteField,
    addSoilData,
    addAlert,
    resolveAlert,
    addTask,
    completeTask,
    addRecommendation,
    stats: {
      totalFields: fields.length,
      avgHealthScore,
      activeAlerts,
      lastUpdated: "Mar 18, 2026 09:42",
    },
  };
}
