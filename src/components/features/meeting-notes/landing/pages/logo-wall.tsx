"use client";
import { logoSrc } from "@/src/components/features/meeting-notes/landing/ui";
import { cn } from "@/src/lib/utils";
import { motion, useReducedMotion, useInView, useAnimationFrame, useMotionValue } from "motion/react";
import { useRef, useState, useEffect } from "react";

import { wrap } from "motion";
import { Inter } from "next/font/google";

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

type App = {
  slug: string;
  name: string;
  /** Brand-filled chip; omitted means a white chip with the brand-colored icon. */
  fill?: string;
  icon?: string;
};

const ROWS: { apps: App[]; speed: number; offset: number }[] = [
  {
    speed: -26,
    offset: 0,
    apps: [
      { slug: "googlemeet", name: "Google Meet" },
      { slug: "linear", name: "Linear", fill: "#5E6AD2" },
      { slug: "notion", name: "Notion" },
      { slug: "hubspot", name: "HubSpot" },
      { slug: "gmail", name: "Gmail" },
      { slug: "dropbox", name: "Dropbox", fill: "#0061FF" },
      { slug: "googlecalendar", name: "Calendar" },
      { slug: "asana", name: "Asana" },
      { slug: "figma", name: "Figma", fill: "#1E1E1E" },
    ],
  },
  {
    speed: 20,
    offset: 0.4,
    apps: [
      { slug: "jira", name: "Jira", fill: "#0052CC" },
      { slug: "github", name: "GitHub", fill: "#181717" },
      { slug: "confluence", name: "Confluence" },
      { slug: "discord", name: "Discord", fill: "#5865F2" },
      { slug: "gitlab", name: "GitLab" },
      { slug: "obsidian", name: "Obsidian", fill: "#7C3AED" },
      { slug: "webex", name: "Webex" },
      { slug: "clickup", name: "ClickUp" },
      { slug: "loom", name: "Loom" },
    ],
  },
  {
    speed: -32,
    offset: 0.7,
    apps: [
      { slug: "todoist", name: "Todoist", fill: "#E44332" },
      { slug: "trello", name: "Trello" },
      { slug: "calendly", name: "Calendly" },
      { slug: "miro", name: "Miro", fill: "#FFD02F", icon: "050038" },
      { slug: "airtable", name: "Airtable" },
      { slug: "evernote", name: "Evernote", fill: "#00A82D" },
      { slug: "telegram", name: "Telegram" },
      { slug: "whatsapp", name: "WhatsApp", fill: "#25D366" },
      { slug: "intercom", name: "Intercom", fill: "#111111" },
    ],
  },
];

const COPIES = 3;

function AppItem({ app }: { app: App }) {
  return (
    <li className="flex shrink-0 items-center gap-3">
      <span
        className={cn(
          "flex size-8 items-center justify-center rounded-[0.5rem] sm:size-9 sm:rounded-[0.625rem] dark:shadow-[inset_0_0_0_1px_oklch(1_0_0/0.14)]",
          !app.fill && "bg-white shadow-[inset_0_0_0_1px_oklch(0_0_0/0.1)]",
        )}
        style={app.fill ? { backgroundColor: app.fill } : undefined}
      >
        <img
          src={logoSrc(app.slug, app.fill ? (app.icon ?? "white") : undefined)}
          alt=""
          width={18}
          height={18}
          loading="lazy"
          className="size-[55%]"
        />
      </span>
      <span className="text-base font-semibold tracking-[-0.01em] text-(--m-ink) sm:text-[1.0625rem]">
        {app.name}
      </span>
    </li>
  );
}

function MarqueeRow({
  apps,
  speed,
  offset,
}: {
  apps: App[];
  speed: number;
  offset: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const rowRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLUListElement>(null);
  const isInView = useInView(rowRef);
  const isPaused = useRef(false);
  const [copyWidth, setCopyWidth] = useState(0);
  const x = useMotionValue(0);

  useEffect(() => {
    const copy = copyRef.current;
    if (!copy) return;
    const observer = new ResizeObserver(() => setCopyWidth(copy.offsetWidth));
    observer.observe(copy);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (copyWidth) x.set(-copyWidth * offset);
  }, [copyWidth, offset, x]);

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion || !isInView || isPaused.current || !copyWidth) {
      return;
    }
    x.set(wrap(-copyWidth, 0, x.get() + speed * (delta / 1000)));
  });

  return (
    <div
      ref={rowRef}
      onPointerEnter={() => (isPaused.current = true)}
      onPointerLeave={() => (isPaused.current = false)}
    >
      <motion.div style={{ x }} className="flex w-max">
        {Array.from({ length: COPIES }, (_, index) => (
          <ul
            key={index}
            ref={index === 0 ? copyRef : undefined}
            aria-hidden={index > 0 ? true : undefined}
            className="flex shrink-0 items-center gap-10 pr-10 sm:gap-12 sm:pr-12"
          >
            {apps.map((app) => (
              <AppItem key={app.slug} app={app} />
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}

export function LogoWall() {
  return (
    <section
      id="integrations"
      aria-labelledby="parley-apps-heading"
      className="relative z-10 overflow-hidden rounded-b-[2rem] bg-(--m-paper) pt-6 pb-20 sm:rounded-b-[3rem] sm:pt-10 sm:pb-28"
    >
      <h2
        id="parley-apps-heading"
        className="type-caption px-4 text-center text-(--m-muted)"
      >
        Notes land in the apps you already use
      </h2>
      <div className="mt-8 flex flex-col gap-7 sm:mt-10 sm:gap-9">
        {ROWS.map((row, index) => (
          <MarqueeRow key={index} {...row} />
        ))}
      </div>
    </section>
  );
}
