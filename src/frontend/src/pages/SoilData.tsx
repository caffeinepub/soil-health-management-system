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
import { Plus } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Field, SoilData as SoilDataType } from "../types";

interface SoilDataProps {
  fields: Field[];
  soilData: SoilDataType[];
  onAddSoilData: (data: Omit<SoilDataType, "id" | "fieldName">) => void;
}

export default function SoilData({
  fields,
  soilData,
  onAddSoilData,
}: SoilDataProps) {
  const [open, setOpen] = useState(false);
  const [fieldId, setFieldId] = useState("");
  const [ph, setPh] = useState("");
  const [nitrogen, setNitrogen] = useState("");
  const [phosphorus, setPhosphorus] = useState("");
  const [potassium, setPotassium] = useState("");
  const [organicMatter, setOrganicMatter] = useState("");
  const [moisture, setMoisture] = useState("");
  const [notes, setNotes] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const handleSubmit = () => {
    if (!fieldId || !ph || !nitrogen || !phosphorus || !potassium) return;
    onAddSoilData({
      fieldId: Number.parseInt(fieldId),
      ph: Number.parseFloat(ph),
      nitrogen: Number.parseFloat(nitrogen),
      phosphorus: Number.parseFloat(phosphorus),
      potassium: Number.parseFloat(potassium),
      organicMatter: Number.parseFloat(organicMatter) || 0,
      moisture: Number.parseFloat(moisture) || 0,
      date,
      notes,
    });
    setFieldId("");
    setPh("");
    setNitrogen("");
    setPhosphorus("");
    setPotassium("");
    setOrganicMatter("");
    setMoisture("");
    setNotes("");
    setOpen(false);
  };

  function phColor(ph: number) {
    if (ph >= 6.0 && ph <= 7.0) return "text-emerald-600 font-semibold";
    if (ph >= 5.5 && ph < 6.0) return "text-amber-600 font-semibold";
    return "text-red-600 font-semibold";
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-foreground">Soil Data</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Track soil test results across all fields
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              data-ocid="soildata.add.open_modal_button"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Plus className="w-4 h-4 mr-2" /> Add Soil Data
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg" data-ocid="soildata.add.dialog">
            <DialogHeader>
              <DialogTitle>Add Soil Test Data</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-2">
              <div className="col-span-2">
                <Label>Field</Label>
                <Select value={fieldId} onValueChange={setFieldId}>
                  <SelectTrigger
                    data-ocid="soildata.field.select"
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
                <Label>pH</Label>
                <Input
                  data-ocid="soildata.ph.input"
                  type="number"
                  step="0.1"
                  value={ph}
                  onChange={(e) => setPh(e.target.value)}
                  placeholder="6.8"
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Date</Label>
                <Input
                  data-ocid="soildata.date.input"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Nitrogen (kg/ha)</Label>
                <Input
                  data-ocid="soildata.nitrogen.input"
                  type="number"
                  value={nitrogen}
                  onChange={(e) => setNitrogen(e.target.value)}
                  placeholder="42"
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Phosphorus (kg/ha)</Label>
                <Input
                  data-ocid="soildata.phosphorus.input"
                  type="number"
                  value={phosphorus}
                  onChange={(e) => setPhosphorus(e.target.value)}
                  placeholder="28"
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Potassium (mg/kg)</Label>
                <Input
                  data-ocid="soildata.potassium.input"
                  type="number"
                  value={potassium}
                  onChange={(e) => setPotassium(e.target.value)}
                  placeholder="180"
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Organic Matter (%)</Label>
                <Input
                  data-ocid="soildata.organic.input"
                  type="number"
                  step="0.1"
                  value={organicMatter}
                  onChange={(e) => setOrganicMatter(e.target.value)}
                  placeholder="3.2"
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Moisture (%)</Label>
                <Input
                  data-ocid="soildata.moisture.input"
                  type="number"
                  value={moisture}
                  onChange={(e) => setMoisture(e.target.value)}
                  placeholder="65"
                  className="mt-1"
                />
              </div>
              <div className="col-span-2">
                <Label>Notes</Label>
                <Textarea
                  data-ocid="soildata.notes.textarea"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Additional observations…"
                  className="mt-1"
                  rows={2}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                data-ocid="soildata.add.cancel_button"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                data-ocid="soildata.add.submit_button"
                onClick={handleSubmit}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Save Data
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }}
      >
        <Card className="bg-card shadow-card">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              All Soil Records
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0 overflow-x-auto">
            <Table data-ocid="soildata.table">
              <TableHeader>
                <TableRow>
                  <TableHead>Field</TableHead>
                  <TableHead>pH</TableHead>
                  <TableHead>N (kg/ha)</TableHead>
                  <TableHead>P (kg/ha)</TableHead>
                  <TableHead>K (mg/kg)</TableHead>
                  <TableHead>OM%</TableHead>
                  <TableHead>Moisture%</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {soilData.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={9}
                      className="text-center text-muted-foreground py-8"
                      data-ocid="soildata.empty_state"
                    >
                      No soil data yet.
                    </TableCell>
                  </TableRow>
                )}
                {soilData.map((d, i) => (
                  <TableRow key={d.id} data-ocid={`soildata.row.${i + 1}`}>
                    <TableCell className="font-medium">{d.fieldName}</TableCell>
                    <TableCell className={phColor(d.ph)}>{d.ph}</TableCell>
                    <TableCell>{d.nitrogen}</TableCell>
                    <TableCell>{d.phosphorus}</TableCell>
                    <TableCell>{d.potassium}</TableCell>
                    <TableCell>{d.organicMatter}%</TableCell>
                    <TableCell>{d.moisture}%</TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {d.date}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm max-w-xs truncate">
                      {d.notes}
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
