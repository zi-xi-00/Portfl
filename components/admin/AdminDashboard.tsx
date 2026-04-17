"use client";

import { useState, useCallback } from "react";
import { signOut } from "next-auth/react";
import {
  Home,
  User,
  Briefcase,
  FolderOpen,
  GraduationCap,
  Mail,
  Code,
  LogOut,
  Save,
  ChevronRight,
  Eye,
  CheckCircle,
  AlertCircle,
  Zap,
} from "lucide-react";
import HeroEditor from "./editors/HeroEditor";
import AboutEditor from "./editors/AboutEditor";
import ExperienceEditor from "./editors/ExperienceEditor";
import ProjectsEditor from "./editors/ProjectsEditor";
import EducationEditor from "./editors/EducationEditor";
import ContactEditor from "./editors/ContactEditor";
import SkillsEditor from "./editors/SkillsEditor";
import CompetenciesEditor from "./editors/CompetenciesEditor";

type SectionKey =
  | "hero"
  | "about"
  | "competencies"
  | "experience"
  | "skills"
  | "projects"
  | "education"
  | "contact";

const sections: { key: SectionKey; label: string; icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }> }[] = [
  { key: "hero", label: "Hero", icon: Home },
  { key: "about", label: "About", icon: User },
  { key: "competencies", label: "Competencies", icon: Zap },
  { key: "experience", label: "Experience", icon: Briefcase },
  { key: "skills", label: "Skills", icon: Code },
  { key: "projects", label: "Projects", icon: FolderOpen },
  { key: "education", label: "Education", icon: GraduationCap },
  { key: "contact", label: "Contact", icon: Mail },
];

interface AdminDashboardProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialContent: Record<string, any>;
}

export default function AdminDashboard({ initialContent }: AdminDashboardProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [content, setContent] = useState<Record<string, any>>(initialContent);
  const [activeSection, setActiveSection] = useState<SectionKey>("hero");
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");

  const updateSection = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (key: string, data: any) => {
      setContent((prev) => ({ ...prev, [key]: data }));
    },
    []
  );

  const handleSave = async () => {
    setSaving(true);
    setSaveStatus("idle");
    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      if (res.ok) {
        setSaveStatus("success");
      } else {
        setSaveStatus("error");
      }
    } catch {
      setSaveStatus("error");
    } finally {
      setSaving(false);
      setTimeout(() => setSaveStatus("idle"), 3000);
    }
  };

  const renderEditor = () => {
    switch (activeSection) {
      case "hero":
        return (
          <HeroEditor
            data={content.hero}
            onChange={(d) => updateSection("hero", d)}
          />
        );
      case "about":
        return (
          <AboutEditor
            data={content.about}
            onChange={(d) => updateSection("about", d)}
          />
        );
      case "competencies":
        return (
          <CompetenciesEditor
            data={content.competencies}
            onChange={(d) => updateSection("competencies", d)}
          />
        );
      case "experience":
        return (
          <ExperienceEditor
            data={content.experience}
            onChange={(d) => updateSection("experience", d)}
          />
        );
      case "skills":
        return (
          <SkillsEditor
            data={content.skills}
            onChange={(d) => updateSection("skills", d)}
          />
        );
      case "projects":
        return (
          <ProjectsEditor
            data={content.projects}
            onChange={(d) => updateSection("projects", d)}
          />
        );
      case "education":
        return (
          <EducationEditor
            data={content.education}
            onChange={(d) => updateSection("education", d)}
          />
        );
      case "contact":
        return (
          <ContactEditor
            data={content.contact}
            onChange={(d) => updateSection("contact", d)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: "#0a0f1e" }}>
      {/* Sidebar */}
      <aside
        className="w-64 flex flex-col shrink-0"
        style={{
          background: "#0d1526",
          borderRight: "1px solid #1e2d3d",
          position: "sticky",
          top: 0,
          height: "100vh",
        }}
      >
        {/* Logo */}
        <div className="p-5 border-b" style={{ borderColor: "#1e2d3d" }}>
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold"
              style={{ background: "rgba(14,165,233,0.15)", color: "#0ea5e9" }}
            >
              MA
            </div>
            <div>
              <p className="text-sm font-semibold" style={{ color: "#f1f5f9" }}>
                Portfolio Admin
              </p>
              <p className="text-xs" style={{ color: "#475569" }}>
                Content Manager
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 overflow-y-auto">
          <p
            className="text-xs font-semibold uppercase tracking-wider px-3 py-2"
            style={{ color: "#334155" }}
          >
            Sections
          </p>
          {sections.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveSection(key)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium mb-1 transition-all"
              style={
                activeSection === key
                  ? {
                      background: "rgba(14,165,233,0.12)",
                      color: "#0ea5e9",
                      border: "1px solid rgba(14,165,233,0.2)",
                    }
                  : {
                      color: "#64748b",
                      background: "transparent",
                      border: "1px solid transparent",
                    }
              }
            >
              <Icon size={16} />
              {label}
              {activeSection === key && (
                <ChevronRight size={14} className="ml-auto" />
              )}
            </button>
          ))}
        </nav>

        {/* Bottom actions */}
        <div className="p-3 border-t space-y-2" style={{ borderColor: "#1e2d3d" }}>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition-colors"
            style={{ color: "#64748b" }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#0ea5e9")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#64748b")
            }
          >
            <Eye size={15} />
            View Portfolio
          </a>
          <button
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition-colors"
            style={{ color: "#64748b" }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#ef4444")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#64748b")
            }
          >
            <LogOut size={15} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-auto">
        {/* Top bar */}
        <header
          className="flex items-center justify-between px-6 py-4 sticky top-0 z-10"
          style={{
            background: "rgba(10,15,30,0.95)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid #1e2d3d",
          }}
        >
          <div>
            <h1 className="text-lg font-bold" style={{ color: "#f1f5f9" }}>
              {sections.find((s) => s.key === activeSection)?.label} Editor
            </h1>
            <p className="text-xs" style={{ color: "#475569" }}>
              Changes are saved to content.json
            </p>
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
            style={
              saveStatus === "success"
                ? {
                    background: "rgba(34,197,94,0.15)",
                    border: "1px solid rgba(34,197,94,0.3)",
                    color: "#22c55e",
                  }
                : saveStatus === "error"
                ? {
                    background: "rgba(239,68,68,0.15)",
                    border: "1px solid rgba(239,68,68,0.3)",
                    color: "#ef4444",
                  }
                : {
                    background: "#0ea5e9",
                    border: "1px solid #0ea5e9",
                    color: "white",
                    opacity: saving ? 0.7 : 1,
                  }
            }
          >
            {saveStatus === "success" ? (
              <>
                <CheckCircle size={15} />
                Saved!
              </>
            ) : saveStatus === "error" ? (
              <>
                <AlertCircle size={15} />
                Error
              </>
            ) : (
              <>
                <Save size={15} />
                {saving ? "Saving..." : "Save Changes"}
              </>
            )}
          </button>
        </header>

        {/* Editor area */}
        <div className="flex-1 p-6">{renderEditor()}</div>
      </div>
    </div>
  );
}
