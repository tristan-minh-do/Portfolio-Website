"use client";
import { type Icon, IconBrandDiscord, IconBrandGithub, IconBrandX } from "@tabler/icons-react";
import { motion, useReducedMotion, useTransform, useInView, animate, useMotionValue } from "motion/react";
import { useRef, useEffect } from "react";
import Link from "next/link";

import { KestrelMark, TOKENS } from "@/src/components/features/inference/ui";

const COLUMNS: { title: string; links: { label: string; href: string; badge?: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Models", href: "#models" },
      { label: "Workflows", href: "#workflows" },
      { label: "Pricing", href: "#pricing" },
      { label: "Tracing", href: "#developers", badge: "New" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Docs", href: "#docs" },
      { label: "API reference", href: "#api" },
      { label: "Changelog", href: "#changelog" },
      { label: "Status", href: "#status" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Careers", href: "#careers" },
      { label: "Security", href: "#security" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

const SOCIALS: { label: string; href: string; icon: Icon }[] = [
  { label: "Kestrel on X", href: "#x", icon: IconBrandX },
  { label: "Kestrel on GitHub", href: "#github", icon: IconBrandGithub },
  { label: "Kestrel on Discord", href: "#discord", icon: IconBrandDiscord },
];

const focusRing =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--paper)";

export function Footer() {
  return (
    <footer style={TOKENS} className="bg-(--ink) text-(--paper)">
      <div className="mx-auto max-w-7xl px-6 pt-8 pb-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div className="col-span-full md:col-span-1">
            <Link href="/" aria-label="Homepage" className={`flex w-fit items-center gap-2 ${focusRing}`}>
              <KestrelMark className="size-7" />
              <span className="text-lg font-semibold tracking-tight">Kestrel</span>
            </Link>
            <p className="mt-4 max-w-[30ch] text-base text-pretty text-(--paper)/50 sm:text-sm">
              Fast inference for open models, served close to every user.
            </p>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-base font-medium text-(--paper) sm:text-sm">{column.title}</p>
              <ul role="list" className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={`inline-flex items-center gap-2 text-base text-(--paper)/55 sm:text-sm transition-colors duration-150 hover:text-(--paper) ${focusRing}`}
                    >
                      {link.label}
                      {link.badge && (
                        <span className="rounded-full bg-(--brand)/15 px-1.5 py-0.5 text-[10px] font-medium text-(--brand)">
                          {link.badge}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-white/[0.06] pt-6 text-xs text-(--paper)/45 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-1">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className={`relative grid size-8 place-items-center text-(--paper)/50 transition-colors duration-150 hover:text-(--paper) ${focusRing}`}
              >
                <social.icon className="size-5 sm:size-4" stroke={1.75} aria-hidden />
                <span className="absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2 pointer-fine:hidden" aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#status" className={`flex items-center gap-2 hover:text-(--paper)/80 ${focusRing}`}>
              <span className="relative flex size-1.5">
                <span className="absolute inset-0 rounded-full bg-emerald-400 shadow-[0_0_6px_1px_rgb(52_211_153/0.7)]" />
              </span>
              All systems normal
            </a>
            <TokenCounter />
            <span>© 2026 Kestrel, Inc.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function TokenCounter() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const value = useMotionValue(18_402_913_227);
  const text = useTransform(value, (v) => Math.round(v).toLocaleString("en-US"));

  useEffect(() => {
    if (reduceMotion || !inView) return;
    const timer = setInterval(() => {
      animate(value, value.get() + 40_000 + Math.random() * 60_000, { duration: 1.1, ease: "easeOut" });
    }, 1200);
    return () => clearInterval(timer);
  }, [reduceMotion, inView, value]);

  return (
    <span ref={ref}>
      <motion.span className="text-(--paper)/75 tabular-nums">{text}</motion.span> tokens served this week
    </span>
  );
}
