import type { Metadata } from "next";
import { Fraunces, Inter, Caveat } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-signature",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Valerie Rosas — From Hustler to Holy",
  description:
    "A powerful true story of redemption, recovery, and the relentless love of God.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth overflow-x-hidden">
      <body
        className={`${fraunces.variable} ${inter.variable} ${caveat.variable} bg-[#0A0806] font-body antialiased overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}