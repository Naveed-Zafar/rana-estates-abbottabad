import type { Metadata } from "next";
import "./globals.css";
import { translations } from "@/lib/translations";

export const metadata: Metadata = {
  title: translations.en.meta.title,
  description: translations.en.meta.description
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
