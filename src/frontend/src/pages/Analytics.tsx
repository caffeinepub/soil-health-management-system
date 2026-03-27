import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "motion/react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { fieldHealthScores } from "../data/sampleData";
import type { Field, SoilData } from "../types";

interface AnalyticsProps {
  fields: Field[];
  soilData: SoilData[];
}

const phTrend = [
  {
    month: "Oct",
    "North Field": 6.9,
    "South Field": 6.2,
    "East Plot": 7.0,
    "West Farm": 6.5,
  },
  {
    month: "Nov",
    "North Field": 6.8,
    "South Field": 6.1,
    "East Plot": 7.1,
    "West Farm": 6.4,
  },
  {
    month: "Dec",
    "North Field": 6.7,
    "South Field": 6.0,
    "East Plot": 7.2,
    "West Farm": 6.3,
  },
  {
    month: "Jan",
    "North Field": 6.8,
    "South Field": 5.9,
    "East Plot": 7.1,
    "West Farm": 6.3,
  },
  {
    month: "Feb",
    "North Field": 6.9,
    "South Field": 5.9,
    "East Plot": 7.0,
    "West Farm": 6.3,
  },
  {
    month: "Mar",
    "North Field": 6.8,
    "South Field": 5.9,
    "East Plot": 7.1,
    "West Farm": 6.3,
  },
];

export default function Analytics({ fields, soilData }: AnalyticsProps) {
  const healthData = fields.map((f) => ({
    name: f.name
      .replace(" Field", "")
      .replace(" Plot", "")
      .replace(" Farm", ""),
    score: fieldHealthScores[f.id] || 70,
  }));

  const npkData = soilData.map((d) => ({
    field: d.fieldName.split(" ")[0],
    N: d.nitrogen,
    P: d.phosphorus,
    K: Math.round(d.potassium / 4),
  }));

  const radarData = [
    { subject: "pH Balance", A: 78, B: 52, fullMark: 100 },
    { subject: "Nitrogen", A: 74, B: 62, fullMark: 100 },
    { subject: "Phosphorus", A: 85, B: 70, fullMark: 100 },
    { subject: "Potassium", A: 90, B: 73, fullMark: 100 },
    { subject: "Org Matter", A: 80, B: 42, fullMark: 100 },
    { subject: "Moisture", A: 72, B: 65, fullMark: 100 },
  ];

  const avgHealth = Math.round(
    Object.values(fieldHealthScores).reduce((a, b) => a + b, 0) /
      Object.values(fieldHealthScores).length,
  );

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Comprehensive soil health insights across all fields
        </p>
      </motion.div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Avg Health Score", value: `${avgHealth}/100` },
          { label: "Best Field", value: "East Plot" },
          { label: "Needs Attention", value: "South Field" },
          { label: "Tests This Month", value: soilData.length },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: { delay: i * 0.06 } }}
          >
            <Card className="bg-card shadow-card">
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-2xl font-bold text-foreground mt-1">
                  {s.value}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Health scores */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
        >
          <Card
            className="bg-card shadow-card"
            data-ocid="analytics.health_scores.card"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">
                Health Scores by Field
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Composite soil health index (0–100)
              </p>
            </CardHeader>
            <CardContent className="pt-0">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={healthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar
                    dataKey="score"
                    fill="#496A4E"
                    name="Health Score"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* NPK grouped bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.25 } }}
        >
          <Card
            className="bg-card shadow-card"
            data-ocid="analytics.npk_chart.card"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">
                NPK Levels Across Fields
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                N (kg/ha), P (kg/ha), K÷4 (scaled)
              </p>
            </CardHeader>
            <CardContent className="pt-0">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={npkData} barSize={10}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="field" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="N" fill="#496A4E" name="Nitrogen" />
                  <Bar dataKey="P" fill="#7BAA7E" name="Phosphorus" />
                  <Bar dataKey="K" fill="#D9B14A" name="Potassium÷4" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* pH trend */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.3 } }}
        >
          <Card
            className="bg-card shadow-card"
            data-ocid="analytics.ph_trend.card"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">
                Soil pH Trends
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                6-month pH history per field (optimal range: 6.0–7.0)
              </p>
            </CardHeader>
            <CardContent className="pt-0">
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={phTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis domain={[5.5, 7.5]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line
                    type="monotone"
                    dataKey="North Field"
                    stroke="#496A4E"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="South Field"
                    stroke="#D4842A"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="East Plot"
                    stroke="#7BAA7E"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="West Farm"
                    stroke="#D9B14A"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Radar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.35 } }}
        >
          <Card
            className="bg-card shadow-card"
            data-ocid="analytics.radar_chart.card"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">
                Soil Quality Profile
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Best field (East Plot) vs worst (South Field)
              </p>
            </CardHeader>
            <CardContent className="pt-0">
              <ResponsiveContainer width="100%" height={240}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fontSize: 9 }}
                  />
                  <Radar
                    name="East Plot"
                    dataKey="A"
                    stroke="#496A4E"
                    fill="#496A4E"
                    fillOpacity={0.2}
                  />
                  <Radar
                    name="South Field"
                    dataKey="B"
                    stroke="#D4842A"
                    fill="#D4842A"
                    fillOpacity={0.2}
                  />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Summary text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.4 } }}
      >
        <Card className="bg-primary/5 border-primary/20 shadow-card">
          <CardContent className="p-5">
            <h3 className="font-semibold text-primary mb-2">
              Agronomist Summary
            </h3>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Overall farm health is at <strong>{avgHealth}/100</strong>,
              indicating moderate soil quality with room for improvement. East
              Plot remains the best-performing field with a score of 91, driven
              by high organic matter (4.5%) and optimal pH (7.1). South Field
              requires immediate intervention — pH at 5.9 is outside the optimal
              range for corn cultivation. Lime application is the
              highest-priority action this season. West Farm's potassium levels
              are improving but remain 12% below target thresholds. Recommend
              scheduling soil re-tests across all fields after the spring
              fertilizer cycle.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
