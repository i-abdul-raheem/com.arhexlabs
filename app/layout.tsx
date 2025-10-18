import type React from "react";
import type { Metadata } from "next";
import { Cinzel } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  title: "ARHEX Labs - Ancient Wisdom, Modern Innovation",
  description:
    "Stealth research group pioneering six cutting-edge technologies",
  icons: {
    icon: "/arhex-logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${cinzel.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
