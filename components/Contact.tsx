"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Globe, Send, CheckCircle } from "lucide-react";

interface ContactData {
  title: string;
  subtitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
}

export default function Contact({ data }: { data: ContactData }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.open(`mailto:${data.email}?subject=${subject}&body=${body}`, "_blank");
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const inputStyle = {
    background: "#111827",
    border: "1px solid #1e2d3d",
    borderRadius: "8px",
    color: "#e2e8f0",
    padding: "0.75rem 1rem",
    width: "100%",
    outline: "none",
    fontSize: "0.875rem",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" className="py-24" style={{ background: "#0f172a" }}>
      <div className="section-container">
        <h2 className="section-title">{data.title}</h2>
        <div className="section-divider" />
        <p className="text-base mb-12" style={{ color: "#64748b" }}>
          {data.subtitle}
        </p>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            {[
              { icon: Mail, label: "Email", value: data.email, href: `mailto:${data.email}` },
              { icon: Phone, label: "Phone", value: data.phone, href: `tel:${data.phone}` },
              { icon: MapPin, label: "Location", value: data.location, href: null },
              { icon: Globe, label: "Website", value: data.website, href: `https://${data.website}` },
            ].map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="card p-5 flex items-start gap-4"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(14,165,233,0.12)" }}
                >
                  <Icon size={18} style={{ color: "#0ea5e9" }} />
                </div>
                <div>
                  <p className="text-xs font-medium mb-0.5" style={{ color: "#475569" }}>
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-sm font-medium transition-colors"
                      style={{ color: "#cbd5e1" }}
                      onMouseEnter={(e) =>
                        ((e.target as HTMLElement).style.color = "#0ea5e9")
                      }
                      onMouseLeave={(e) =>
                        ((e.target as HTMLElement).style.color = "#cbd5e1")
                      }
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium" style={{ color: "#cbd5e1" }}>
                      {value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="card p-7 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium mb-2" style={{ color: "#64748b" }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    style={inputStyle}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "#0ea5e9")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = "#1e2d3d")
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-2" style={{ color: "#64748b" }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="john@example.com"
                    style={inputStyle}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "#0ea5e9")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = "#1e2d3d")
                    }
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium mb-2" style={{ color: "#64748b" }}>
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  style={{ ...inputStyle, resize: "vertical" }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "#0ea5e9")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "#1e2d3d")
                  }
                />
              </div>

              <button type="submit" className="btn-primary w-full justify-center">
                {sent ? (
                  <>
                    <CheckCircle size={16} />
                    Email client opened!
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
