"use client";
import { Wordmark } from "@/src/components/features/meeting-notes/landing/ui";
import { cn } from "@/src/lib/utils";

import { Inter } from "next/font/google";

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Devices", href: "#devices" },
      { label: "Integrations", href: "#integrations" },
      { label: "Parley for Teams", href: "#teams" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Team", href: "#team" },
      { label: "Careers", href: "#team" },
      { label: "Help center", href: "#" },
      { label: "X (Twitter)", href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
];

const LINK =
  "rounded-sm text-(--m-ink) hover:text-(--m-ink)/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--m-ink)";

function slug(label: string) {
  return label.toLowerCase().replace(/[^a-z]+/g, "-");
}

export function Footer() {
  return (
    <footer className="relative -mt-12 bg-(--m-footer) px-4 pt-28 pb-10 text-(--m-ink) [--m-ink:#ffffff] [--m-muted:#8c8c8c] [--m-paper:var(--m-footer)] sm:-mt-16 sm:px-6 sm:pt-32">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 text-[0.8125rem] lg:grid-cols-12">
        <div className="col-span-2 flex flex-col gap-3 lg:col-span-5">
          <a href="#top" className={cn(LINK, "w-fit")}>
            <Wordmark
              className="text-2xl tracking-[-0.03em]"
              markClassName="size-7"
            />
          </a>
          <p className="type-p max-w-[34ch] text-(--m-muted)">
            Meeting notes that write themselves, on your own Mac.
          </p>
        </div>

        {COLUMNS.map((column, index) => (
          <nav
            key={column.title}
            aria-labelledby={`parley-footer-${slug(column.title)}`}
            className={cn(
              "lg:col-span-2",
              index === 0 ? "lg:col-start-8" : "lg:col-start-10",
            )}
          >
            <h3
              id={`parley-footer-${slug(column.title)}`}
              className="type-caption font-medium text-(--m-ink)"
            >
              {column.title}
            </h3>
            <ul className="mt-2 flex flex-col gap-1.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={LINK}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 mt-16 grid grid-cols-2 gap-x-6 gap-y-3 text-xs text-(--m-muted) sm:mt-28 lg:col-span-12 lg:grid-cols-12">
          <p className="col-span-2 lg:col-span-7">© 2024–2026 Parley Labs</p>
          <a
            href="#privacy"
            className={cn(LINK, "w-fit text-(--m-muted) lg:col-span-2")}
          >
            Privacy policy
          </a>
          <a
            href="#terms"
            className={cn(LINK, "w-fit text-(--m-muted) lg:col-span-2")}
          >
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
