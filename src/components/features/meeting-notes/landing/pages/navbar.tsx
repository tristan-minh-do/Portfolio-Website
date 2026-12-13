"use client";
import { Button, Wordmark } from "@/src/components/features/meeting-notes/landing/ui";

import { Inter } from "next/font/google";

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Devices", href: "#devices" },
  { label: "Integrations", href: "#integrations" },
  { label: "Teams", href: "#teams" },
];

export function Navbar() {
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
      <a
        href="#top"
        className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--m-ink)"
        aria-label="Parley home"
      >
        <Wordmark />
      </a>
      <nav aria-label="Main" className="max-md:hidden">
        <ul className="flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3 py-1.5 text-sm text-(--m-ink)/70 hover:text-(--m-ink) focus-visible:outline-2 focus-visible:outline-(--m-ink)"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <Button href="#teams" size="sm">
        Download
      </Button>
    </header>
  );
}
