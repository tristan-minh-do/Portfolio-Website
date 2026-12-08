import type { Metadata } from "next";
import { Geist_Mono, Inter, DM_Mono } from "next/font/google";

import { THEME } from "@/src/components/agency-template/theme";
import { cn } from "@/src/lib/utils";

import "./globals.css";
import { Footer } from "@/src/components/agency-template/footer";

export const metadata: Metadata = {
  title: "Productized Agency Template - Aceternity UI Pro",
  description:
    "A modern, professional template for productized agencies built with Next.js and Aceternity UI Pro components",
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  weight: ["400", "500", "600", "700", "800"],
});

const DMMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["300", "400", "500"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(THEME)}>
      <body
        className={cn(
          inter.variable,
          geistMono.variable,
          DMMono.variable,
          "bg-background text-foreground relative font-sans antialiased",
        )}
      >
        {children}
      </body>
    </html>
  );
}
