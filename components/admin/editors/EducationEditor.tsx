"use client";

import { FieldGroup, Input, Select } from "../EditorFields";
import { Plus, Trash2 } from "lucide-react";

interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status: string;
}

interface EducationData {
  title: string;
  items: EducationItem[];
}

interface Props {
  data: EducationData;
  onChange: (data: EducationData) => void;
}

const statusOptions = [
  { value: "Completed", label: "Completed" },
  { value: "In Progress", label: "In Progress" },
];

export default function EducationEditor({ data, onChange }: Props) {
  const updateItem = (i: number, updated: EducationItem) => {
    const items = [...data.items];
    items[i] = updated;
    onChange({ ...data, items });
  };

  const addItem = () => {
    onChange({
      ...data,
      items: [
        ...data.items,
        { degree: "New Degree", institution: "Institution", period: "2024 – Present", status: "In Progress" },
      ],
    });
  };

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
              {item.degree || "New Entry"}
            </p>
            <button
              onClick={() => removeItem(i)}
              className="p-1 rounded"
              style={{ color: "#ef4444" }}
            >
              <Trash2 size={14} />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Degree / Diploma" value={item.degree} onChange={(v) => updateItem(i, { ...item, degree: v })} />
            <Input label="Institution" value={item.institution} onChange={(v) => updateItem(i, { ...item, institution: v })} />
            <Input label="Period" value={item.period} onChange={(v) => updateItem(i, { ...item, period: v })} />
            <Select label="Status" value={item.status} options={statusOptions} onChange={(v) => updateItem(i, { ...item, status: v })} />
          </div>
        </div>
      ))}

      <button
        onClick={addItem}
        className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-lg"
        style={{ border: "1px dashed #1e2d3d", color: "#64748b" }}
      >
        <Plus size={15} />
        Add Entry
      </button>
    </div>
  );
}
