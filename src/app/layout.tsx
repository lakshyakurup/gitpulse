import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "gitpulse",
  description: "Real-time developer portfolio tracker & telemetry dashboard",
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
