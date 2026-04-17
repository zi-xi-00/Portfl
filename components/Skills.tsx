interface SkillCategory {
  name: string;
  items: string[];
}

interface SkillsData {
  title: string;
  categories: SkillCategory[];
}

export default function Skills({ data }: { data: SkillsData }) {
  return (
    <section id="skills" className="py-24" style={{ background: "#0a0f1e" }}>
      <div className="section-container">
        <h2 className="section-title">{data.title}</h2>
        <div className="section-divider" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.categories.map((cat, i) => (
            <div key={i} className="card p-6">
              <h3
                className="text-sm font-semibold uppercase tracking-wider mb-4"
                style={{ color: "#0ea5e9" }}
              >
                {cat.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill, j) => (
                  <span
                    key={j}
                    className="text-xs px-2.5 py-1.5 rounded-md font-medium"
                    style={{
                      background: "#1e2d3d",
                      color: "#cbd5e1",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
