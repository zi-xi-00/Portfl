"use client";

const inputBase: React.CSSProperties = {
  background: "#0a0f1e",
  border: "1px solid #1e2d3d",
  borderRadius: "8px",
  color: "#e2e8f0",
  padding: "0.625rem 0.875rem",
  width: "100%",
  outline: "none",
  fontSize: "0.875rem",
  transition: "border-color 0.15s",
};

interface InputProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: string;
  placeholder?: string;
}

export function Input({ label, value, onChange, type = "text", placeholder }: InputProps) {
  return (
    <div>
      {label && (
        <label className="block text-xs font-medium mb-1.5" style={{ color: "#64748b" }}>
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={inputBase}
        onFocus={(e) => (e.target.style.borderColor = "#0ea5e9")}
        onBlur={(e) => (e.target.style.borderColor = "#1e2d3d")}
      />
    </div>
  );
}

interface TextareaProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
  placeholder?: string;
}

export function Textarea({ label, value, onChange, rows = 3, placeholder }: TextareaProps) {
  return (
    <div>
      {label && (
        <label className="block text-xs font-medium mb-1.5" style={{ color: "#64748b" }}>
          {label}
        </label>
      )}
      <textarea
        value={value}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{ ...inputBase, resize: "vertical" }}
        onFocus={(e) => (e.target.style.borderColor = "#0ea5e9")}
        onBlur={(e) => (e.target.style.borderColor = "#1e2d3d")}
      />
    </div>
  );
}

interface SelectProps {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (val: string) => void;
}

export function Select({ label, value, options, onChange }: SelectProps) {
  return (
    <div>
      {label && (
        <label className="block text-xs font-medium mb-1.5" style={{ color: "#64748b" }}>
          {label}
        </label>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ ...inputBase, cursor: "pointer" }}
        onFocus={(e) => (e.target.style.borderColor = "#0ea5e9")}
        onBlur={(e) => (e.target.style.borderColor = "#1e2d3d")}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} style={{ background: "#0a0f1e" }}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

interface FieldGroupProps {
  label: string;
  children: React.ReactNode;
}

export function FieldGroup({ label, children }: FieldGroupProps) {
  return (
    <div
      className="rounded-xl p-5 space-y-4"
      style={{ border: "1px solid #1e2d3d", background: "#111827" }}
    >
      <p
        className="text-xs font-semibold uppercase tracking-wider"
        style={{ color: "#475569" }}
      >
        {label}
      </p>
      {children}
    </div>
  );
}
