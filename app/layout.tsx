import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Himalayan Trails — Discover the Himalayas",
  description:
    "Explore treks, hidden villages, and unforgettable journeys across the Himalayan range. Plan your next mountain adventure.",
  keywords: [
    "Himalayas",
    "trekking",
    "travel",
    "mountains",
    "India",
    "adventure",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
