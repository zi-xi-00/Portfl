import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SessionProvider from "@/components/SessionProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Muhammed Asif – Automation Specialist",
  description: "Automation & Cybersecurity specialist based in Dubai, UAE. Industrial Automation, IoT, Embedded Systems.",
  keywords: ["automation", "cybersecurity", "PLC", "SCADA", "IoT", "Dubai"],
  authors: [{ name: "Muhammed Asif" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen`}>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
