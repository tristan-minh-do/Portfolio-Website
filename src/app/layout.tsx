/**
 * Root layout — fonts, theme class, and global CSS.
 */

import { ClerkProvider } from "@clerk/nextjs";
import { shadcn } from "@clerk/ui/themes";
import { Geist_Mono, Inter, DM_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";

import { agencyTheme as THEME } from "@/src/theme";
import { cn } from "@/src/lib/utils";
import { getSEO } from "@/src/lib/seo";
import { PageLoaderProvider } from "@/src/components/ui/animation/page-loader";

import "./globals.css";

export const metadata = getSEO({
  path: "/",
});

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
          <a
            href="#top"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:ring-2 focus:ring-ring"
          >
            Skip to content
          </a>
          <ClerkProvider appearance={{ theme: shadcn }}>
            <ThemeProvider attribute="class" defaultTheme="light" enableSystem={true}>
              <PageLoaderProvider>{children}</PageLoaderProvider>
            </ThemeProvider>
          </ClerkProvider>
        </body>
      </html>
  );
}
