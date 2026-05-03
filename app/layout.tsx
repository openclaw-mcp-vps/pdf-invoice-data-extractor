import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PDF Invoice Data Extractor – Auto-Extract Invoice Data to CSV/JSON",
  description: "Upload PDF invoices and automatically extract line items, totals, dates, and vendor info into CSV or JSON for your accounting software."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c5af0d2c-bb03-4f10-a79a-a268d297dce0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
