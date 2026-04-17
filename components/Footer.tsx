export default function Footer() {
  return (
    <footer
      className="py-8 mt-16"
      style={{
        borderTop: "1px solid #1e2d3d",
        background: "#0a0f1e",
      }}
    >
      <div className="section-container flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm" style={{ color: "#64748b" }}>
          © {new Date().getFullYear()} Muhammed Asif. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="mailto:asif@siworkz.com"
            className="text-sm transition-colors"
            style={{ color: "#64748b" }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "#0ea5e9")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "#64748b")
            }
          >
            asif@siworkz.com
          </a>
          <a
            href="#hero"
            className="text-sm transition-colors"
            style={{ color: "#64748b" }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "#0ea5e9")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "#64748b")
            }
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
