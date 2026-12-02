import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaizan — Application User Guide",
  description:
    "Interactive light-themed user manual for the Kaizan AI WhatsApp Recruitment Platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
