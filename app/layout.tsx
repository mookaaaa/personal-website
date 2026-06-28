import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Caitlin Lanigan",
  description:
    "Personal website for Caitlin Lanigan: work, writing, reading, travel, and training.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
