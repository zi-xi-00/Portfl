"use client";

import { FieldGroup, Input, Textarea } from "../EditorFields";
import { Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
}

interface ExperienceData {
  title: string;
  items: ExperienceItem[];
}

interface Props {
  data: ExperienceData;
  onChange: (data: ExperienceData) => void;
}

export default function ExperienceEditor({ data, onChange }: Props) {
  const [expanded, setExpanded] = useState<number>(0);

  const updateItem = (i: number, updated: ExperienceItem) => {
    const items = [...data.items];
    items[i] = updated;
    onChange({ ...data, items });
  };

  const addItem = () => {
    const newItem: ExperienceItem = {
      role: "New Role",
      company: "Company Name",
      period: "2024 – Present",
      location: "Location",
      bullets: ["Describe your responsibilities here."],
    };
    onChange({ ...data, items: [...data.items, newItem] });
    setExpanded(data.items.length);
  };

  const removeItem = (i: number) => {
    onChange({ ...data, items: data.items.filter((_, idx) => idx !== i) });
    setExpanded(0);
  };

  const updateBullet = (itemIdx: number, bulletIdx: number, val: string) => {
    const updated = { ...data.items[itemIdx] };
    updated.bullets = [...updated.bullets];
    updated.bullets[bulletIdx] = val;
    updateItem(itemIdx, updated);
  };

  const addBullet = (itemIdx: number) => {
    const updated = { ...data.items[itemIdx] };
    updated.bullets = [...updated.bullets, "New bullet point"];
    updateItem(itemIdx, updated);
  };

  const removeBullet = (itemIdx: number, bulletIdx: number) => {
    const updated = { ...data.items[itemIdx] };
    updated.bullets = updated.bullets.filter((_, i) => i !== bulletIdx);
    updateItem(itemIdx, updated);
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
          {/* Accordion header */}
          <div className="flex items-center justify-between p-4">
            <button
              onClick={() => setExpanded(expanded === i ? -1 : i)}
              className="flex-1 flex items-center gap-3 text-left"
            >
              <span className="font-medium text-sm" style={{ color: "#f1f5f9" }}>
                {item.role || "Untitled Role"}
              </span>
              <span className="text-xs" style={{ color: "#475569" }}>
                — {item.company}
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
              <div className="pt-4 grid sm:grid-cols-2 gap-4">
                <Input label="Role / Position" value={item.role} onChange={(v) => updateItem(i, { ...item, role: v })} />
                <Input label="Company" value={item.company} onChange={(v) => updateItem(i, { ...item, company: v })} />
                <Input label="Period" value={item.period} onChange={(v) => updateItem(i, { ...item, period: v })} />
                <Input label="Location" value={item.location} onChange={(v) => updateItem(i, { ...item, location: v })} />
              </div>

              <div>
                <p className="text-xs font-medium mb-2" style={{ color: "#64748b" }}>
                  Bullet Points
                </p>
                <div className="space-y-2">
                  {item.bullets.map((bullet, j) => (
                    <div key={j} className="flex gap-2">
                      <Textarea
                        label=""
                        value={bullet}
                        onChange={(v) => updateBullet(i, j, v)}
                        rows={2}
                      />
                      <button
                        onClick={() => removeBullet(i, j)}
                        className="mt-1 p-1 rounded shrink-0"
                        style={{ color: "#ef4444" }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => addBullet(i)}
                    className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg"
                    style={{ border: "1px dashed #1e2d3d", color: "#64748b" }}
                  >
                    <Plus size={12} />
                    Add Bullet
                  </button>
                </div>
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
        Add Experience
      </button>
    </div>
  );
}
