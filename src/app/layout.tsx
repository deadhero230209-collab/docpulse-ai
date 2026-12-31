import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DocPulse AI — Document Intelligence & Contract Q&A",
  description:
    "Analyze contracts, invoices, and specs in seconds. Extract financial metrics, detect hidden risks, and ask cited questions powered by Next.js and Google Gemini.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
