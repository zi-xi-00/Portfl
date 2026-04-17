interface AboutData {
  title: string;
  paragraphs: string[];
}

export default function About({ data }: { data: AboutData }) {
  return (
    <section id="about" className="py-24" style={{ background: "#0f172a" }}>
      <div className="section-container">
        <h2 className="section-title">{data.title}</h2>
        <div className="section-divider" />

        <div className="grid md:grid-cols-5 gap-12 items-start">
          {/* Avatar placeholder */}
          <div className="md:col-span-2 flex justify-center md:justify-start">
            <div
              className="w-48 h-48 md:w-64 md:h-64 rounded-2xl flex items-center justify-center text-6xl font-extrabold relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)",
              }}
            >
              <span className="text-white/90 select-none">MA</span>
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 70% 30%, white 0%, transparent 60%)",
                }}
              />
            </div>
          </div>

          {/* Text */}
          <div className="md:col-span-3 space-y-4">
            {data.paragraphs.map((para, i) => (
              <p
                key={i}
                className="text-base leading-relaxed"
                style={{ color: "#94a3b8" }}
              >
                {para}
              </p>
            ))}

            <div className="pt-4 flex flex-wrap gap-3">
              {["Available for Work", "Dubai, UAE", "Open to Remote"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="text-xs px-3 py-1.5 rounded-full font-medium"
                    style={{
                      background: "rgba(14,165,233,0.1)",
                      border: "1px solid rgba(14,165,233,0.3)",
                      color: "#38bdf8",
                    }}
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
