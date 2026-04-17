"use client";

import { FieldGroup, Input } from "../EditorFields";
import { Plus, Trash2, X } from "lucide-react";

interface SkillCategory {
  name: string;
  items: string[];
}

interface SkillsData {
  title: string;
  categories: SkillCategory[];
}

interface Props {
  data: SkillsData;
  onChange: (data: SkillsData) => void;
}

export default function SkillsEditor({ data, onChange }: Props) {
  const updateCategory = (i: number, updated: SkillCategory) => {
    const categories = [...data.categories];
    categories[i] = updated;
    onChange({ ...data, categories });
  };

  const addCategory = () =>
    onChange({
      ...data,
      categories: [...data.categories, { name: "New Category", items: [] }],
    });

  const removeCategory = (i: number) =>
    onChange({
      ...data,
      categories: data.categories.filter((_, idx) => idx !== i),
    });

  const addSkill = (catIdx: number, val: string) => {
    if (!val.trim()) return;
    const cat = { ...data.categories[catIdx] };
    cat.items = [...cat.items, val.trim()];
    updateCategory(catIdx, cat);
  };

  const removeSkill = (catIdx: number, skillIdx: number) => {
    const cat = { ...data.categories[catIdx] };
    cat.items = cat.items.filter((_, i) => i !== skillIdx);
    updateCategory(catIdx, cat);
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

      {data.categories.map((cat, i) => (
        <div
          key={i}
          className="rounded-xl p-5"
          style={{ border: "1px solid #1e2d3d", background: "#111827" }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Input
              label="Category Name"
              value={cat.name}
              onChange={(v) => updateCategory(i, { ...cat, name: v })}
            />
            <button
              onClick={() => removeCategory(i)}
              className="mt-5 p-1.5 rounded shrink-0"
              style={{ color: "#ef4444" }}
            >
              <Trash2 size={14} />
            </button>
          </div>

          {/* Skills tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            {cat.items.map((skill, j) => (
              <span
                key={j}
                className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-md"
                style={{ background: "#1e2d3d", color: "#cbd5e1" }}
              >
                {skill}
                <button
                  onClick={() => removeSkill(i, j)}
                  style={{ color: "#64748b" }}
                >
                  <X size={11} />
                </button>
              </span>
            ))}
          </div>

          {/* Add skill input */}
          <SkillInput onAdd={(v) => addSkill(i, v)} />
        </div>
      ))}

      <button
        onClick={addCategory}
        className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-lg"
        style={{ border: "1px dashed #1e2d3d", color: "#64748b" }}
      >
        <Plus size={15} />
        Add Category
      </button>
    </div>
  );
}

function SkillInput({ onAdd }: { onAdd: (v: string) => void }) {
  return (
    <input
      type="text"
      placeholder="Type a skill and press Enter"
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          onAdd(e.currentTarget.value);
          e.currentTarget.value = "";
        }
      }}
      style={{
        background: "#0a0f1e",
        border: "1px solid #1e2d3d",
        borderRadius: "6px",
        color: "#e2e8f0",
        padding: "0.5rem 0.75rem",
        fontSize: "0.75rem",
        outline: "none",
        width: "100%",
      }}
    />
  );
}
