"use client";

import { FieldGroup, Input, Textarea } from "../EditorFields";
import { Plus, Trash2 } from "lucide-react";

interface AboutData {
  title: string;
  paragraphs: string[];
}

interface Props {
  data: AboutData;
  onChange: (data: AboutData) => void;
}

export default function AboutEditor({ data, onChange }: Props) {
  const updateParagraph = (i: number, val: string) => {
    const updated = [...data.paragraphs];
    updated[i] = val;
    onChange({ ...data, paragraphs: updated });
  };

  const addParagraph = () =>
    onChange({ ...data, paragraphs: [...data.paragraphs, ""] });

  const removeParagraph = (i: number) =>
    onChange({
      ...data,
      paragraphs: data.paragraphs.filter((_, idx) => idx !== i),
    });

  return (
    <div className="space-y-6 max-w-2xl">
      <FieldGroup label="Section Info">
        <Input
          label="Section Title"
          value={data.title}
          onChange={(val) => onChange({ ...data, title: val })}
        />
      </FieldGroup>

      <FieldGroup label="Paragraphs">
        {data.paragraphs.map((para, i) => (
          <div key={i} className="relative">
            <Textarea
              label={`Paragraph ${i + 1}`}
              value={para}
              onChange={(val) => updateParagraph(i, val)}
              rows={4}
            />
            <button
              onClick={() => removeParagraph(i)}
              className="absolute top-0 right-0 p-1 rounded"
              style={{ color: "#ef4444" }}
              title="Remove paragraph"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
        <button
          onClick={addParagraph}
          className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg"
          style={{
            border: "1px dashed #1e2d3d",
            color: "#64748b",
          }}
        >
          <Plus size={14} />
          Add Paragraph
        </button>
      </FieldGroup>
    </div>
  );
}
