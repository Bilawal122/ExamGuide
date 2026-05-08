import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CIS3415 Distributed Systems — Exam Guide",
  description: "Flashcards and quiz for CIS3415 Distributed Systems exam revision",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
