import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HireSight AI - Coding Execution Module",
  description: "AI Interview Assessment System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
