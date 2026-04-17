import {
  Cpu,
  Workflow,
  Shield,
  Code,
  Server,
  Microchip,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

const iconMap: Record<string, ComponentType<LucideProps>> = {
  cpu: Cpu,
  workflow: Workflow,
  shield: Shield,
  code: Code,
  server: Server,
  microchip: Cpu,
};

interface CompetencyItem {
  icon: string;
  title: string;
  description: string;
}

interface CompetenciesData {
  title: string;
  items: CompetencyItem[];
}

export default function Competencies({ data }: { data: CompetenciesData }) {
  return (
    <section id="competencies" className="py-24" style={{ background: "#0a0f1e" }}>
      <div className="section-container">
        <h2 className="section-title">{data.title}</h2>
        <div className="section-divider" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.items.map((item, i) => {
            const Icon = iconMap[item.icon] || Cpu;
            return (
              <div key={i} className="card p-6">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(14,165,233,0.12)" }}
                >
                  <Icon size={22} style={{ color: "#0ea5e9" }} />
                </div>
                <h3
                  className="font-semibold text-base mb-2"
                  style={{ color: "#f1f5f9" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
