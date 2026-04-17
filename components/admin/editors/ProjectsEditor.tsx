"use client";

import { FieldGroup, Input, Textarea, Select } from "../EditorFields";
import { Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  icon: string;
}

interface ProjectsData {
  title: string;
  items: ProjectItem[];
}

interface Props {
  data: ProjectsData;
  onChange: (data: ProjectsData) => void;
}

const iconOptions = [
  { value: "factory", label: "Factory" },
  { value: "cpu", label: "CPU / Chip" },
  { value: "shield", label: "Shield" },
  { value: "home", label: "Home" },
  { value: "code", label: "Code" },
  { value: "server", label: "Server" },
];

export default function ProjectsEditor({ data, onChange }: Props) {
  const [expanded, setExpanded] = useState<number>(0);

  const updateItem = (i: number, updated: ProjectItem) => {
    const items = [...data.items];
    items[i] = updated;
    onChange({ ...data, items });
  };

  const addItem = () => {
    onChange({
      ...data,
      items: [
        ...data.items,
        { title: "New Project", description: "", tags: [], icon: "cpu" },
      ],
    });
    setExpanded(data.items.length);
  };

  const removeItem = (i: number) => {
    onChange({ ...data, items: data.items.filter((_, idx) => idx !== i) });
    setExpanded(0);
  };

  const updateTags = (i: number, raw: string) => {
    updateItem(i, {
      ...data.items[i],
      tags: raw.split(",").map((t) => t.trim()).filter(Boolean),
    });
  };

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
          className="rounded-xl overflow-hidden"
          style={{ border: "1px solid #1e2d3d", background: "#111827" }}
        >
          <div className="flex items-center justify-between p-4">
            <button
              onClick={() => setExpanded(expanded === i ? -1 : i)}
              className="flex-1 flex items-center gap-2 text-left"
            >
              <span className="font-medium text-sm" style={{ color: "#f1f5f9" }}>
                {item.title || "Untitled Project"}
              </span>
              {expanded === i ? (
                <ChevronUp size={14} style={{ color: "#64748b" }} className="ml-auto" />
              ) : (
                <ChevronDown size={14} style={{ color: "#64748b" }} className="ml-auto" />
              )}
            </button>
            <button
              onClick={() => removeItem(i)}
              className="ml-3 p-1 rounded"
              style={{ color: "#ef4444" }}
            >
              <Trash2 size={14} />
            </button>
          </div>

          {expanded === i && (
            <div className="px-4 pb-5 space-y-4 border-t" style={{ borderColor: "#1e2d3d" }}>
              <div className="pt-4 space-y-4">
                <Input label="Project Title" value={item.title} onChange={(v) => updateItem(i, { ...item, title: v })} />
                <Textarea label="Description" value={item.description} onChange={(v) => updateItem(i, { ...item, description: v })} rows={3} />
                <Input
                  label="Tags (comma-separated)"
                  value={item.tags.join(", ")}
                  onChange={(v) => updateTags(i, v)}
                  placeholder="ESP32, IoT, Python"
                />
                <Select
                  label="Icon"
                  value={item.icon}
                  options={iconOptions}
                  onChange={(v) => updateItem(i, { ...item, icon: v })}
                />
              </div>
            </div>
          )}
        </div>
      ))}

      <button
        onClick={addItem}
        className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-lg"
        style={{ border: "1px dashed #1e2d3d", color: "#64748b" }}
      >
        <Plus size={15} />
        Add Project
      </button>
    </div>
  );
}
