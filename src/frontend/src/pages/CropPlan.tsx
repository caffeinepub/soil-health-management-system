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
import { Textarea } from "@/components/ui/textarea";
import { FlaskConical, Plus, Sprout } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { CropRecommendation, Field } from "../types";

interface CropPlanProps {
  fields: Field[];
  recommendations: CropRecommendation[];
  onAddRecommendation: (
    fieldId: number,
    cropName: string,
    action: string,
    n: number,
    p: number,
    k: number,
  ) => void;
}

export default function CropPlan({
  fields,
  recommendations,
  onAddRecommendation,
}: CropPlanProps) {
  const [open, setOpen] = useState(false);
  const [fieldId, setFieldId] = useState("");
  const [cropName, setCropName] = useState("");
  const [action, setAction] = useState("");
  const [n, setN] = useState("");
  const [p, setP] = useState("");
  const [k, setK] = useState("");

  const handleSubmit = () => {
    if (!fieldId || !cropName || !action) return;
    onAddRecommendation(
      Number.parseInt(fieldId),
      cropName,
      action,
      Number.parseFloat(n) || 0,
      Number.parseFloat(p) || 0,
      Number.parseFloat(k) || 0,
    );
    setFieldId("");
    setCropName("");
    setAction("");
    setN("");
    setP("");
    setK("");
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-foreground">Crop Plan</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage crop recommendations per field
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              data-ocid="cropplan.add.open_modal_button"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Plus className="w-4 h-4 mr-2" /> Add Recommendation
            </Button>
          </DialogTrigger>
          <DialogContent data-ocid="cropplan.add.dialog">
            <DialogHeader>
              <DialogTitle>Add Crop Recommendation</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div>
                <Label>Field</Label>
                <Select value={fieldId} onValueChange={setFieldId}>
                  <SelectTrigger
                    data-ocid="cropplan.field.select"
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
                <Label>Crop Name</Label>
                <Input
                  data-ocid="cropplan.crop_name.input"
                  value={cropName}
                  onChange={(e) => setCropName(e.target.value)}
                  placeholder="e.g. Winter Wheat"
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Recommended Action</Label>
                <Textarea
                  data-ocid="cropplan.action.textarea"
                  value={action}
                  onChange={(e) => setAction(e.target.value)}
                  placeholder="Describe the recommended treatment or action…"
                  className="mt-1"
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <Label>N (kg/ha)</Label>
                  <Input
                    data-ocid="cropplan.n.input"
                    type="number"
                    value={n}
                    onChange={(e) => setN(e.target.value)}
                    placeholder="45"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>P (kg/ha)</Label>
                  <Input
                    data-ocid="cropplan.p.input"
                    type="number"
                    value={p}
                    onChange={(e) => setP(e.target.value)}
                    placeholder="30"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>K (mg/kg)</Label>
                  <Input
                    data-ocid="cropplan.k.input"
                    type="number"
                    value={k}
                    onChange={(e) => setK(e.target.value)}
                    placeholder="180"
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                data-ocid="cropplan.add.cancel_button"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                data-ocid="cropplan.add.submit_button"
                onClick={handleSubmit}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Add Recommendation
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations.length === 0 && (
          <div
            className="col-span-2 text-center py-12 text-muted-foreground"
            data-ocid="cropplan.empty_state"
          >
            No recommendations yet. Click "Add Recommendation" to create one.
          </div>
        )}
        {recommendations.map((r, i) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { delay: i * 0.07 } }}
          >
            <Card
              className="bg-card shadow-card hover:shadow-card-hover transition-shadow"
              data-ocid={`cropplan.recommendation.item.${i + 1}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                      <Sprout className="w-4.5 h-4.5 text-primary" />
                      {r.cropName}
                    </CardTitle>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {r.fieldName}
                    </p>
                  </div>
                  <Badge variant="secondary" className="text-xs shrink-0">
                    {r.fieldName}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-foreground/80 mb-4 leading-relaxed">
                  {r.action}
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    {
                      label: "Nitrogen",
                      value: r.n,
                      unit: "kg/ha",
                      color: "bg-emerald-100 text-emerald-800",
                    },
                    {
                      label: "Phosphorus",
                      value: r.p,
                      unit: "kg/ha",
                      color: "bg-blue-100 text-blue-800",
                    },
                    {
                      label: "Potassium",
                      value: r.k,
                      unit: "mg/kg",
                      color: "bg-amber-100 text-amber-800",
                    },
                  ].map((nutrient) => (
                    <div
                      key={nutrient.label}
                      className={`rounded-lg p-2.5 text-center ${nutrient.color}`}
                    >
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <FlaskConical className="w-3 h-3" />
                        <span className="text-xs font-medium">
                          {nutrient.label}
                        </span>
                      </div>
                      <p className="text-lg font-bold">{nutrient.value}</p>
                      <p className="text-xs opacity-70">{nutrient.unit}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
