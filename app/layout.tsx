import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RecordFlow – No-Code Browser Automation Recorder",
  description: "Record browser actions once, generate Playwright & Selenium scripts instantly. The no-code automation recorder for QA engineers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d2e775f0-ea70-474a-96b3-6210507e0a0d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
