import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const fontSans = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kaushal Kumar | Portfolio",
  description:
    "Kaushal Kumar – Computer Science Engineer, former InvenioLSI Senior Consultant (UMG integrations) and founder of GrihFix.",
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