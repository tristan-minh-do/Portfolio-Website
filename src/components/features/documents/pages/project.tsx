"use client";
import React, { useEffect, useRef, useState } from "react";

import { cn } from "@/src/lib/utils";

import { motion } from "motion/react";
import Image from "next/image";
import { FolderIllustration } from "@/src/components/sections/features";
import { IconCloud } from "@/src/components/ui/data-display/icon-cloud";
import { BorderBeam } from "@/src/components/ui/effects/border-beam";

type Subheading = { id: string; title: string; body: string };
type Heading = { id: string; title: string; body: string; subheadings: Subheading[] };
type Chapter = { id: string; title: string; lede: string; headings: Heading[] };
type CoverCard = {
  title: string;
  description: string;
  visual: "pipeline" | "dashboard" | "globe";
  span: "md:col-span-3" | "md:col-span-2";
  contentFirst?: boolean;
};
type ProjectDocument = {
  id: string;
  kicker: string;
  tab: string;
  title: string;
  summary: string;
  cards: CoverCard[];
  chapters: Chapter[];
};

type TocItem = { id: string; title: string; depth: 0 | 1 | 2 };

const documents: ProjectDocument[] = [
  {
    id: "deployments",
    kicker: "01",
    tab: "Deployments",
    title: "Deployments made easy",
    summary: "Deploy with ease, leave complexities to us.",
    cards: [
      {
        title: "One click deploy",
        description: "Deploy your app in seconds, with our one click deploy feature.",
        visual: "pipeline",
        span: "md:col-span-3",
      },
      {
        title: "Intuitive workflow",
        description: "With our intuitive workflow, you can easily manage your app without complex steps.",
        visual: "dashboard",
        span: "md:col-span-2",
        contentFirst: true,
      },
      {
        title: "Hosting over the edge",
        description: "With our edge network, we host your website by going into each city by ourselves.",
        visual: "globe",
        span: "md:col-span-2",
        contentFirst: true,
      },
      {
        title: "Running out of copy",
        description: "You are running out of copy for your website, we can generate copy for you.",
        visual: "dashboard",
        span: "md:col-span-3",
        contentFirst: true,
      },
    ],
    chapters: [
      {
        id: "deployments-path",
        title: "The release path",
        lede: "The cover shows the promise. This chapter is the path a change takes from a commit to a live page.",
        headings: [
          {
            id: "deployments-motion",
            title: "One motion from commit to live",
            body: "A deploy should feel like saving a file. The button is the only step the author has to remember.",
            subheadings: [
              {
                id: "deployments-button",
                title: "What the button does",
                body: "It packages the current branch, runs the checks, and publishes to the nearest edge. Failures stay on the branch that caused them.",
              },
            ],
          },
          {
            id: "deployments-workflow",
            title: "A workflow people finish",
            body: "The dashboard is the map of that path. Status, preview, and the live URL sit in one column.",
            subheadings: [
              {
                id: "deployments-screens",
                title: "Fewer screens",
                body: "Preview links open in place. There is no second tool for logs, and no third tool for the domain.",
              },
            ],
          },
        ],
      },
      {
        id: "deployments-edge",
        title: "Close to the visitor",
        lede: "Hosting only counts if the page arrives quickly where the reader actually is.",
        headings: [
          {
            id: "deployments-cities",
            title: "Cities, not regions",
            body: "The globe on the cover is the network. Each marker is a city we place a copy in, not a colored blob on a map.",
            subheadings: [
              {
                id: "deployments-measure",
                title: "What we measure",
                body: "Time to first byte from the visitor's city, and whether the latest deploy is the one they received.",
              },
            ],
          },
          {
            id: "deployments-copy",
            title: "When the page runs out of copy",
            body: "The last card on the cover is the writing pass. Structure ships first. Sentences get filled in without leaving the page.",
            subheadings: [
              {
                id: "deployments-edited",
                title: "Generated, then edited",
                body: "Drafts land in the same blocks as the layout. Nothing publishes until a person keeps or rewrites the line.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "interface",
    kicker: "02",
    tab: "Interface",
    title: "An interface people can scan",
    summary: "A product surface with one job per screen, and type that stays quiet.",
    cards: [
      {
        title: "One job per screen",
        description: "Each view answers a single question before it offers the next action.",
        visual: "dashboard",
        span: "md:col-span-3",
      },
      {
        title: "Type with a job",
        description: "Section titles stay regular. Smaller headings carry the emphasis.",
        visual: "pipeline",
        span: "md:col-span-2",
        contentFirst: true,
      },
      {
        title: "States you can trust",
        description: "Empty, loading, and done all use the same frame, so the page never jumps.",
        visual: "globe",
        span: "md:col-span-2",
        contentFirst: true,
      },
      {
        title: "A system, not a pile",
        description: "Cards, type, and motion come from one set, so a new page does not invent a new look.",
        visual: "dashboard",
        span: "md:col-span-3",
        contentFirst: true,
      },
    ],
    chapters: [
      {
        id: "interface-scan",
        title: "How a screen is read",
        lede: "People decide in a glance whether the page is for them. The layout has to survive that glance.",
        headings: [
          {
            id: "interface-order",
            title: "Order before decoration",
            body: "The title, the proof, and the action sit in that order. Ornament never outranks them.",
            subheadings: [
              {
                id: "interface-quiet",
                title: "Quiet titles",
                body: "Large titles use a regular weight. The eye rests on them, then drops to the medium-weight heading underneath.",
              },
            ],
          },
          {
            id: "interface-cards",
            title: "Cards that hold one idea",
            body: "A card is a sentence with a picture. If it needs a second idea, it becomes the next card.",
            subheadings: [
              {
                id: "interface-shadow",
                title: "Shadow, not a border",
                body: "The lift comes from a soft shadow and a tight inner edge, the same treatment as the rest of this site.",
              },
            ],
          },
        ],
      },
      {
        id: "interface-motion",
        title: "Motion with a reason",
        lede: "Movement points at the thing that just changed. It does not perform while someone is trying to read.",
        headings: [
          {
            id: "interface-enter",
            title: "Enter once",
            body: "The frame around a title draws in when the section arrives, then stays still.",
            subheadings: [
              {
                id: "interface-repeat",
                title: "What is allowed to loop",
                body: "Only the small status marks loop: a path, a globe, a commit sliding into place.",
              },
            ],
          },
          {
            id: "interface-reduce",
            title: "When motion should stop",
            body: "If the reader asks the system for less motion, the content is already in its final place.",
            subheadings: [
              {
                id: "interface-focus",
                title: "Focus stays visible",
                body: "Keyboard focus uses the same ring as the rest of the site, and it is never animated away.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "launch",
    kicker: "03",
    tab: "Launch site",
    title: "A site that explains the product",
    summary: "From the first sentence to the last proof, the page is a document with a job.",
    cards: [
      {
        title: "Open with the outcome",
        description: "The first screen says what the visitor can do, not what the company is called.",
        visual: "pipeline",
        span: "md:col-span-3",
      },
      {
        title: "Proof beside the claim",
        description: "A picture, a number, or a short quote sits next to the sentence it supports.",
        visual: "dashboard",
        span: "md:col-span-2",
        contentFirst: true,
      },
      {
        title: "One path through",
        description: "Chapters follow the decision: understand, trust, then start.",
        visual: "globe",
        span: "md:col-span-2",
        contentFirst: true,
      },
      {
        title: "A last step that is obvious",
        description: "The close repeats the action from the top, with nothing new introduced.",
        visual: "dashboard",
        span: "md:col-span-3",
        contentFirst: true,
      },
    ],
    chapters: [
      {
        id: "launch-arc",
        title: "The arc of the page",
        lede: "A launch page is a short document. The reader should know the shape of it before they reach the end.",
        headings: [
          {
            id: "launch-open",
            title: "The opening claim",
            body: "One sentence states the outcome. The next sentence says who it is for. Everything else can wait.",
            subheadings: [
              {
                id: "launch-hero",
                title: "What the hero is not",
                body: "It is not a slogan wall. If the sentence can be swapped onto another product, it is not finished.",
              },
            ],
          },
          {
            id: "launch-middle",
            title: "The middle is evidence",
            body: "Each chapter after the cover answers a doubt: how it works, what it looks like, what changes after you start.",
            subheadings: [
              {
                id: "launch-order",
                title: "Order of doubts",
                body: "Understanding comes before proof, and proof comes before the ask. Reversing that makes the page feel like an ad.",
              },
            ],
          },
        ],
      },
      {
        id: "launch-close",
        title: "Ending the document",
        lede: "The last section should feel like the last page of a short book, not a new advertisement.",
        headings: [
          {
            id: "launch-repeat",
            title: "Repeat the action",
            body: "The button at the end uses the same words as the button at the start. The reader should not have to relearn the offer.",
            subheadings: [
              {
                id: "launch-nothing-new",
                title: "Nothing new at the close",
                body: "No new feature, no new price, no new audience. Those belong in their own chapters, earlier.",
              },
            ],
          },
          {
            id: "launch-leave",
            title: "A way to leave informed",
            body: "Someone who does not start should still be able to describe the product in a sentence. That is the test of the document.",
            subheadings: [
              {
                id: "launch-sentence",
                title: "The sentence test",
                body: "Read only the chapter titles, top to bottom. If they do not tell the story, the outline is wrong.",
              },
            ],
          },
        ],
      },
    ],
  },
];

function tocItems(doc: ProjectDocument): TocItem[] {
  const items: TocItem[] = [{ id: `${doc.id}-cover`, title: "Cover", depth: 0 }];
  for (const chapter of doc.chapters) {
    items.push({ id: chapter.id, title: chapter.title, depth: 0 });
    for (const heading of chapter.headings) {
      items.push({ id: heading.id, title: heading.title, depth: 1 });
      for (const sub of heading.subheadings) {
        items.push({ id: sub.id, title: sub.title, depth: 2 });
      }
    }
  }
  return items;
}

export function ProjectDocuments() {
  const [activeDoc, setActiveDoc] = useState(documents[0].id);
  const [progress, setProgress] = useState(0);
  const [currentId, setCurrentId] = useState(`${documents[0].id}-cover`);
  const sectionRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const doc = documents.find((item) => item.id === activeDoc) ?? documents[0];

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
  }, [activeDoc]);

  function openDocument(id: string) {
    setActiveDoc(id);
    setCurrentId(`${id}-cover`);
    setProgress(0);
    sectionRef.current?.scrollIntoView({ block: "start" });
  }

  function jumpTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }

  const items = tocItems(doc);
  const currentIndex = Math.max(0, items.findIndex((item) => item.id === currentId));

  return (
    <FolderIllustration label="Projects">
    <div
      ref={sectionRef}
      id="features"
      className="scroll-mt-28 px-6 py-8 md:px-6 md:py-12"
    >
      <div className="grid w-full items-start gap-10 lg:grid-cols-[16.5rem_minmax(0,1fr)] lg:gap-14">
        <aside className="min-w-0 lg:sticky lg:top-28 lg:flex lg:max-h-[calc(100dvh-8rem)] lg:flex-col">
          <div className="shrink-0">
            <p className="type-subcaption">Projects</p>
            <div
              role="tablist"
              aria-label="Project documents"
              className="mt-3 flex w-full gap-1 rounded-2xl bg-neutral-100 p-1 dark:bg-neutral-900 lg:grid"
            >
              {documents.map((item) => {
                const selected = item.id === doc.id;
                const tab = (
                  <button
                    type="button"
                    role="tab"
                    id={`tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls="project-document"
                    onClick={() => openDocument(item.id)}
                    className={cn(
                      "relative z-10 block min-w-0 w-full rounded-xl px-2.5 py-2 text-left transition-colors sm:px-3",
                      selected
                        ? "text-neutral-900 dark:text-white"
                        : "flex-1 text-neutral-500 hover:text-neutral-800 lg:flex-none dark:text-neutral-400 dark:hover:text-neutral-100",
                    )}
                  >
                    <span className="text-xs block">{item.kicker}</span>
                    <span className="block truncate text-sm font-medium lg:whitespace-normal">
                      {item.tab}
                    </span>
                  </button>
                );

                if (!selected) {
                  return (
                    <span key={item.id} className="contents">
                      {tab}
                    </span>
                  );
                }

                return (
                  <BorderBeam
                    key={item.id}
                    radius="0.75rem"
                    className="block min-w-0 w-full flex-1 rounded-xl shadow-md lg:flex-none dark:shadow-[0_0_5px_rgb(255,255,255,0.4)]"
                  >
                    {tab}
                  </BorderBeam>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex max-h-56 flex-col overflow-x-visible overflow-y-clip rounded-2xl border border-neutral-300 p-3 dark:border-neutral-700 sm:mt-6 sm:max-h-64 lg:mt-6 lg:min-h-0 lg:max-h-none lg:flex-1">
            <div className="flex shrink-0 items-baseline justify-between gap-3 px-1">
              <p className="type-subcaption">In this document:</p>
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
                            item.depth === 0
                              ? "pl-7 font-medium"
                              : item.depth === 1
                                ? "pl-9"
                                : "pl-12 text-[12px]",
                            active
                              ? "text-neutral-900 dark:text-white"
                              : passed
                                ? "text-neutral-600 dark:text-neutral-300"
                                : "text-neutral-400 hover:text-neutral-700 dark:text-neutral-500 dark:hover:text-neutral-200",
                          )}
                        >
                          <span
                            aria-hidden
                            className="absolute top-1/2 left-0 flex size-5 -translate-y-1/2 items-center justify-center overflow-visible rounded-full bg-white dark:bg-black dark:shadow-[0_0_2px_rgb(255,255,255,0.9)]"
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

        <article
          ref={articleRef}
          id="project-document"
          role="tabpanel"
          aria-labelledby={`tab-${doc.id}`}
          className="min-w-0"
        >
          <DocumentCover doc={doc} />
          <div className="mt-20 space-y-20">
            {doc.chapters.map((chapter) => (
              <section key={chapter.id} id={chapter.id} data-toc-id={chapter.id} className="scroll-mt-28">
                <h2 className="type-h2">{chapter.title}</h2>
                <p className="type-p mt-4 max-w-2xl">{chapter.lede}</p>
                <div className="mt-10 space-y-10">
                  {chapter.headings.map((heading) => (
                    <div key={heading.id} id={heading.id} data-toc-id={heading.id} className="scroll-mt-28">
                      <h3 className="type-h3">{heading.title}</h3>
                      <p className="type-p mt-3 max-w-2xl">{heading.body}</p>
                      <div className="mt-6 space-y-6 border-l border-neutral-200 pl-5 dark:border-neutral-800">
                        {heading.subheadings.map((sub) => (
                          <div key={sub.id} id={sub.id} data-toc-id={sub.id} className="scroll-mt-28">
                            <p className="type-subcaption">{sub.title}</p>
                            <p className="type-p mt-2 max-w-2xl">{sub.body}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
    </FolderIllustration>
  );
}

function DocumentCover({ doc }: { doc: ProjectDocument }) {
  return (
    <div id={`${doc.id}-cover`} data-toc-id={`${doc.id}-cover`} className="scroll-mt-28">
      <Header>
        <h2 className="type-h2 mx-auto w-fit text-center font-sans">{doc.title}</h2>
      </Header>
      <p className="type-p mx-auto mt-4 max-w-lg text-center">{doc.summary}</p>
      <div className="mx-auto mt-16 grid grid-cols-1 gap-4 md:auto-rows-[25rem] md:grid-cols-5">
        {doc.cards.map((card) => (
          <Card key={card.title} className={cn("flex flex-col justify-between", card.span)}>
            {card.contentFirst ? (
              <>
                <CoverCopy card={card} />
                <CoverVisual visual={card.visual} />
              </>
            ) : (
              <>
                <CoverVisual visual={card.visual} />
                <CoverCopy card={card} />
              </>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

function CoverCopy({ card }: { card: CoverCard }) {
  return (
    <CardContent className="h-40">
      <CardTitle>{card.title}</CardTitle>
      <CardDescription>{card.description}</CardDescription>
    </CardContent>
  );
}

function CoverVisual({ visual }: { visual: CoverCard["visual"] }) {
  if (visual === "pipeline") {
    return (
      <CardSkeletonBody>
        <SkeletonOne />
      </CardSkeletonBody>
    );
  }
  if (visual === "globe") {
    return (
      <CardSkeletonBody>
        <SkeletonTwo />
      </CardSkeletonBody>
    );
  }
  return (
    <CardSkeletonBody>
      <div className="mt-2 ml-6 h-full w-full rounded-lg border border-neutral-200 bg-neutral-100 p-4 dark:border-neutral-700 dark:bg-neutral-800">
        <Image
          src="https://assets.aceternity.com/pro/dashboard.webp"
          alt="Dashboard"
          width={500}
          height={500}
          className="w-full rounded-lg object-cover"
        />
      </div>
    </CardSkeletonBody>
  );
}

const Header = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative w-fit mx-auto p-4 flex items-center justify-center">
      <motion.div
        initial={{
          width: 0,
          height: 0,
          borderRadius: 0,
        }}
        whileInView={{
          width: "100%",
          height: "100%",
        }}
        style={{
          transformOrigin: "top-left",
        }}
        transition={{
          duration: 1,
          ease: "easeInOut",
        }}
        className="absolute inset-0 h-full border border-neutral-200 dark:border-neutral-800 w-full"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="absolute -top-1 -left-1 h-2 w-2 dark:bg-neutral-800 bg-neutral-200"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="absolute -top-1 -right-1 h-2 w-2 dark:bg-neutral-800 bg-neutral-200"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="absolute -bottom-1 -left-1 h-2 w-2 dark:bg-neutral-800 bg-neutral-200"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="absolute -bottom-1 -right-1 h-2 w-2 dark:bg-neutral-800 bg-neutral-200"
        />
      </motion.div>
      {children}
    </div>
  );
};

// Skeletons

export const SkeletonOne = () => {
  const Container = ({
    children,
    ...props
  }: { children: React.ReactNode } & React.ComponentProps<
    typeof motion.div
  >) => {
    return (
      <motion.div
        {...props}
        className={cn(
          "w-full h-14 md:h-40 p-2 rounded-lg relative shadow-lg flex items-center bg-gradient-to-b from-white to-white dark:from-neutral-800 dark:to-neutral-700 justify-center",
          props.className
        )}
      >
        {children}
      </motion.div>
    );
  };
  return (
    <div className="relative flex items-center justify-center  w-full h-full">
      <svg
        width="128"
        height="69"
        viewBox="0 0 128 69"
        fill="none"
        className="absolute left-1/2 -translate-x-[90%]  -top-2 text-neutral-200 dark:text-neutral-800"
      >
        <path
          d="M1.00002 0.5L1.00001 29.5862C1 36.2136 6.37259 41.5862 13 41.5862H115C121.627 41.5862 127 46.9588 127 53.5862L127 75"
          stroke="currentColor"
          strokeWidth="1"
        />
        <motion.path
          d="M1.00002 0.5L1.00001 29.5862C1 36.2136 6.37259 41.5862 13 41.5862H115C121.627 41.5862 127 46.9588 127 53.5862L127 75"
          stroke="url(#gradient-2)"
          strokeWidth="1"
        />

        <defs>
          <motion.linearGradient
            initial={{
              x1: "0%",
              y1: "0%",
              x2: "0%",
              y2: "0%",
            }}
            animate={{
              x1: "100%",
              y1: "90%",
              x2: "120%",
              y2: "120%",
            }}
            id="gradient-2"
            transition={{
              duration: Math.random() * (7 - 2) + 2,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            <stop stopColor="#001AFF" stopOpacity={`0`} />
            <stop offset="1" stopColor="#6DD4F5" />
            <stop offset="1" stopColor="#6DD4F5" stopOpacity="0" />
          </motion.linearGradient>
        </defs>
      </svg>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="62"
        height="105"
        viewBox="0 0 62 105"
        fill="none"
        className="absolute left-1/2 -translate-x-0  -bottom-2 dark:text-neutral-800 text-neutral-200"
      >
        <path
          d="M1.00001 -69L1 57.5C1 64.1274 6.37258 69.5 13 69.5H49C55.6274 69.5 61 74.8726 61 81.5L61 105"
          stroke="currentColor"
          strokeWidth="1"
        />
        <motion.path
          d="M1.00001 -69L1 57.5C1 64.1274 6.37258 69.5 13 69.5H49C55.6274 69.5 61 74.8726 61 81.5L61 105"
          stroke="url(#gradient-1)"
          strokeWidth="1"
        />
        <defs>
          <motion.linearGradient
            initial={{
              x1: "0%",
              y1: "0%",
              x2: "0%",
              y2: "0%",
            }}
            animate={{
              x1: "100%",
              y1: "90%",
              x2: "120%",
              y2: "120%",
            }}
            id="gradient-1"
            transition={{
              duration: Math.random() * (7 - 2) + 2,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            <stop stopColor="#001AFF" stopOpacity={`0`} />
            <stop offset="1" stopColor="#6DD4F5" />
            <stop offset="1" stopColor="#6DD4F5" stopOpacity="0" />
          </motion.linearGradient>
        </defs>
      </svg>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-lg mx-auto w-full relative z-30 [perspective:1000px] [transform-style:preserve-3d] p-8 sm:p-0">
        <Container
          initial={{ y: 0 }}
          animate={{ y: [0, -10, 0], rotateX: [0, 10, 0] }}
          transition={{
            duration: 2,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 6,
          }}
          className="overflow-hidden px-2 flex-col justify-center font-mono items-start text-neutral-800 dark:text-neutral-300"
        >
          <p className="text-[8px] bg-transparent ">git add .</p>
          <p className="text-[8px] bg-transparent">
            git commit -m &quot;update&quot;
          </p>
          <p className="text-[8px] bg-transparent">git push</p>
        </Container>
        <Container
          initial={{ y: 0 }}
          animate={{ y: [0, -10, 0], rotateX: [0, 10, 0] }}
          transition={{
            duration: 2,
            delay: 2,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 6,
          }}
        >
          <GitHubLogo />
        </Container>
        <Container
          initial={{ y: 0 }}
          animate={{ y: [0, -10, 0], rotateX: [0, 10, 0] }}
          transition={{
            duration: 2,
            delay: 4,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 6,
          }}
          className="flex flex-col justify-center items-center"
        >
          <AWSLogo />
          <p className="text-[8px] bg-transparent ">your site is live ✨</p>
        </Container>
      </div>
    </div>
  );
};

const GitHubLogo = () => {
  return (
    <svg
      width="800px"
      height="800px"
      viewBox="0 0 20 20"
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      className="h-8 w-8 object-contain text-black dark:text-white"
    >
      <g
        id="Page-1"
        stroke="none"
        strokeWidth="1"
        fill="none"
        fillRule="evenodd"
      >
        <g
          id="Dribbble-Light-Preview"
          transform="translate(-140.000000, -7559.000000)"
          fill="currentColor"
        >
          <g id="icons" transform="translate(56.000000, 160.000000)">
            <path
              d="M94,7399 C99.523,7399 104,7403.59 104,7409.253 C104,7413.782 101.138,7417.624 97.167,7418.981 C96.66,7419.082 96.48,7418.762 96.48,7418.489 C96.48,7418.151 96.492,7417.047 96.492,7415.675 C96.492,7414.719 96.172,7414.095 95.813,7413.777 C98.04,7413.523 100.38,7412.656 100.38,7408.718 C100.38,7407.598 99.992,7406.684 99.35,7405.966 C99.454,7405.707 99.797,7404.664 99.252,7403.252 C99.252,7403.252 98.414,7402.977 96.505,7404.303 C95.706,7404.076 94.85,7403.962 94,7403.958 C93.15,7403.962 92.295,7404.076 91.497,7404.303 C89.586,7402.977 88.746,7403.252 88.746,7403.252 C88.203,7404.664 88.546,7405.707 88.649,7405.966 C88.01,7406.684 87.619,7407.598 87.619,7408.718 C87.619,7412.646 89.954,7413.526 92.175,7413.785 C91.889,7414.041 91.63,7414.493 91.54,7415.156 C90.97,7415.418 89.522,7415.871 88.63,7414.304 C88.63,7414.304 88.101,7413.319 87.097,7413.247 C87.097,7413.247 86.122,7413.234 87.029,7413.87 C87.029,7413.87 87.684,7414.185 88.139,7415.37 C88.139,7415.37 88.726,7417.2 91.508,7416.58 C91.513,7417.437 91.522,7418.245 91.522,7418.489 C91.522,7418.76 91.338,7419.077 90.839,7418.982 C86.865,7417.627 84,7413.783 84,7409.253 C84,7403.59 88.478,7399 94,7399"
              id="github-[#142]"
            ></path>
          </g>
        </g>
      </g>
    </svg>
  );
};
const AWSLogo = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width="48px"
      height="48px"
      className="h-8 w-8 object-contain text-black dark:text-white"
    >
      <path
        fill="currentColor"
        d="M13.527,21.529c0,0.597,0.064,1.08,0.176,1.435c0.128,0.355,0.287,0.742,0.511,1.161 c0.08,0.129,0.112,0.258,0.112,0.371c0,0.161-0.096,0.322-0.303,0.484l-1.006,0.677c-0.144,0.097-0.287,0.145-0.415,0.145 c-0.16,0-0.319-0.081-0.479-0.226c-0.224-0.242-0.415-0.5-0.575-0.758c-0.16-0.274-0.319-0.58-0.495-0.951 c-1.245,1.483-2.81,2.225-4.694,2.225c-1.341,0-2.411-0.387-3.193-1.161s-1.181-1.806-1.181-3.096c0-1.37,0.479-2.483,1.453-3.321 s2.267-1.258,3.911-1.258c0.543,0,1.102,0.048,1.692,0.129s1.197,0.21,1.836,0.355v-1.177c0-1.225-0.255-2.08-0.75-2.58 c-0.511-0.5-1.373-0.742-2.602-0.742c-0.559,0-1.133,0.064-1.724,0.21c-0.591,0.145-1.165,0.322-1.724,0.548 c-0.255,0.113-0.447,0.177-0.559,0.21c-0.112,0.032-0.192,0.048-0.255,0.048c-0.224,0-0.335-0.161-0.335-0.5v-0.79 c0-0.258,0.032-0.451,0.112-0.564c0.08-0.113,0.224-0.226,0.447-0.339c0.559-0.29,1.229-0.532,2.012-0.726 c0.782-0.21,1.612-0.306,2.49-0.306c1.9,0,3.289,0.435,4.183,1.306c0.878,0.871,1.325,2.193,1.325,3.966v5.224H13.527z M7.045,23.979c0.527,0,1.07-0.097,1.644-0.29c0.575-0.193,1.086-0.548,1.517-1.032c0.255-0.306,0.447-0.645,0.543-1.032 c0.096-0.387,0.16-0.855,0.16-1.403v-0.677c-0.463-0.113-0.958-0.21-1.469-0.274c-0.511-0.064-1.006-0.097-1.501-0.097 c-1.07,0-1.852,0.21-2.379,0.645s-0.782,1.048-0.782,1.854c0,0.758,0.192,1.322,0.591,1.709 C5.752,23.786,6.311,23.979,7.045,23.979z M19.865,25.721c-0.287,0-0.479-0.048-0.607-0.161c-0.128-0.097-0.239-0.322-0.335-0.629 l-3.752-12.463c-0.096-0.322-0.144-0.532-0.144-0.645c0-0.258,0.128-0.403,0.383-0.403h1.565c0.303,0,0.511,0.048,0.623,0.161 c0.128,0.097,0.223,0.322,0.319,0.629l2.682,10.674l2.49-10.674c0.08-0.322,0.176-0.532,0.303-0.629 c0.128-0.097,0.351-0.161,0.639-0.161h1.277c0.303,0,0.511,0.048,0.639,0.161c0.128,0.097,0.239,0.322,0.303,0.629l2.522,10.803 l2.762-10.803c0.096-0.322,0.208-0.532,0.319-0.629c0.128-0.097,0.335-0.161,0.623-0.161h1.485c0.255,0,0.399,0.129,0.399,0.403 c0,0.081-0.016,0.161-0.032,0.258s-0.048,0.226-0.112,0.403l-3.847,12.463c-0.096,0.322-0.208,0.532-0.335,0.629 s-0.335,0.161-0.607,0.161h-1.373c-0.303,0-0.511-0.048-0.639-0.161c-0.128-0.113-0.239-0.322-0.303-0.645l-2.474-10.4 L22.18,24.915c-0.08,0.322-0.176,0.532-0.303,0.645c-0.128,0.113-0.351,0.161-0.639,0.161H19.865z M40.379,26.156 c-0.83,0-1.66-0.097-2.458-0.29c-0.798-0.193-1.421-0.403-1.836-0.645c-0.255-0.145-0.431-0.306-0.495-0.451 c-0.064-0.145-0.096-0.306-0.096-0.451v-0.822c0-0.339,0.128-0.5,0.367-0.5c0.096,0,0.192,0.016,0.287,0.048 c0.096,0.032,0.239,0.097,0.399,0.161c0.543,0.242,1.133,0.435,1.756,0.564c0.639,0.129,1.261,0.193,1.9,0.193 c1.006,0,1.788-0.177,2.331-0.532c0.543-0.355,0.83-0.871,0.83-1.532c0-0.451-0.144-0.822-0.431-1.129 c-0.287-0.306-0.83-0.58-1.612-0.838l-2.315-0.726c-1.165-0.371-2.027-0.919-2.554-1.645c-0.527-0.709-0.798-1.499-0.798-2.338 c0-0.677,0.144-1.274,0.431-1.79s0.671-0.967,1.149-1.322c0.479-0.371,1.022-0.645,1.66-0.838C39.533,11.081,40.203,11,40.906,11 c0.351,0,0.718,0.016,1.07,0.064c0.367,0.048,0.702,0.113,1.038,0.177c0.319,0.081,0.623,0.161,0.91,0.258s0.511,0.193,0.671,0.29 c0.224,0.129,0.383,0.258,0.479,0.403c0.096,0.129,0.144,0.306,0.144,0.532v0.758c0,0.339-0.128,0.516-0.367,0.516 c-0.128,0-0.335-0.064-0.607-0.193c-0.91-0.419-1.932-0.629-3.065-0.629c-0.91,0-1.628,0.145-2.123,0.451 c-0.495,0.306-0.75,0.774-0.75,1.435c0,0.451,0.16,0.838,0.479,1.145c0.319,0.306,0.91,0.613,1.756,0.887l2.267,0.726 c1.149,0.371,1.98,0.887,2.474,1.548s0.734,1.419,0.734,2.257c0,0.693-0.144,1.322-0.415,1.87 c-0.287,0.548-0.671,1.032-1.165,1.419c-0.495,0.403-1.086,0.693-1.772,0.903C41.943,26.043,41.193,26.156,40.379,26.156z"
      />
      <path
        fill="#f90"
        d="M43.396,33.992c-5.252,3.918-12.883,5.998-19.445,5.998c-9.195,0-17.481-3.434-23.739-9.142 c-0.495-0.451-0.048-1.064,0.543-0.709c6.769,3.966,15.118,6.369,23.755,6.369c5.827,0,12.229-1.225,18.119-3.741 C43.508,32.364,44.258,33.347,43.396,33.992z M45.583,31.477c-0.671-0.871-4.438-0.419-6.146-0.21 c-0.511,0.064-0.591-0.387-0.128-0.726c3.001-2.128,7.934-1.516,8.509-0.806c0.575,0.726-0.16,5.708-2.969,8.094 c-0.431,0.371-0.846,0.177-0.655-0.306C44.833,35.927,46.254,32.331,45.583,31.477z"
      />
    </svg>
  );
};

export const SkeletonTwo = () => {
  return (
    <div className="relative mt-4 flex h-60 items-center justify-center overflow-hidden bg-transparent md:h-60 dark:bg-transparent">
      <div className="flex origin-center scale-[0.72] items-center justify-center sm:scale-90">
        <IconCloud showControl={false} />
      </div>
    </div>
  );
};

// Card structure
const CardSkeletonBody = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("overflow-hidden relative w-full h-full", className)}>
      {children}
    </div>
  );
};

const CardContent = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return <div className={cn("p-6", className)}>{children}</div>;
};

const CardTitle = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <h3 className={cn("type-h3", className)}>{children}</h3>
  );
};
const CardDescription = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <p
      className={cn(
        "type-p mt-2 max-w-xs text-muted-foreground",
        className
      )}
    >
      {children}
    </p>
  );
};

const Card = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <motion.div
      whileHover="animate"
      className={cn(
        "group isolate flex flex-col rounded-2xl bg-white dark:bg-neutral-900 shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] overflow-hidden",
        className
      )}
    >
      {children}
    </motion.div>
  );
};
