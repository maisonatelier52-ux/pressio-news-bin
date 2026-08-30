import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Foxiz — Gaming News",
  description: "Gaming, tech and smart solutions news.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}