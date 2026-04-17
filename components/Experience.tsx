import { Briefcase, CheckCircle } from "lucide-react";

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

export default function Experience({ data }: { data: ExperienceData }) {
  return (
    <section id="experience" className="py-24" style={{ background: "#0f172a" }}>
      <div className="section-container">
        <h2 className="section-title">{data.title}</h2>
        <div className="section-divider" />

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px hidden md:block"
            style={{ background: "#1e2d3d" }}
          />

          <div className="space-y-8">
            {data.items.map((item, i) => (
              <div key={i} className="md:pl-16 relative">
                {/* Timeline dot */}
                <div
                  className="absolute left-4 top-6 w-5 h-5 rounded-full border-2 hidden md:flex items-center justify-center"
                  style={{
                    background: "#0a0f1e",
                    borderColor: "#0ea5e9",
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: "#0ea5e9" }}
                  />
                </div>

                <div className="card p-7">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-5">
                    <div className="flex items-start gap-3">
                      <div
                        className="mt-1 w-9 h-9 rounded-lg flex items-center justify-center shrink-0 md:hidden"
                        style={{ background: "rgba(14,165,233,0.12)" }}
                      >
                        <Briefcase size={18} style={{ color: "#0ea5e9" }} />
                      </div>
                      <div>
                        <h3
                          className="font-bold text-lg"
                          style={{ color: "#f1f5f9" }}
                        >
                          {item.role}
                        </h3>
                        <p className="font-medium" style={{ color: "#0ea5e9" }}>
                          {item.company}
                        </p>
                        <p className="text-sm" style={{ color: "#64748b" }}>
                          {item.location}
                        </p>
                      </div>
                    </div>
                    <span
                      className="text-sm font-medium px-3 py-1 rounded-full whitespace-nowrap self-start"
                      style={{
                        background: "rgba(14,165,233,0.1)",
                        border: "1px solid rgba(14,165,233,0.25)",
                        color: "#38bdf8",
                      }}
                    >
                      {item.period}
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {item.bullets.map((bullet, j) => (
                      <li key={j} className="flex gap-3">
                        <CheckCircle
                          size={16}
                          className="shrink-0 mt-0.5"
                          style={{ color: "#0ea5e9" }}
                        />
                        <span className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
