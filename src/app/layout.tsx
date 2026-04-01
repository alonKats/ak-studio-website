import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AK Studio",
  description: "Web Development & AI Solutions for Tech Companies",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-surface text-text font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
