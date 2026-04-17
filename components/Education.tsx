import { GraduationCap, CheckCircle, Clock } from "lucide-react";

interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status: string;
}

interface EducationData {
  title: string;
  items: EducationItem[];
}

export default function Education({ data }: { data: EducationData }) {
  return (
    <section id="education" className="py-24" style={{ background: "#0a0f1e" }}>
      <div className="section-container">
        <h2 className="section-title">{data.title}</h2>
        <div className="section-divider" />

        <div className="space-y-4">
          {data.items.map((item, i) => (
            <div
              key={i}
              className="card p-6 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(14,165,233,0.12)" }}
              >
                <GraduationCap size={20} style={{ color: "#0ea5e9" }} />
              </div>

              <div className="flex-1">
                <h3 className="font-semibold text-base" style={{ color: "#f1f5f9" }}>
                  {item.degree}
                </h3>
                <p className="text-sm" style={{ color: "#0ea5e9" }}>
                  {item.institution}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-sm" style={{ color: "#64748b" }}>
                  {item.period}
                </span>
                <span
                  className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
                  style={
                    item.status === "In Progress"
                      ? {
                          background: "rgba(245,158,11,0.1)",
                          border: "1px solid rgba(245,158,11,0.3)",
                          color: "#f59e0b",
                        }
                      : {
                          background: "rgba(34,197,94,0.1)",
                          border: "1px solid rgba(34,197,94,0.3)",
                          color: "#22c55e",
                        }
                  }
                >
                  {item.status === "In Progress" ? (
                    <Clock size={11} />
                  ) : (
                    <CheckCircle size={11} />
                  )}
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
