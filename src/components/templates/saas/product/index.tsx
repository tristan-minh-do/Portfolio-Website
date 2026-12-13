/**
 * Product design documents: Pulse, Roll Well, Urborist.
 * TOC is built from [data-toc-id] markers inside each document.
 */

"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";

import { cn } from "@/src/lib/utils";
import { PulseDocument } from "@/src/components/templates/saas/product/productDocument-01";
import { RollWellDocument } from "@/src/components/templates/saas/product/productDocument-02";
import { UrboristDocument } from "@/src/components/templates/saas/product/productDocument-03";
import { BorderBeam } from "@/src/components/blocks/hero/hero-with-generated-prompt";

type ProjectId = "pulse" | "rollWell" | "urborist";
type TocItem = { id: string; title: string; depth: 0 | 1 | 2 };

/* ---------- catalog ---------- */

const documents = [
  {
    id: "pulse" as const,
    href: "/projects/productDes/pulse",
    kicker: "01",
    tab: "Pulse",
    summary: "Deploy with ease, leave complexities to us.",
    Document: PulseDocument,
  },
  {
    id: "rollWell" as const,
    href: "/projects/productDes/rollWell",
    kicker: "02",
    tab: "Roll Well",
    summary: "A product surface with one job per screen, and type that stays quiet.",
    Document: RollWellDocument,
  },
  {
    id: "urborist" as const,
    href: "/projects/productDes/urborist",
    kicker: "03",
    tab: "Urborist",
    summary: "From the first sentence to the last proof, the page is a document with a job.",
    Document: UrboristDocument,
  },
];

/* ---------- index cards ---------- */

export function ProductIndex() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col px-6 pt-28 pb-24 md:pt-36">
      <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
        Product design
      </p>
      <h1 className="mt-4 max-w-[14ch] font-sans text-4xl font-medium tracking-tight text-balance text-neutral-800 md:text-6xl dark:text-neutral-100">
        Three projects, each with its own document.
      </h1>
      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {documents.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              className="flex h-full flex-col rounded-2xl border border-neutral-300 bg-white p-5 transition-colors hover:border-neutral-400 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-neutral-500"
            >
              <span className="text-[10px] tracking-[0.14em] text-neutral-500 uppercase dark:text-neutral-400">
                {item.kicker}
              </span>
              <span className="mt-2 text-lg font-medium text-neutral-900 dark:text-white">
                {item.tab}
              </span>
              <span className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                {item.summary}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- document shell + sticky TOC ---------- */

export function ProductDocuments({ project }: { project: ProjectId }) {
  const [progress, setProgress] = useState(0);
  const doc = documents.find((item) => item.id === project) ?? documents[0];
  const [items, setItems] = useState<TocItem[]>([]);
  const [currentId, setCurrentId] = useState("");
  const articleRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const article = articleRef.current;
    if (!article) return;
    const next = [...article.querySelectorAll<HTMLElement>("[data-toc-id]")].map((marker) => ({
      id: marker.dataset.tocId ?? "",
      title: marker.getAttribute("aria-label") ?? "",
      depth: 0 as const,
    }));
    setItems(next);
    setCurrentId(next[0]?.id ?? "");
  }, [doc.id]);

  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;

    let frame = 0;
    const update = () => {
      const rect = article.getBoundingClientRect();
      const start = window.innerHeight * 0.22;
      const traveled = start - rect.top;
      const total = Math.max(rect.height - window.innerHeight * 0.45, 1);
      setProgress(Math.min(1, Math.max(0, traveled / total)));

      const markers = [...article.querySelectorAll<HTMLElement>("[data-toc-id]")];
      const line = window.innerHeight * 0.28;
      let current = markers[0]?.dataset.tocId ?? "";
      for (const marker of markers) {
        if (marker.getBoundingClientRect().top <= line) {
          current = marker.dataset.tocId ?? current;
        }
      }
      setCurrentId(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [doc.id]);

  function jumpTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }

  const currentIndex = Math.max(0, items.findIndex((item) => item.id === currentId));

  return (
    <div id="project-documents" className="scroll-mt-28 w-full">
      <div className="mx-auto w-full max-w-[96rem] px-4 pt-28 pb-16 sm:px-6 md:px-8 md:pt-32 md:pb-24 lg:px-10 xl:px-12">
        <div className="grid w-full items-start gap-8 md:gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[16.5rem_minmax(0,1fr)] xl:gap-12">
          {/* Project switcher */}
          <aside className="min-w-0 lg:sticky lg:top-28 lg:flex lg:max-h-[calc(100dvh-8rem)] lg:flex-col">
            <div className="shrink-0">
              <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
                Projects
              </p>
              <nav
                aria-label="Projects"
                className="mt-3 flex w-full gap-1 rounded-2xl bg-neutral-100 p-1 dark:bg-neutral-900 lg:grid"
              >
                {documents.map((item) => {
                  const selected = item.id === doc.id;
                  const link = (
                    <Link
                      id={`project-${item.id}`}
                      href={item.href}
                      aria-current={selected ? "page" : undefined}
                      className={cn(
                        "relative z-10 block min-w-0 rounded-xl px-2.5 py-2 text-left transition-colors sm:px-3",
                        selected
                          ? "text-neutral-900 dark:text-white"
                          : "flex-1 text-neutral-500 hover:text-neutral-800 lg:flex-none dark:text-neutral-400 dark:hover:text-neutral-100",
                      )}
                    >
                      <span className="block text-[10px] tracking-[0.14em] uppercase">{item.kicker}</span>
                      <span className="block truncate text-sm font-medium lg:whitespace-normal">{item.tab}</span>
                    </Link>
                  );

                  if (!selected) return <span key={item.id} className="contents">{link}</span>;

                  return (
                    <BorderBeam
                      key={item.id}
                      radius="0.75rem"
                      className="block min-w-0 w-full flex-1 rounded-xl lg:flex-none shadow-md dark:shadow-white/10"
                    >
                      {link}
                    </BorderBeam>
                  );
                })}
              </nav>
            </div>

            {/* In-document outline + progress */}
            <div className="mt-5 flex max-h-56 flex-col overflow-x-visible overflow-y-clip rounded-2xl border border-neutral-300 p-3 dark:border-neutral-700 sm:mt-6 sm:max-h-64 lg:mt-6 lg:min-h-0 lg:max-h-none lg:flex-1">
              <div className="flex shrink-0 items-baseline justify-between gap-3 px-1">
                <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
                  In this document
                </p>
                <p className="text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
                  {Math.round(progress * 100)}%
                </p>
              </div>

              <nav
                aria-label="Document outline"
                className="relative -mx-3 mt-3 min-h-0 flex-1 overflow-x-visible overflow-y-auto overscroll-contain px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <div className="relative overflow-x-visible">
                  <div className="absolute top-2 bottom-2 left-2.5 h-auto w-0.5 -translate-x-1/2 bg-neutral-200 dark:bg-neutral-700" />
                  <div
                    className="absolute top-2 left-2.5 w-0.5 origin-top -translate-x-1/2 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500"
                    style={{ height: `calc((100% - 1rem) * ${progress})` }}
                  />
                  <ol className="space-y-0.5">
                    {items.map((item, index) => {
                      const active = item.id === currentId;
                      const passed = index < currentIndex;
                      const reached = active || passed;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => jumpTo(item.id)}
                            aria-current={active ? "location" : undefined}
                            className={cn(
                              "relative flex w-full overflow-visible rounded-md py-1.5 pr-2 text-left text-[13px] leading-5 transition-colors",
                              item.depth === 0 ? "pl-7 font-medium" : item.depth === 1 ? "pl-9" : "pl-12 text-[12px]",
                              active
                                ? "text-neutral-900 dark:text-white"
                                : passed
                                  ? "text-neutral-600 dark:text-neutral-300"
                                  : "text-neutral-400 hover:text-neutral-700 dark:text-neutral-500 dark:hover:text-neutral-200",
                            )}
                          >
                            <span
                              aria-hidden
                              className="absolute top-1/2 left-0 flex size-5 -translate-y-1/2 items-center justify-center overflow-visible rounded-full bg-white dark:bg-black dark:shadow-xm dark:shadow-[0_0_2px_rgb(255,255,255,0.9)]"
                            >
                              <span
                                className={cn(
                                  "relative block size-2.5 transition-transform",
                                  active && "scale-125",
                                )}
                              >
                                <span className="absolute inset-0 rounded-full border border-neutral-300 bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800" />
                                <span
                                  className={cn(
                                    "absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 transition-opacity",
                                    reached ? "opacity-100" : "opacity-0",
                                  )}
                                />
                              </span>
                            </span>
                            {item.title}
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </nav>
            </div>
          </aside>

          {/* Active document */}
          <article
            key={doc.id}
            ref={articleRef}
            id="project-document"
            aria-labelledby={`project-${doc.id}`}
            className="@container min-w-0"
          >
            <doc.Document />
          </article>
        </div>
      </div>
    </div>
  );
}

