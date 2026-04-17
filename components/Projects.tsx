import { Factory, Cpu, Shield, Home as HomeIcon } from "lucide-react";
import type { LucideProps } from "lucide-react";
import type { ComponentType } from "react";

const iconMap: Record<string, ComponentType<LucideProps>> = {
  factory: Factory,
  cpu: Cpu,
  shield: Shield,
  home: HomeIcon,
};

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

export default function Projects({ data }: { data: ProjectsData }) {
  return (
    <section id="projects" className="py-24" style={{ background: "#0f172a" }}>
      <div className="section-container">
        <h2 className="section-title">{data.title}</h2>
        <div className="section-divider" />

        <div className="grid sm:grid-cols-2 gap-6">
          {data.items.map((project, i) => {
            const Icon = iconMap[project.icon] || Cpu;
            return (
              <div key={i} className="card p-7 flex flex-col gap-4">
                <div className="flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "rgba(14,165,233,0.12)" }}
                  >
                    <Icon size={22} style={{ color: "#0ea5e9" }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base" style={{ color: "#f1f5f9" }}>
                      {project.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="text-xs px-2.5 py-1 rounded-md font-medium"
                      style={{
                        background: "rgba(14,165,233,0.08)",
                        border: "1px solid rgba(14,165,233,0.2)",
                        color: "#38bdf8",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
