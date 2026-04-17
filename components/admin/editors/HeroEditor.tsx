"use client";

import { FieldGroup, Input, Textarea } from "../EditorFields";

interface HeroData {
  name: string;
  title: string;
  subtitle: string;
  description: string;
  email: string;
  phone: string;
  website: string;
  location: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

interface Props {
  data: HeroData;
  onChange: (data: HeroData) => void;
}

export default function HeroEditor({ data, onChange }: Props) {
  const set = (key: keyof HeroData) => (val: string) =>
    onChange({ ...data, [key]: val });

  return (
    <div className="space-y-6 max-w-2xl">
      <FieldGroup label="Personal Info">
        <Input label="Full Name" value={data.name} onChange={set("name")} />
        <Input label="Job Title" value={data.title} onChange={set("title")} />
        <Input label="Subtitle / Tagline" value={data.subtitle} onChange={set("subtitle")} />
        <Textarea label="Short Description" value={data.description} onChange={set("description")} rows={3} />
      </FieldGroup>

      <FieldGroup label="Contact Info">
        <Input label="Email" value={data.email} onChange={set("email")} type="email" />
        <Input label="Phone" value={data.phone} onChange={set("phone")} />
        <Input label="Website" value={data.website} onChange={set("website")} />
        <Input label="Location" value={data.location} onChange={set("location")} />
      </FieldGroup>

      <FieldGroup label="CTA Buttons">
        <Input label="Primary Button Text" value={data.ctaPrimary} onChange={set("ctaPrimary")} />
        <Input label="Secondary Button Text" value={data.ctaSecondary} onChange={set("ctaSecondary")} />
      </FieldGroup>
    </div>
  );
}
