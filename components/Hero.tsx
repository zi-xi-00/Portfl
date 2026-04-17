"use client";

import { ArrowDown, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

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

export default function Hero({ data }: { data: HeroData }) {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at top left, rgba(14,165,233,0.12) 0%, transparent 50%), #0a0f1e",
      }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(#0ea5e9 1px, transparent 1px), linear-gradient(90deg, #0ea5e9 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="section-container relative z-10 py-32">
        <div className="max-w-3xl">
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-4"
            style={{ color: "#0ea5e9" }}
          >
            Hello, I&apos;m
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
            <span className="gradient-text">{data.name}</span>
          </h1>

          <h2
            className="text-2xl md:text-3xl font-semibold mb-3"
            style={{ color: "#cbd5e1" }}
          >
            {data.title}
          </h2>

          <p className="text-base md:text-lg mb-2" style={{ color: "#94a3b8" }}>
            {data.subtitle}
          </p>

          <p
            className="text-sm md:text-base mb-10 max-w-xl leading-relaxed"
            style={{ color: "#64748b" }}
          >
            {data.description}
          </p>

          {/* Info chips */}
          <div className="flex flex-wrap gap-3 mb-10">
            <a
              href={`mailto:${data.email}`}
              className="flex items-center gap-2 text-xs px-3 py-2 rounded-full transition-colors"
              style={{
                background: "#111827",
                border: "1px solid #1e2d3d",
                color: "#94a3b8",
              }}
            >
              <Mail size={13} style={{ color: "#0ea5e9" }} />
              {data.email}
            </a>
            <a
              href={`tel:${data.phone}`}
              className="flex items-center gap-2 text-xs px-3 py-2 rounded-full"
              style={{
                background: "#111827",
                border: "1px solid #1e2d3d",
                color: "#94a3b8",
              }}
            >
              <Phone size={13} style={{ color: "#0ea5e9" }} />
              {data.phone}
            </a>
            <span
              className="flex items-center gap-2 text-xs px-3 py-2 rounded-full"
              style={{
                background: "#111827",
                border: "1px solid #1e2d3d",
                color: "#94a3b8",
              }}
            >
              <MapPin size={13} style={{ color: "#0ea5e9" }} />
              {data.location}
            </span>
            <a
              href={`https://${data.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs px-3 py-2 rounded-full"
              style={{
                background: "#111827",
                border: "1px solid #1e2d3d",
                color: "#94a3b8",
              }}
            >
              <ExternalLink size={13} style={{ color: "#0ea5e9" }} />
              {data.website}
            </a>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary">
              {data.ctaPrimary}
              <ArrowDown size={16} />
            </a>
            <a href="#contact" className="btn-outline">
              {data.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
        <span className="text-xs" style={{ color: "#475569" }}>
          Scroll
        </span>
        <ArrowDown size={14} style={{ color: "#475569" }} />
      </div>
    </section>
  );
}
