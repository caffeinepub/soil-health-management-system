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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MapPin, Plus, Trash2, Wheat } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Field } from "../types";

interface FieldsProps {
  fields: Field[];
  onAddField: (
    name: string,
    location: string,
    area: number,
    cropType: string,
  ) => void;
  onDeleteField: (id: number) => void;
}

export default function Fields({
  fields,
  onAddField,
  onDeleteField,
}: FieldsProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [area, setArea] = useState("");
  const [cropType, setCropType] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const handleSubmit = () => {
    if (!name || !location || !area || !cropType) return;
    onAddField(name, location, Number.parseFloat(area), cropType);
    setName("");
    setLocation("");
    setArea("");
    setCropType("");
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
          <h1 className="text-2xl font-bold text-foreground">Fields</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage your agricultural fields
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              data-ocid="fields.add_field.open_modal_button"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Plus className="w-4 h-4 mr-2" /> Add Field
            </Button>
          </DialogTrigger>
          <DialogContent data-ocid="fields.add_field.dialog">
            <DialogHeader>
              <DialogTitle>Add New Field</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div>
                <Label htmlFor="field-name">Field Name</Label>
                <Input
                  id="field-name"
                  data-ocid="fields.name.input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. North Meadow"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="field-loc">Location</Label>
                <Input
                  id="field-loc"
                  data-ocid="fields.location.input"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Section A, Block 2"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="field-area">Area (ha)</Label>
                <Input
                  id="field-area"
                  data-ocid="fields.area.input"
                  type="number"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g. 10.5"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="field-crop">Crop Type</Label>
                <Input
                  id="field-crop"
                  data-ocid="fields.crop_type.input"
                  value={cropType}
                  onChange={(e) => setCropType(e.target.value)}
                  placeholder="e.g. Wheat"
                  className="mt-1"
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                data-ocid="fields.add_field.cancel_button"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                data-ocid="fields.add_field.submit_button"
                onClick={handleSubmit}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Add Field
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Fields", value: fields.length },
          {
            label: "Total Area",
            value: `${fields.reduce((s, f) => s + f.area, 0).toFixed(1)} ha`,
          },
          {
            label: "Crop Types",
            value: new Set(fields.map((f) => f.cropType)).size,
          },
          {
            label: "Avg Area",
            value:
              fields.length > 0
                ? `${(fields.reduce((s, f) => s + f.area, 0) / fields.length).toFixed(1)} ha`
                : "—",
          },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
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

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
      >
        <Card className="bg-card shadow-card">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">All Fields</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <Table data-ocid="fields.table">
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Area (ha)</TableHead>
                  <TableHead>Crop Type</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {fields.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="text-center text-muted-foreground py-8"
                      data-ocid="fields.empty_state"
                    >
                      No fields added yet. Click "Add Field" to get started.
                    </TableCell>
                  </TableRow>
                )}
                {fields.map((f, i) => (
                  <TableRow key={f.id} data-ocid={`fields.row.${i + 1}`}>
                    <TableCell className="font-medium">
                      <span className="flex items-center gap-1.5">
                        <Wheat className="w-3.5 h-3.5 text-primary" />
                        {f.name}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1 text-muted-foreground text-sm">
                        <MapPin className="w-3 h-3" />
                        {f.location}
                      </span>
                    </TableCell>
                    <TableCell>{f.area}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{f.cropType}</Badge>
                    </TableCell>
                    <TableCell>
                      <Dialog
                        open={deleteConfirm === f.id}
                        onOpenChange={(v) => setDeleteConfirm(v ? f.id : null)}
                      >
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive hover:bg-destructive/10 h-7 w-7 p-0"
                            data-ocid={`fields.delete_button.${i + 1}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent data-ocid="fields.delete.dialog">
                          <DialogHeader>
                            <DialogTitle>Delete Field</DialogTitle>
                          </DialogHeader>
                          <p className="text-sm text-muted-foreground">
                            Are you sure you want to delete{" "}
                            <strong>{f.name}</strong>? This action cannot be
                            undone.
                          </p>
                          <DialogFooter>
                            <Button
                              variant="outline"
                              data-ocid="fields.delete.cancel_button"
                              onClick={() => setDeleteConfirm(null)}
                            >
                              Cancel
                            </Button>
                            <Button
                              variant="destructive"
                              data-ocid="fields.delete.confirm_button"
                              onClick={() => {
                                onDeleteField(f.id);
                                setDeleteConfirm(null);
                              }}
                            >
                              Delete
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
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
