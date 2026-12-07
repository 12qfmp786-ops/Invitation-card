import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, EB_Garamond, Great_Vibes } from "next/font/google";
import "./globals.css";
import { coupleNames } from "@/data/wedding";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const garamond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-garamond",
});

const vibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-vibes",
});

export const metadata: Metadata = {
  title: `${coupleNames()} — Wedding Invitation`,
  description: `You are invited to the wedding of ${coupleNames()}.`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7e9cb4",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${garamond.variable} ${vibes.variable}`}>
      <body className="min-h-svh antialiased">{children}</body>
    </html>
  );
}
