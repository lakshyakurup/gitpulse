import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "gitpulse – Developer Telemetry Dashboard",
  description: "Real-time developer portfolio tracker & telemetry dashboard built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
