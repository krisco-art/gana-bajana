import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gana Bajana | Music for every celebration",
  description: "Find the perfect soundtrack for every Indian celebration, from Haldi and Mehendi to weddings and birthdays.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}