import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const fontSans = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kaushal Kumar | Backend & Integration Engineer",
  description:
    "Computer Science Engineer and former Senior Consultant at InvenioLSI (UMG) specialising in MuleSoft, AWS and SAP-based integrations, backend workflows, and practical tools like GrihFix.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${fontSans.className} bg-[#020617] text-slate-100 antialiased leading-relaxed`}
      >
        {children}
      </body>
    </html>
  );
}