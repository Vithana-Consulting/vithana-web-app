import type { Metadata } from "next";
import { Inter, DM_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vithana Consulting | Finance & Compliance for SaaS Startups",
  description:
    "Focus on growing your startup — let us handle your finance and compliance. Expert accounting, payroll, tax, and Virtual CFO services for 35+ venture-funded SaaS companies.",
  keywords:
    "SaaS accounting, startup finance, virtual CFO, payroll outsourcing, tax compliance, bookkeeping, 409A valuation, ESOP management, Chennai",
  authors: [{ name: "Vithana Consulting" }],
  openGraph: {
    title: "Vithana Consulting | Finance & Compliance for SaaS Startups",
    description:
      "Expert accounting, payroll, tax, and CFO services purpose-built for SaaS companies.",
    url: "https://www.vithanaconsulting.com",
    siteName: "Vithana Consulting",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${dmMono.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
