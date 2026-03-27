import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle,
  Info,
  Plus,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Alert, Field } from "../types";

interface AlertsProps {
  fields: Field[];
  alerts: Alert[];
  onAddAlert: (
    fieldId: number,
    alertType: string,
    severity: "high" | "medium" | "low",
    message: string,
  ) => void;
  onResolveAlert: (id: number) => void;
}

function SeverityBadge({ severity }: { severity: "high" | "medium" | "low" }) {
  switch (severity) {
    case "high":
      return (
        <Badge className="bg-red-100 text-red-800 border-red-200">
          <AlertOctagon className="w-3 h-3 mr-1" />
          High
        </Badge>
      );
    case "medium":
      return (
        <Badge className="bg-amber-100 text-amber-800 border-amber-200">
          <AlertTriangle className="w-3 h-3 mr-1" />
          Medium
        </Badge>
      );
    case "low":
      return (
        <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">
          <Info className="w-3 h-3 mr-1" />
          Low
        </Badge>
      );
  }
}

export default function Alerts({
  fields,
  alerts,
  onAddAlert,
  onResolveAlert,
}: AlertsProps) {
  const [open, setOpen] = useState(false);
  const [fieldId, setFieldId] = useState("");
  const [alertType, setAlertType] = useState("");
  const [severity, setSeverity] = useState<"high" | "medium" | "low">("medium");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!fieldId || !alertType || !message) return;
    onAddAlert(Number.parseInt(fieldId), alertType, severity, message);
    setFieldId("");
    setAlertType("");
    setMessage("");
    setOpen(false);
  };

  const active = alerts.filter((a) => a.status === "active");
  const resolved = alerts.filter((a) => a.status === "resolved");

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-foreground">Alerts</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Monitor and manage soil health alerts
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              data-ocid="alerts.add.open_modal_button"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Plus className="w-4 h-4 mr-2" /> Add Alert
            </Button>
          </DialogTrigger>
          <DialogContent data-ocid="alerts.add.dialog">
            <DialogHeader>
              <DialogTitle>Create Alert</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div>
                <Label>Field</Label>
                <Select value={fieldId} onValueChange={setFieldId}>
                  <SelectTrigger
                    data-ocid="alerts.field.select"
                    className="mt-1"
                  >
                    <SelectValue placeholder="Select field" />
                  </SelectTrigger>
                  <SelectContent>
                    {fields.map((f) => (
                      <SelectItem key={f.id} value={String(f.id)}>
                        {f.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Alert Type</Label>
                <Input
                  data-ocid="alerts.type.input"
                  value={alertType}
                  onChange={(e) => setAlertType(e.target.value)}
                  placeholder="e.g. pH Imbalance, Nutrient Deficiency"
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Severity</Label>
                <Select
                  value={severity}
                  onValueChange={(v) =>
                    setSeverity(v as "high" | "medium" | "low")
                  }
                >
                  <SelectTrigger
                    data-ocid="alerts.severity.select"
                    className="mt-1"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Message</Label>
                <Textarea
                  data-ocid="alerts.message.textarea"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe the issue…"
                  className="mt-1"
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                data-ocid="alerts.add.cancel_button"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                data-ocid="alerts.add.submit_button"
                onClick={handleSubmit}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Create Alert
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            label: "Active Alerts",
            value: active.length,
            color: "text-red-600 bg-red-50",
          },
          {
            label: "High Severity",
            value: active.filter((a) => a.severity === "high").length,
            color: "text-amber-600 bg-amber-50",
          },
          {
            label: "Resolved",
            value: resolved.length,
            color: "text-emerald-600 bg-emerald-50",
          },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: { delay: i * 0.07 } }}
          >
            <Card className={`shadow-card ${s.color}`}>
              <CardContent className="p-4">
                <p className="text-xs font-medium">{s.label}</p>
                <p className="text-3xl font-bold mt-1">{s.value}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Active alerts */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
      >
        <Card className="bg-card shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">
              Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <Table data-ocid="alerts.active.table">
              <TableHeader>
                <TableRow>
                  <TableHead>Field</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Message</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {active.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="text-center text-muted-foreground py-6"
                      data-ocid="alerts.active.empty_state"
                    >
                      No active alerts. All clear! 🌱
                    </TableCell>
                  </TableRow>
                )}
                {active.map((a, i) => (
                  <TableRow key={a.id} data-ocid={`alerts.active.row.${i + 1}`}>
                    <TableCell className="font-medium">{a.fieldName}</TableCell>
                    <TableCell className="text-sm">{a.alertType}</TableCell>
                    <TableCell>
                      <SeverityBadge severity={a.severity} />
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-xs">
                      {a.message}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {a.createdAt}
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 text-xs text-emerald-700 border-emerald-300 hover:bg-emerald-50"
                        data-ocid={`alerts.resolve.button.${i + 1}`}
                        onClick={() => onResolveAlert(a.id)}
                      >
                        <CheckCircle className="w-3.5 h-3.5 mr-1" /> Resolve
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>

      {/* Resolved */}
      {resolved.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.3 } }}
        >
          <Card className="bg-card shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-muted-foreground">
                Resolved Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <Table data-ocid="alerts.resolved.table">
                <TableHeader>
                  <TableRow>
                    <TableHead>Field</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {resolved.map((a, i) => (
                    <TableRow
                      key={a.id}
                      className="opacity-60"
                      data-ocid={`alerts.resolved.row.${i + 1}`}
                    >
                      <TableCell className="font-medium">
                        {a.fieldName}
                      </TableCell>
                      <TableCell className="text-sm">{a.alertType}</TableCell>
                      <TableCell>
                        <SeverityBadge severity={a.severity} />
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-xs">
                        {a.message}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {a.createdAt}
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-emerald-100 text-emerald-800">
                          Resolved
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
