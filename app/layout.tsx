import type { Metadata } from "next";
import "./globals.css";
import SessionProvider from "@/components/SessionProvider";

export const metadata: Metadata = {
  title: "Muhammed Asif — Automation Specialist",
  description:
    "Dubai-based Automation & Cybersecurity specialist. Industrial Automation, IoT, Embedded Systems, and AI workflows.",
  keywords: [
    "automation",
    "cybersecurity",
    "PLC",
    "SCADA",
    "IoT",
    "n8n",
    "Dubai",
    "ESP32",
  ],
  authors: [{ name: "Muhammed Asif" }],
  openGraph: {
    title: "Muhammed Asif — Automation Specialist",
    description:
      "Dubai-based Automation & Cybersecurity specialist building industrial control systems, IoT solutions, and AI-driven workflows.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
