"use client";

import { FieldGroup, Input, Textarea, Select } from "../EditorFields";
import { Plus, Trash2 } from "lucide-react";

interface CompetencyItem {
  icon: string;
  title: string;
  description: string;
}

interface CompetenciesData {
  title: string;
  items: CompetencyItem[];
}

interface Props {
  data: CompetenciesData;
  onChange: (data: CompetenciesData) => void;
}

const iconOptions = [
  { value: "cpu", label: "CPU / Hardware" },
  { value: "workflow", label: "Workflow" },
  { value: "shield", label: "Shield / Security" },
  { value: "code", label: "Code" },
  { value: "server", label: "Server" },
  { value: "microchip", label: "Microchip" },
];

export default function CompetenciesEditor({ data, onChange }: Props) {
  const updateItem = (i: number, updated: CompetencyItem) => {
    const items = [...data.items];
    items[i] = updated;
    onChange({ ...data, items });
  };

  const addItem = () =>
    onChange({
      ...data,
      items: [...data.items, { icon: "cpu", title: "New Competency", description: "" }],
    });

  const removeItem = (i: number) =>
    onChange({ ...data, items: data.items.filter((_, idx) => idx !== i) });

  return (
    <div className="space-y-4 max-w-2xl">
      <FieldGroup label="Section">
        <Input
          label="Section Title"
          value={data.title}
          onChange={(val) => onChange({ ...data, title: val })}
        />
      </FieldGroup>

      {data.items.map((item, i) => (
        <div
          key={i}
          className="rounded-xl p-5"
          style={{ border: "1px solid #1e2d3d", background: "#111827" }}
        >
          <div className="flex items-start justify-between mb-4">
            <p className="text-sm font-medium" style={{ color: "#f1f5f9" }}>
              {item.title}
            </p>
            <button
              onClick={() => removeItem(i)}
              className="p-1 rounded"
              style={{ color: "#ef4444" }}
            >
              <Trash2 size={14} />
            </button>
          </div>
          <div className="space-y-3">
            <div className="grid sm:grid-cols-2 gap-3">
              <Input label="Title" value={item.title} onChange={(v) => updateItem(i, { ...item, title: v })} />
              <Select label="Icon" value={item.icon} options={iconOptions} onChange={(v) => updateItem(i, { ...item, icon: v })} />
            </div>
            <Textarea label="Description" value={item.description} onChange={(v) => updateItem(i, { ...item, description: v })} rows={2} />
          </div>
        </div>
      ))}

      <button
        onClick={addItem}
        className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-lg"
        style={{ border: "1px dashed #1e2d3d", color: "#64748b" }}
      >
        <Plus size={15} />
        Add Competency
      </button>
    </div>
  );
}
