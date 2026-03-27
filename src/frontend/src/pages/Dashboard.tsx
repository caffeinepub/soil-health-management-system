import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Activity,
  AlertTriangle,
  Bell,
  CheckSquare,
  Clock,
  FlaskConical,
  Layers,
  MapIcon,
  Search,
  Sprout,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { fieldHealthScores } from "../data/sampleData";
import type {
  Activity as ActivityType,
  CropRecommendation,
  DashboardStats,
  Field,
  SoilData,
  Task,
} from "../types";

interface DashboardProps {
  fields: Field[];
  soilData: SoilData[];
  tasks: Task[];
  recommendations: CropRecommendation[];
  activities: ActivityType[];
  stats: DashboardStats;
  onNavigate: (page: string) => void;
}

const nutrientData = [
  { field: "North", N: 42, P: 28, K: 180 },
  { field: "South", N: 31, P: 19, K: 145 },
  { field: "East", N: 55, P: 36, K: 210 },
  { field: "West", N: 38, P: 24, K: 165 },
];

const phData = [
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

function ScoreBadge({ score }: { score: number }) {
  if (score >= 80)
    return (
      <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">
        {score}
      </Badge>
    );
  if (score >= 60)
    return (
      <Badge className="bg-amber-100 text-amber-800 border-amber-200">
        {score}
      </Badge>
    );
  return (
    <Badge className="bg-red-100 text-red-800 border-red-200">{score}</Badge>
  );
}

function ActivityIcon({ type }: { type: string }) {
  switch (type) {
    case "soil_test":
      return <FlaskConical className="w-4 h-4 text-blue-500" />;
    case "alert":
      return <Bell className="w-4 h-4 text-amber-500" />;
    case "task":
      return <CheckSquare className="w-4 h-4 text-emerald-600" />;
    case "recommendation":
      return <Sprout className="w-4 h-4 text-primary" />;
    case "field":
      return <MapIcon className="w-4 h-4 text-violet-500" />;
    default:
      return <Activity className="w-4 h-4 text-muted-foreground" />;
  }
}

export default function Dashboard({
  fields,
  soilData,
  tasks,
  recommendations,
  activities,
  stats,
  onNavigate,
}: DashboardProps) {
  const [search, setSearch] = useState("");
  const pendingTasks = tasks.filter((t) => !t.completed);

  const fieldTableData = fields.map((f) => {
    const sd = soilData.find((d) => d.fieldId === f.id);
    return {
      ...f,
      score: fieldHealthScores[f.id] || 70,
      ph: sd?.ph ?? "—",
      lastTested: sd?.date ?? "Never",
    };
  });

  const filtered = fieldTableData.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.location.toLowerCase().includes(search.toLowerCase()),
  );

  const cardVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.06, duration: 0.35 },
    }),
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Welcome Back, Sarah!
          </h1>
          <p className="text-muted-foreground mt-1">Your Field Overview</p>
        </div>
        <Button
          data-ocid="dashboard.view_dashboard.primary_button"
          onClick={() => onNavigate("analytics")}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <TrendingUp className="w-4 h-4 mr-2" />
          View Analytics
        </Button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2 grid grid-cols-2 gap-4">
          {[
            {
              label: "Total Fields",
              value: stats.totalFields,
              icon: <MapIcon className="w-5 h-5" />,
              color: "text-primary",
              bg: "bg-primary/10",
            },
            {
              label: "Avg Health Score",
              value: `${stats.avgHealthScore}/100`,
              icon: <Activity className="w-5 h-5" />,
              color: "text-emerald-600",
              bg: "bg-emerald-50",
            },
            {
              label: "Active Alerts",
              value: stats.activeAlerts,
              icon: <AlertTriangle className="w-5 h-5" />,
              color: "text-amber-600",
              bg: "bg-amber-50",
            },
            {
              label: "Last Updated",
              value: stats.lastUpdated,
              icon: <Clock className="w-5 h-5" />,
              color: "text-blue-600",
              bg: "bg-blue-50",
              small: true,
            },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
            >
              <Card
                className="bg-card shadow-card"
                data-ocid={`dashboard.stat.${i + 1}.card`}
              >
                <CardContent className="p-4">
                  <div
                    className={`w-9 h-9 rounded-lg ${stat.bg} ${stat.color} flex items-center justify-center mb-3`}
                  >
                    {stat.icon}
                  </div>
                  <p className="text-xs font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                  <p
                    className={`font-bold mt-0.5 ${stat.small ? "text-lg" : "text-2xl"} text-foreground`}
                  >
                    {stat.value}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="lg:col-span-3"
          custom={4}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
        >
          <Card
            className="bg-card shadow-card h-full"
            data-ocid="dashboard.field_map.card"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Layers className="w-4 h-4 text-primary" />
                Field Map Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3">
              <div className="relative rounded-lg overflow-hidden">
                <img
                  src="/assets/generated/field-map.dim_600x400.jpg"
                  alt="Field map"
                  className="w-full object-cover rounded-lg"
                  style={{ maxHeight: 220 }}
                />
                <div className="absolute bottom-2 left-2 bg-white/90 rounded-lg p-2 text-xs shadow-card">
                  <div className="font-semibold text-foreground mb-1">
                    Legend
                  </div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />{" "}
                    Healthy (≥80)
                  </div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />{" "}
                    Moderate (60–79)
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block" />{" "}
                    Critical (&lt;60)
                  </div>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {fields.map((f) => {
                  const score = fieldHealthScores[f.id] || 70;
                  const color =
                    score >= 80
                      ? "bg-emerald-100 border-emerald-300"
                      : score >= 60
                        ? "bg-amber-100 border-amber-300"
                        : "bg-red-100 border-red-300";
                  const dot =
                    score >= 80
                      ? "bg-emerald-500"
                      : score >= 60
                        ? "bg-amber-400"
                        : "bg-red-400";
                  return (
                    <div
                      key={f.id}
                      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs ${color}`}
                    >
                      <span className={`w-2 h-2 rounded-full ${dot}`} />
                      <span className="font-medium text-foreground">
                        {f.name}
                      </span>
                      <span className="ml-auto font-bold">{score}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
        >
          <Card
            className="bg-card shadow-card"
            data-ocid="dashboard.nutrients_chart.card"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">
                Soil Nutrient Levels
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                N, P, K per field (kg/ha)
              </p>
            </CardHeader>
            <CardContent className="pt-0">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={nutrientData} barSize={10}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="field" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="N" fill="#496A4E" name="Nitrogen" />
                  <Bar dataKey="P" fill="#7BAA7E" name="Phosphorus" />
                  <Bar dataKey="K" fill="#D9B14A" name="Potassium" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          custom={6}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
        >
          <Card
            className="bg-card shadow-card"
            data-ocid="dashboard.ph_chart.card"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">
                Soil pH Tracking
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                6-month trend across fields
              </p>
            </CardHeader>
            <CardContent className="pt-0">
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={phData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis domain={[5.5, 7.5]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line
                    type="monotone"
                    dataKey="North Field"
                    stroke="#496A4E"
                    dot={false}
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="South Field"
                    stroke="#D4842A"
                    dot={false}
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="East Plot"
                    stroke="#7BAA7E"
                    dot={false}
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="West Farm"
                    stroke="#D9B14A"
                    dot={false}
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <div className="space-y-4">
          <motion.div
            custom={7}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
          >
            <Card
              className="bg-card shadow-card"
              data-ocid="dashboard.pending_tasks.card"
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <CheckSquare className="w-4 h-4 text-primary" /> Pending
                    Tasks
                  </span>
                  <Badge variant="secondary">{pendingTasks.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-2">
                {pendingTasks.slice(0, 3).map((t) => (
                  <div
                    key={t.id}
                    className="flex items-start gap-2 p-2 rounded-lg bg-secondary/50"
                    data-ocid={`dashboard.task.item.${t.id}`}
                  >
                    <div className="w-1 h-full min-h-8 rounded-full bg-primary self-stretch mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-foreground truncate">
                        {t.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t.fieldName} · Due {t.dueDate}
                      </p>
                    </div>
                  </div>
                ))}
                {pendingTasks.length === 0 && (
                  <p className="text-xs text-muted-foreground">
                    No pending tasks
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            custom={8}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
          >
            <Card
              className="bg-card shadow-card"
              data-ocid="dashboard.crop_recommendations.card"
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold flex items-center gap-1.5">
                  <Sprout className="w-4 h-4 text-primary" /> Crop
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-2">
                {recommendations.slice(0, 2).map((r) => (
                  <div
                    key={r.id}
                    className="p-2 rounded-lg bg-emerald-50 border border-emerald-100"
                    data-ocid={`dashboard.recommendation.item.${r.id}`}
                  >
                    <p className="text-xs font-semibold text-primary">
                      {r.fieldName} — {r.cropName}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                      {r.action}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      <motion.div
        custom={9}
        initial="hidden"
        animate="visible"
        variants={cardVariants}
      >
        <Card
          className="bg-card shadow-card"
          data-ocid="dashboard.recent_activity.card"
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-primary" /> Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {activities.slice(0, 5).map((a) => (
                <div
                  key={a.id}
                  className="flex items-start gap-3"
                  data-ocid={`dashboard.activity.item.${a.id}`}
                >
                  <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ActivityIcon type={a.type} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground">{a.description}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {a.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        custom={10}
        initial="hidden"
        animate="visible"
        variants={cardVariants}
      >
        <Card
          className="bg-card shadow-card"
          data-ocid="dashboard.field_status.card"
        >
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <CardTitle className="text-sm font-semibold">
                Field Status Summary
              </CardTitle>
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <Input
                  data-ocid="dashboard.field_status.search_input"
                  placeholder="Search fields…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-8 h-8 text-sm w-48"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <Table data-ocid="dashboard.field_status.table">
              <TableHeader>
                <TableRow>
                  <TableHead>Field Name</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Soil Score</TableHead>
                  <TableHead>pH</TableHead>
                  <TableHead>Last Tested</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="text-center text-muted-foreground py-6"
                      data-ocid="dashboard.field_status.empty_state"
                    >
                      No fields found
                    </TableCell>
                  </TableRow>
                )}
                {filtered.map((r, i) => (
                  <TableRow
                    key={r.id}
                    data-ocid={`dashboard.field_status.row.${i + 1}`}
                  >
                    <TableCell className="font-medium">{r.name}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {r.location}
                    </TableCell>
                    <TableCell>
                      <ScoreBadge score={r.score} />
                    </TableCell>
                    <TableCell>{r.ph}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {r.lastTested}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs h-7"
                        data-ocid={`dashboard.field_details.button.${i + 1}`}
                      >
                        Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
