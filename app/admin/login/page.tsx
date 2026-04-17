"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { LogIn, Lock, User, AlertCircle } from "lucide-react";

export default function AdminLogin() {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      username: credentials.username,
      password: credentials.password,
      redirect: false,
    });

    setLoading(false);

    if (result?.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      setError("Invalid username or password");
    }
  };

  const inputStyle = {
    background: "#111827",
    border: "1px solid #1e2d3d",
    borderRadius: "8px",
    color: "#e2e8f0",
    padding: "0.75rem 1rem 0.75rem 2.75rem",
    width: "100%",
    outline: "none",
    fontSize: "0.875rem",
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background:
          "radial-gradient(ellipse at top, rgba(14,165,233,0.1) 0%, transparent 50%), #0a0f1e",
      }}
    >
      <div
        className="w-full max-w-md rounded-2xl p-8"
        style={{ background: "#111827", border: "1px solid #1e2d3d" }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div
            className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
            style={{ background: "rgba(14,165,233,0.12)" }}
          >
            <Lock size={28} style={{ color: "#0ea5e9" }} />
          </div>
          <h1 className="text-2xl font-bold mb-1" style={{ color: "#f1f5f9" }}>
            Admin Login
          </h1>
          <p className="text-sm" style={{ color: "#64748b" }}>
            Sign in to manage your portfolio content
          </p>
        </div>

        {error && (
          <div
            className="flex items-center gap-2 rounded-lg p-3 mb-5 text-sm"
            style={{
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.3)",
              color: "#f87171",
            }}
          >
            <AlertCircle size={14} />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className="block text-xs font-medium mb-2"
              style={{ color: "#64748b" }}
            >
              Username
            </label>
            <div className="relative">
              <User
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: "#475569" }}
              />
              <input
                type="text"
                required
                autoComplete="username"
                value={credentials.username}
                onChange={(e) =>
                  setCredentials({ ...credentials, username: e.target.value })
                }
                placeholder="admin"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#0ea5e9")}
                onBlur={(e) => (e.target.style.borderColor = "#1e2d3d")}
              />
            </div>
          </div>

          <div>
            <label
              className="block text-xs font-medium mb-2"
              style={{ color: "#64748b" }}
            >
              Password
            </label>
            <div className="relative">
              <Lock
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: "#475569" }}
              />
              <input
                type="password"
                required
                autoComplete="current-password"
                value={credentials.password}
                onChange={(e) =>
                  setCredentials({ ...credentials, password: e.target.value })
                }
                placeholder="••••••••"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#0ea5e9")}
                onBlur={(e) => (e.target.style.borderColor = "#1e2d3d")}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center mt-2"
            style={{ opacity: loading ? 0.7 : 1 }}
          >
            <LogIn size={16} />
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-xs text-center mt-6" style={{ color: "#334155" }}>
          Default: admin / admin123 — change in .env.local
        </p>
      </div>
    </div>
  );
}
