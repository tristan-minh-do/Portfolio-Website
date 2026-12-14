/**
 * Root layout — fonts, theme class, and global CSS.
 */

import type { Metadata } from "next";
import { Geist_Mono, Inter, DM_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";

import { agencyTheme as THEME } from "@/src/theme";
import { cn } from "@/src/lib/utils";
import { PageLoaderProvider } from "@/src/components/ui/animation/page-loader";

import "./globals.css";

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
      <html
        lang="en"
        className={cn(THEME, inter.variable, geistMono.variable, DMMono.variable)}
        suppressHydrationWarning
        data-scroll-behaviour="smooth"
      >
        <body className="bg-background text-foreground relative font-sans antialiased">
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem={true}>
            <PageLoaderProvider>{children}</PageLoaderProvider>
          </ThemeProvider>
        </body>
      </html>
  );
}
