/**
 * Inset grouped sidebar for /miscellaneous.
 * Hash links and SECTION_IDS must match the collection page anchors in MiscellaneousPage.
 */

"use client";

import Link, { LinkProps } from "next/link";
import React, { useState, createContext, useContext, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IconChevronRight } from "@tabler/icons-react";

import { cn } from "@/src/lib/utils";
import { Button, Logo, ModeToggleAlt } from "@/src/components/layout/navbar";
import { BlogContentWithToc } from "@/src/components/sections/content";
import LampDemo from "@/src/components/ui/effects/lamp";
import AuroraBackgroundDemo from "@/src/components/ui/effects/aurora-background";
import {
  FeaturesSectionDemo,
  MultiLevelFeaturesWithIllustrations,
  Card,
  cards,
} from "@/src/components/sections/features";
import AnimatedTestimonialsDemo from "@/src/components/ui/animation/animated-testimonials";
import NotchDemo from "@/src/components/ui/primitives/notch";
import { appleCards, Carousel } from "@/src/components/ui/animation/apple-cards-carousel";
import { Devices } from "@/src/components/features/meeting-notes/pages";
import { parleyTheme as TOKENS } from "@/src/theme";
import { useAuth, useUser, useClerk } from "@clerk/nextjs"
// Provided by the ClerkProvider wrapped around everything in layout.tsx 

const STORAGE_KEY_GROUPS = "aceternity-grouped-sidebar-expanded";
const DESKTOP_MQ = "(min-width: 1024px)";

export default function GroupedSidebar({
  children,
}: {
  children?: React.ReactNode;
}) {
  return <GroupedSidebarLayout>{children}</GroupedSidebarLayout>;
}
/* ---------- types ---------- */

interface SidebarGroup {
  id: string;
  label: string;
  links: SidebarLinkItem[];
}

interface SidebarLinkItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

const NAV_SURFACE = cn(
  "bg-neutral-50 shadow-[0px_-2px_0px_0px_var(--neutral-100),0px_2px_0px_0px_var(--neutral-100)]",
  "dark:bg-neutral-900 dark:shadow-[0px_-2px_0px_0px_var(--neutral-800),0px_2px_0px_0px_var(--neutral-800)]",
);

/* Scroll-spy targets on the miscellaneous collection page. */
const SECTION_IDS = [
  "miscellaneous",
  "photography-lamp",
  "photography-testimonials",
  "photography-article",
  "photography-bento",
  "photography-notches",
  "cad-aurora",
  "cad-features",
  "cad-carousel",
  "cad-devices",
  "cad-grid",
];

export function GroupedSidebarLayout({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  /* ---------- nav model ---------- */

  const primaryLinks: SidebarLinkItem[] = [
    {
      label: "Miscellaneous",
      href: "#miscellaneous",
    },
  ];

  const groups: SidebarGroup[] = [
    {
      id: "photography",
      label: "Photography",
      links: [
        { label: "Lamp", href: "#photography-lamp" },
        { label: "Testimonials", href: "#photography-testimonials" },
        { label: "Article", href: "#photography-article" },
        { label: "Bento", href: "#photography-bento" },
        { label: "Notches", href: "#photography-notches" },
      ],
    },
    {
      id: "cad",
      label: "3-D CAD",
      links: [
        { label: "Aurora", href: "#cad-aurora" },
        { label: "Features", href: "#cad-features" },
        { label: "Carousel", href: "#cad-carousel" },
        { label: "Devices", href: "#cad-devices" },
        { label: "Grid", href: "#cad-grid" },
      ],
    },
  ];

  /* ---------- state ---------- */

  const [open, setOpen] = useState(true);
  const [activeId, setActiveId] = useState("miscellaneous");
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    photography: true,
    cad: true,
  });
  const [mounted, setMounted] = useState(false);

  /* ---------- effects ---------- */

  useEffect(() => {
    const savedGroups = localStorage.getItem(STORAGE_KEY_GROUPS);

    if (savedGroups !== null) {
      try {
        setExpandedGroups(JSON.parse(savedGroups));
      } catch {
        setExpandedGroups({ photography: true, cad: true });
      }
    }
    setMounted(true);
  }, []);

  // Large screens keep the sidebar permanently open (no minimize).
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MQ);
    const sync = () => setOpen(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id) return;
      const root = document.getElementById("miscellaneous-scroll");
      const target = document.getElementById(id);
      if (!root || !target || !root.contains(target)) return;
      const top =
        target.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop;
      root.scrollTo({ top: Math.max(0, top - 8) });
    };

    const frame = requestAnimationFrame(scrollToHash);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  useEffect(() => {
    const root = document.getElementById("miscellaneous-scroll");
    if (!root) return;

    const nodes = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (node): node is HTMLElement => node !== null,
    );
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { root, rootMargin: "-8% 0px -72% 0px", threshold: [0, 0.15, 0.4] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(STORAGE_KEY_GROUPS, JSON.stringify(expandedGroups));
    }
  }, [expandedGroups, mounted]);

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  /* ---------- layout ---------- */

  return (
    <div
      className={cn(
        "flex h-dvh w-full flex-1 flex-row overflow-hidden bg-background",
        className
      )}
    >
      <Sidebar open={open} setOpen={setOpen} activeId={activeId} setActiveId={setActiveId}>
        <SidebarBody className="justify-between gap-8">
          <div className="flex flex-1 flex-col overflow-x-hidden overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <SidebarLogo />
            <div className="mt-4 flex flex-col">
              {primaryLinks.map((link) => (
                <SidebarLink key={link.href} link={link} />
              ))}
            </div>
            <div className="mx-4 my-3 h-px bg-black/5 dark:bg-white/10" />
            <div className="flex flex-col gap-1">
              {groups.map((group) => (
                <SidebarGroupComponent
                  key={group.id}
                  group={group}
                  expanded={expandedGroups[group.id] ?? true}
                  onToggle={() => toggleGroup(group.id)}
                />
              ))}
            </div>
          </div>
          <SidebarFooter />
        </SidebarBody>
      </Sidebar>
      <ContentPanel>{children ?? <DashboardPlaceholder />}</ContentPanel>
    </div>
  );
}

/* Tree group: header + elbow branches into nested links. */

function SidebarGroupComponent({
  group,
  expanded,
  onToggle,
}: {
  group: SidebarGroup;
  expanded: boolean;
  onToggle: () => void;
}) {
  const { open, activeId } = useSidebar();
  const childActive = group.links.some((link) => link.href === `#${activeId}`);

  return (
    <div>
      {open && (
        <button
          type="button"
          onClick={onToggle}
          className="group relative flex w-full items-center justify-between rounded-md px-4 py-2 text-sm leading-[110%] text-black dark:text-white"
        >
          {expanded ? (
            <span
              aria-hidden
              className="absolute bottom-0 left-[22px] h-2 w-px bg-neutral-400 dark:bg-neutral-500"
            />
          ) : null}
          <motion.span
            animate={{
              display: open ? "inline-block" : "none",
              opacity: open ? 1 : 0,
            }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className={cn(
              "whitespace-pre text-left transition-opacity duration-200",
              expanded || childActive ? "opacity-100" : "opacity-70 group-hover:opacity-100",
            )}
          >
            {group.label}
          </motion.span>
          <motion.span
            animate={{
              display: open ? "inline-flex" : "none",
              opacity: open ? 1 : 0,
            }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className={cn(
              "transition-opacity duration-200",
              expanded || childActive ? "opacity-100" : "opacity-70 group-hover:opacity-100",
            )}
          >
            <IconChevronRight
              className={cn(
                "size-4 shrink-0 transition-transform duration-200",
                expanded && "rotate-90",
              )}
            />
          </motion.span>
        </button>
      )}

      <AnimatePresence>
        {expanded && open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="ml-[22px] flex flex-col">
              {group.links.map((link, index) => {
                const last = index === group.links.length - 1;
                return (
                  <div key={link.href} className="relative flex items-stretch">
                    <span className="relative w-4 shrink-0" aria-hidden>
                      <span
                        className={cn(
                          "absolute left-0 w-px bg-neutral-400 dark:bg-neutral-500",
                          last ? "top-0 h-1/2" : "inset-y-0",
                        )}
                      />
                      <span className="absolute top-1/2 left-0 h-px w-full bg-neutral-400 dark:bg-neutral-500" />
                    </span>
                    <SidebarLink
                      link={link}
                      nested
                      className="min-w-0 flex-1 whitespace-nowrap"
                    />
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SidebarLogo() {
  const { open } = useSidebar();

  return (
    <div
      className={cn(
        "overflow-hidden px-1 text-black transition-opacity duration-[250ms] ease-in-out dark:text-white",
        open ? "opacity-100" : "pointer-events-none opacity-0",
        "[&_span]:min-w-0 [&_span]:overflow-hidden [&_span]:whitespace-nowrap",
        "[&_span]:transition-[max-width,opacity] [&_span]:duration-[250ms] [&_span]:ease-in-out",
        open ? "[&_span]:max-w-28 [&_span]:opacity-100" : "[&_span]:max-w-0 [&_span]:opacity-0",
      )}
    >
      <Logo />
    </div>
  );
}

function SidebarFooter() {
  const { open } = useSidebar();
  const { isSignedIn } = useAuth();
  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();

  const username =
    user?.username ??
    user?.firstName ??
    user?.fullName ??
    user?.primaryEmailAddress?.emailAddress?.split("@")[0] ??
    "there";
  const showAccount = isLoaded && !!isSignedIn && !!user;

  return (
    <div className={cn("flex w-full flex-col gap-2 px-1", !open && "items-center px-0")}>
      <ModeToggleAlt
        background
        className={cn(
          "rounded-full border border-black/15 dark:border-white/20",
          open ? "w-full" : "size-10",
        )}
      />
      {open &&
        (showAccount && user ? (
          <>
            <Button
              background
              variant="alternative"
              type="button"
              onClick={() => {
                void signOut();
              }}
              className="w-full border-black/15 dark:border-white/20"
            >
              Sign Out
            </Button>
            <div className="type-button flex w-full items-center justify-center gap-2.5 rounded-full bg-neutral-900 px-4 py-2 text-white shadow-[0px_-1px_0px_0px_#FFFFFF40_inset,_0px_1px_0px_0px_#FFFFFF40_inset]">
              <span className="truncate">Hello, {username}</span>
              <img
                src={user.imageUrl}
                alt=""
                width={24}
                height={24}
                className="size-6 shrink-0 rounded-full object-cover"
              />
            </div>
          </>
        ) : (
          <>
            <Button
              background
              variant="alternative"
              as={Link}
              href="/auth"
              className="w-full border-black/15 dark:border-white/20"
            >
              Login
            </Button>
            <Button as={Link} href="/" className="w-full">
              Back Home
            </Button>
          </>
        ))}
    </div>
  );
}

function ContentPanel({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative m-3 flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden lg:ml-0">
      <div
        id="miscellaneous-scroll"
        className={cn(
          "flex min-h-0 w-full flex-1 flex-col overflow-y-auto overscroll-contain rounded-[1.75rem] border border-black/5 p-3 md:p-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden dark:border-white/10",
          NAV_SURFACE,
        )}
      >
        {children}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[1.75rem] shadow-[inset_0_0_9px_rgba(0,0,0,0.2)]"
      />
    </div>
  );
}

const DashboardPlaceholder = () => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        {[...new Array(4)].map((_, i) => (
          <div
            key={"first-array" + i}
            className="h-20 w-full animate-pulse rounded-lg bg-gray-100 dark:bg-neutral-800"
          />
        ))}
      </div>
      <div className="flex min-h-64 flex-1 gap-2">
        {[...new Array(2)].map((_, i) => (
          <div
            key={"second-array" + i}
            className="h-full min-h-64 w-full animate-pulse rounded-lg bg-gray-100 dark:bg-neutral-800"
          />
        ))}
      </div>
    </div>
  );
};

interface SidebarContextProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  activeId: string;
  setActiveId: React.Dispatch<React.SetStateAction<string>>;
}

const SidebarContext = createContext<SidebarContextProps | undefined>(undefined);

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
};

export const SidebarProvider = ({
  children,
  open: openProp,
  setOpen: setOpenProp,
  activeId: activeIdProp,
  setActiveId: setActiveIdProp,
}: {
  children: React.ReactNode;
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  activeId?: string;
  setActiveId?: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const [openState, setOpenState] = useState(false);
  const [activeState, setActiveState] = useState("miscellaneous");
  const open = openProp !== undefined ? openProp : openState;
  const setOpen = setOpenProp !== undefined ? setOpenProp : setOpenState;
  const activeId = activeIdProp !== undefined ? activeIdProp : activeState;
  const setActiveId = setActiveIdProp !== undefined ? setActiveIdProp : setActiveState;

  return (
    <SidebarContext.Provider value={{ open, setOpen, activeId, setActiveId }}>
      {children}
    </SidebarContext.Provider>
  );
};

export const Sidebar = ({
  children,
  open,
  setOpen,
  activeId,
  setActiveId,
}: {
  children: React.ReactNode;
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  activeId?: string;
  setActiveId?: React.Dispatch<React.SetStateAction<string>>;
}) => {
  return (
    <SidebarProvider open={open} setOpen={setOpen} activeId={activeId} setActiveId={setActiveId}>
      {children}
    </SidebarProvider>
  );
};

export const SidebarBody = (props: React.ComponentProps<typeof motion.div>) => {
  return (
    <>
      <DesktopSidebar {...props} />
      <MobileSidebar {...props} />
    </>
  );
};

export const DesktopSidebar = ({
  className,
  children,
  ...props
}: React.ComponentProps<typeof motion.div>) => {
  return (
    <motion.div
      className={cn(
        "relative hidden h-full w-[280px] shrink-0 flex-col bg-background px-3 py-4 lg:flex",
        className
      )}
      {...props}
    >
      {children as React.ReactNode}
    </motion.div>
  );
};

export const MobileSidebar = ({
  className,
  children,
  ...props
}: React.ComponentProps<typeof motion.div>) => {
  const { open, setOpen } = useSidebar();

  return (
    <div className="relative z-50 h-full w-[72px] shrink-0 lg:hidden">
      {open && (
        <button
          type="button"
          aria-label="Collapse sidebar"
          className="fixed inset-0 z-40 bg-black/30"
          onClick={() => setOpen(false)}
        />
      )}
      <motion.div
        initial={false}
        animate={{ width: open ? 280 : 72 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className={cn(
          "absolute inset-y-0 left-0 z-50 flex flex-col overflow-hidden bg-background px-3 py-3",
          open && "rounded-tr-2xl rounded-br-2xl",
          className,
        )}
        {...props}
      >
        {children as React.ReactNode}
      </motion.div>
      {!open && (
        <button
          type="button"
          aria-label="Expand sidebar"
          onClick={() => setOpen(true)}
          className={cn(
            "absolute top-[14px] left-1/2 z-[60] flex size-10 -translate-x-1/2 items-center justify-center rounded-full border border-black/15 text-neutral-800 dark:border-white/20 dark:text-neutral-100",
            NAV_SURFACE,
          )}
        >
          <IconChevronRight className="size-4" />
        </button>
      )}
    </div>
  );
};

export const SidebarLink = ({
  link,
  className,
  nested = false,
  ...props
}: {
  link: SidebarLinkItem;
  className?: string;
  nested?: boolean;
  props?: LinkProps;
}) => {
  const { open, setOpen, activeId, setActiveId } = useSidebar();
  const active = link.href === `#${activeId}`;

  if (!open && !link.icon) return null;

  return (
    <Link
      href={link.href}
      onClick={() => {
        const id = link.href.startsWith("#") ? link.href.slice(1) : "";
        if (id) setActiveId(id);
        if (!window.matchMedia(DESKTOP_MQ).matches) setOpen(false);
      }}
      className={cn(
        "group flex items-center justify-start gap-2.5 rounded-md px-4 py-2 text-sm leading-[110%] text-black dark:text-white",
        nested &&
        "gap-1.5 px-1 py-2 text-xs leading-none text-black/40 hover:text-black/70 dark:text-white/40 dark:hover:text-white/70",
        nested && active && "text-black/75 dark:text-white/75",
        className
      )}
      {...props}
    >
      {link.icon && (
        <span
          className={cn(
            "flex shrink-0 items-center justify-center bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/5 dark:bg-neutral-800 dark:ring-white/10",
            nested ? "size-4 rounded-md [&_svg]:size-2.5" : "size-7 rounded-lg",
          )}
        >
          {link.icon}
        </span>
      )}
      <motion.span
        animate={{
          display: open ? "inline-block" : "none",
          opacity: open ? 1 : 0,
        }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className={cn(
          "m-0! inline-block p-0! whitespace-pre transition-colors duration-200",
          !nested && (active ? "opacity-100" : "opacity-70 group-hover:opacity-100"),
        )}
      >
        {link.label}
      </motion.span>
    </Link>
  );
};

function Panel({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      id={id}
      className={cn(
        "scroll-mt-6 min-w-0 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50/80 dark:border-neutral-700 dark:bg-neutral-950/50 shadow-md lg:shadow-lg hover:scale-[1.01] transition-all ease-out duration-100",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function MiscellaneousPage() {
  return (
    <div className={cn(TOKENS, "h-dvh max-h-dvh w-full overflow-hidden overscroll-none bg-background antialiased")}>
      <GroupedSidebar>
        <main id="miscellaneous" className="flex scroll-mt-6 flex-col gap-8">
          {/* ---------- Photography ---------- */}
          <section aria-labelledby="photography-heading" className="flex flex-col gap-4">
            <div className="px-1">
              <p className="type-subcaption">
                Collection
              </p>
              <h2
                id="photography-heading"
                className="type-h3 mt-1"
              >
                Photography
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <Panel id="photography-lamp" className="lg:col-span-3">
                <LampDemo />
              </Panel>
              <div id="photography-notches" className="scroll-mt-6 lg:col-span-3">
                <NotchDemo />
              </div>
              <Panel id="photography-article" className="overflow-visible lg:col-span-3 pt-5 pb-10 md:py-15 px-5">
                <BlogContentWithToc />
              </Panel>
              <Panel id="photography-testimonials" className="lg:col-span-3 px-15 md:px-10">
                <AnimatedTestimonialsDemo />
              </Panel>
              <div id="photography-bento" className="scroll-mt-6 lg:col-span-3">
                <div className="mx-auto grid w-full grid-cols-1 gap-1 md:grid-cols-3 md:grid-rows-2">
                  {cards.map((card) => (
                    <Card
                      key={card.title}
                      {...card}
                      className={cn(
                        card.className,
                        "transition-all duration-100 ease-out hover:scale-[1.02]",
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ---------- 3-D CAD Modelling ---------- */}
          <section aria-labelledby="cad-heading" className="flex flex-col gap-4">
            <div className="px-1">
              <p className="type-subcaption">
                Collection
              </p>
              <h2
                id="cad-heading"
                className="type-h3 mt-1"
              >
                3-D CAD Modelling
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              <Panel id="cad-aurora" className="xl:col-span-2">
                <AuroraBackgroundDemo />
              </Panel>
              <Panel id="cad-features" className="xl:col-span-2">
                <MultiLevelFeaturesWithIllustrations />
              </Panel>
              <div id="cad-carousel" className="xl:col-span-2">
                <Carousel items={appleCards} />
              </div>
              <Panel id="cad-devices" className="xl:col-span-2">
                <Devices className="py-10 sm:py-12" />
              </Panel>
              <Panel id="cad-grid" className="xl:col-span-2">
                <FeaturesSectionDemo />
              </Panel>
            </div>
          </section>
        </main>
      </GroupedSidebar>
    </div>
  );
}
