"use client";

import { FieldGroup, Input, Textarea } from "../EditorFields";

interface ContactData {
  title: string;
  subtitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  social: {
    linkedin: string;
    github: string;
    twitter: string;
  };
}

interface Props {
  data: ContactData;
  onChange: (data: ContactData) => void;
}

export default function ContactEditor({ data, onChange }: Props) {
  const set = (key: keyof Omit<ContactData, "social">) => (val: string) =>
    onChange({ ...data, [key]: val });

  const setSocial = (key: keyof ContactData["social"]) => (val: string) =>
    onChange({ ...data, social: { ...data.social, [key]: val } });

  return (
    <div className="space-y-6 max-w-2xl">
      <FieldGroup label="Section Info">
        <Input label="Section Title" value={data.title} onChange={set("title")} />
        <Textarea label="Subtitle" value={data.subtitle} onChange={set("subtitle")} rows={2} />
      </FieldGroup>

      <FieldGroup label="Contact Details">
        <Input label="Email" value={data.email} onChange={set("email")} type="email" />
        <Input label="Phone" value={data.phone} onChange={set("phone")} />
        <Input label="Location" value={data.location} onChange={set("location")} />
        <Input label="Website" value={data.website} onChange={set("website")} />
      </FieldGroup>

      <FieldGroup label="Social Links (optional)">
        <Input label="LinkedIn URL" value={data.social?.linkedin || ""} onChange={setSocial("linkedin")} placeholder="https://linkedin.com/in/..." />
        <Input label="GitHub URL" value={data.social?.github || ""} onChange={setSocial("github")} placeholder="https://github.com/..." />
        <Input label="Twitter URL" value={data.social?.twitter || ""} onChange={setSocial("twitter")} placeholder="https://twitter.com/..." />
      </FieldGroup>
    </div>
  );
}
