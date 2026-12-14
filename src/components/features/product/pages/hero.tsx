"use client";
import { IconArrowDown, IconArrowRight, IconCheck, IconChevronDown, IconComponents, IconFile, IconFrame, IconHandStop, IconLock, IconMessageCircle, IconPlayerPlayFilled, IconPointer, IconSquare, IconTypography } from "@tabler/icons-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type ComponentType, type ReactNode } from "react";
import { cn } from "@/src/lib/utils";
import { useModals } from "@/src/components/features/product/components";
import { Frame, LayerSelection, MONO, Rich, RollingNumber, Section, text, useLayers } from "@/src/components/features/product/ui";
import { BorderBeam } from "@/src/components/ui/effects/border-beam";
import { PillButton } from "@/src/components/ui/primitives/pill-button";
import { productFontMono, productFontSerif } from "@/src/theme";

const _HERO_TOKENS = {
  "--brand": "#1a5cff",
  "--serif": productFontSerif,
  "--mono": productFontMono,
} as const;

type LayerId = "card" | "badge" | "title" | "toggle" | "price" | "features" | "email" | "button" | "note";
type Kind = "frame" | "component" | "text";

type LayerInfo = {
  name: string;
  kind: Kind;
  depth: number;
  props: [string, string][];
  layout: { direction: string; gap: string; padding: string };
  tokens: [string, string, string][];
  code: string;
};

const LAYERS: Record<LayerId, LayerInfo> = {
  card: {
    name: "Card",
    kind: "frame",
    depth: 1,
    props: [["variant", "elevated"], ["padding", "space-6"], ["radius", "radius-xl"]],
    layout: { direction: "vertical", gap: "space-4 · 16", padding: "space-6 · 24" },
    tokens: [["fill", "surface/raised", "#ffffff"], ["border", "line/subtle", "#ececee"], ["shadow", "elevation/2", "#d4d4d8"]],
    code: '<Card variant="elevated" padding={6}>',
  },
  badge: {
    name: "Badge",
    kind: "component",
    depth: 2,
    props: [["tone", "brand"], ["size", "sm"], ["dot", "true"]],
    layout: { direction: "horizontal", gap: "space-1.5 · 6", padding: "2 · 8" },
    tokens: [["fill", "brand/50", "#e8eeff"], ["text", "brand/500", "#1a5cff"], ["radius", "radius-full", "#e4e4e7"]],
    code: '<Badge tone="brand" dot>Team plan</Badge>',
  },
  title: {
    name: "Heading",
    kind: "text",
    depth: 2,
    props: [["level", "h3"], ["style", "title/md"], ["wrap", "balance"]],
    layout: { direction: "—", gap: "—", padding: "0" },
    tokens: [["text", "ink/900", "#1d1d1f"], ["font", "inter/560", "#52525b"], ["size", "text-xl · 19", "#a1a1aa"]],
    code: "<Heading level={3}>Upgrade your team</Heading>",
  },
  toggle: {
    name: "SegmentedControl",
    kind: "component",
    depth: 2,
    props: [["value", "yearly"], ["size", "sm"], ["items", "2"]],
    layout: { direction: "horizontal", gap: "0", padding: "2 · 2" },
    tokens: [["fill", "gray/100", "#f2f2f3"], ["thumb", "surface/raised", "#ffffff"], ["radius", "radius-md", "#e4e4e7"]],
    code: '<SegmentedControl value="yearly" items={billing} />',
  },
  price: {
    name: "Price",
    kind: "component",
    depth: 2,
    props: [["amount", "480"], ["interval", "year"], ["currency", "USD"]],
    layout: { direction: "horizontal", gap: "space-1 · 4", padding: "0" },
    tokens: [["text", "ink/900", "#1d1d1f"], ["muted", "ink/500", "#71717a"], ["size", "display-sm · 32", "#a1a1aa"]],
    code: '<Price amount={480} interval="year" />',
  },
  features: {
    name: "FeatureList",
    kind: "component",
    depth: 2,
    props: [["icon", "check"], ["items", "3"], ["density", "compact"]],
    layout: { direction: "vertical", gap: "space-2 · 8", padding: "0" },
    tokens: [["icon", "brand/500", "#1a5cff"], ["text", "ink/700", "#52525b"], ["size", "text-sm · 13", "#a1a1aa"]],
    code: "<FeatureList items={plan.features} />",
  },
  email: {
    name: "Input",
    kind: "component",
    depth: 2,
    props: [["type", "email"], ["size", "md"], ["state", "default"]],
    layout: { direction: "horizontal", gap: "space-2 · 8", padding: "0 · 12" },
    tokens: [["fill", "surface/raised", "#ffffff"], ["border", "line/strong", "#d4d4d8"], ["radius", "radius-lg", "#e4e4e7"]],
    code: '<Input type="email" size="md" />',
  },
  button: {
    name: "Button",
    kind: "component",
    depth: 2,
    props: [["variant", "primary"], ["size", "md"], ["width", "fill"]],
    layout: { direction: "horizontal", gap: "space-1.5 · 6", padding: "0 · 14" },
    tokens: [["fill", "brand/500", "#1a5cff"], ["text", "white", "#ffffff"], ["radius", "radius-lg", "#e4e4e7"]],
    code: '<Button variant="primary" fill>\n  Start trial\n</Button>',
  },
  note: {
    name: "Caption",
    kind: "text",
    depth: 2,
    props: [["tone", "muted"], ["icon", "lock"], ["align", "center"]],
    layout: { direction: "horizontal", gap: "space-1 · 4", padding: "0" },
    tokens: [["text", "ink/400", "#a1a1aa"], ["size", "text-xs · 11", "#d4d4d8"], ["font", "inter/450", "#71717a"]],
    code: "<Caption icon={Lock}>Secure checkout</Caption>",
  },
};

const ORDER = Object.keys(LAYERS) as LayerId[];
const KIND_ICON: Record<Kind, ComponentType<{ className?: string }>> = { frame: IconFrame, component: IconComponents, text: IconTypography };
const AVATARS = ["https://assets.aceternity.com/avatars/1.webp", "https://assets.aceternity.com/avatars/2.webp", "https://assets.aceternity.com/avatars/realistic-4.webp"];
const TOOLS = [IconPointer, IconFrame, IconSquare, IconTypography, IconComponents, IconHandStop, IconMessageCircle];
const PAGES = ["Checkout", "Onboarding", "Empty states"];

export function Hero() {
  const reduce = useReducedMotion();
  const { openAuth, openTour } = useModals();
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 8, filter: "blur(4px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <Section id="hero" className="flex flex-col gap-14 pt-20 pb-16 sm:pt-24">
      <div className="flex flex-col gap-7">
        <motion.div {...rise(0)}>
          <BorderBeam className="">
            <a href="#features" className="group flex w-fit items-center gap-2.5 rounded-full py-1.5 pr-2.5 pl-3.5">
              <span className="text-[13px] text-(--ink)">v4.0</span>
              <span className="text-[13px] text-neutral-500 dark:text-neutral-400 transition-colors group-hover:text-(--ink)">Live components are here</span>
              <IconArrowRight className="size-3.5 text-neutral-400 dark:text-neutral-500 transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>
          </BorderBeam>
          <motion.h1 {...rise(0.06)} className={cn("max-w-4xl", text.h1)}>
            <Rich animate>{"Design with the [components|Button / primary] your team already ships."}</Rich>
          </motion.h1>
        </motion.div>

        <motion.p {...rise(0.12)} className="type-p max-w-xl text-pretty">
          Marquee is a design canvas that runs on your codebase. Every layer is a production component, every color is a token, and handoff is a link.
        </motion.p>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] as const }}
          className="flex flex-wrap items-center gap-3"
        >
          <PillButton onClick={() => openAuth("signup")} className="cursor-pointer">
            Start designing
          </PillButton>
          <PillButton variant="outline" onClick={openTour} className="cursor-pointer">
            <IconPlayerPlayFilled className="!size-3 text-neutral-500 dark:text-neutral-400" />
            Watch the 2-min tour
          </PillButton>
        </motion.div>
      </div>
      <motion.div {...rise(0.26)}>
        <CanvasDemo />
      </motion.div>
    </Section>
  );
}

/** A Marquee file: tool bar, pages and layers, the canvas with rulers, the inspector. Hover any layer to select it. */
function CanvasDemo() {
  const { root, active, select, layer } = useLayers<LayerId>("button");
  const current = active?.id ?? "button";

  return (
    <Frame innerClassName="overflow-hidden">
      <TopBar />
      <div className="grid h-[640px] grid-cols-1 md:grid-cols-[220px_1fr_272px]" onPointerLeave={() => select("button")}>
        <aside className="hidden min-h-0 flex-col border-r border-(--ink)/[0.06] md:flex">
          <div className="flex gap-4 border-b border-(--ink)/[0.06] px-4 py-2.5 text-[12px] font-medium">
            <span>Layers</span>
            <span className="text-neutral-400 dark:text-neutral-500">Assets</span>
          </div>
          <PanelLabel>Pages</PanelLabel>
          <div className="flex flex-col px-2 pb-2">
            {PAGES.map((p, i) => (
              <span key={p} className={cn("flex h-7 items-center gap-2 rounded-md px-2 text-[12.5px]", i === 0 ? "font-medium" : "text-neutral-500 dark:text-neutral-400")}>
                <IconFile className="size-3.5 shrink-0 opacity-60" />
                {p}
                {i === 0 && <IconCheck className="ml-auto size-3.5 text-neutral-400 dark:text-neutral-500" />}
              </span>
            ))}
          </div>
          <div className="mx-4 border-t border-dashed border-(--ink)/10" />
          <PanelLabel>Layers</PanelLabel>
          <div className="flex flex-col gap-px px-2">
            <span className="flex h-7 items-center gap-2 rounded-md px-2 text-[12.5px] text-neutral-500 dark:text-neutral-400">
              <IconChevronDown className="size-3 shrink-0" />
              <IconFrame className="size-3.5 shrink-0 opacity-70" />
              Checkout — Desktop
            </span>
            {ORDER.map((id) => {
              const Icon = KIND_ICON[LAYERS[id].kind];
              return (
                <button
                  key={id}
                  type="button"
                  onPointerEnter={() => select(id)}
                  onFocus={() => select(id)}
                  className={cn(
                    "flex h-7 items-center gap-2 rounded-md pr-2 text-left text-[12.5px] transition-colors duration-100",
                    current === id ? "bg-(--brand)/10 text-(--brand)" : "text-neutral-600 dark:text-neutral-400 hover:bg-(--ink)/[0.04]",
                  )}
                  style={{ paddingLeft: 8 + LAYERS[id].depth * 12 }}
                >
                  <Icon className="size-3.5 shrink-0 opacity-70" />
                  <span className="truncate">{LAYERS[id].name}</span>
                </button>
              );
            })}
            <span className="flex h-7 items-center gap-2 rounded-md px-2 text-[12.5px] text-neutral-500 dark:text-neutral-400">
              <IconChevronDown className="size-3 shrink-0 -rotate-90" />
              <IconFrame className="size-3.5 shrink-0 opacity-70" />
              Checkout — Mobile
            </span>
          </div>
          <div className={cn("mt-auto flex items-center gap-2 border-t border-(--ink)/[0.06] px-4 py-3 text-[11px] text-neutral-500 dark:text-neutral-400", MONO)}>
            <span className="size-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgb(16_185_129/0.15)]" />
            @acme/ui · 48 components
          </div>
        </aside>

        <div className="relative min-h-0 overflow-hidden">
          <Rulers />
          <div
            ref={root}
            className="absolute inset-0 top-5 left-5 grid place-items-center overflow-hidden bg-(--surface-2) bg-[radial-gradient(circle,color-mix(in_oklab,var(--ink)_9%,transparent)_1px,transparent_1px)] bg-size-[16px_16px]"
          >
            <Artboard layer={layer} />
            <MobileArtboard />
            <LayerSelection active={active} handle={6} pad={{ x: 3, y: 3 }} />
            <span className={cn("absolute right-3 bottom-3 rounded-md bg-(--surface) px-2 py-1 text-[10.5px] text-neutral-500 dark:text-neutral-400 shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_8%,transparent)]", MONO)}>
              100%
            </span>
          </div>
        </div>

        <aside className="hidden min-h-0 flex-col border-l border-(--ink)/[0.06] md:flex">
          <Inspector id={current} width={active?.box.width ?? 0} height={active?.box.height ?? 0} />
        </aside>
      </div>
    </Frame>
  );
}

function PanelLabel({ children }: { children: string }) {
  return <span className={cn("px-4 pt-3 pb-1.5 text-[10.5px] text-neutral-400 dark:text-neutral-500 uppercase", MONO)}>{children}</span>;
}

function TopBar() {
  return (
    <div className="flex h-11 items-center gap-3 border-b border-(--ink)/[0.06] px-4">
      <span className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2.5 rounded-full bg-(--ink)/10" />
        ))}
      </span>
      <span className="ml-2 text-[12.5px] text-neutral-400 dark:text-neutral-500">Acme /</span>
      <span className="-ml-1.5 text-[12.5px] font-medium tracking-[-0.01em]">Checkout</span>
      <span className={cn("rounded bg-(--ink)/[0.05] px-1.5 py-px text-[10.5px] text-neutral-500 dark:text-neutral-400", MONO)}>main</span>
      <div className="flex flex-1 justify-center">
        <div className="hidden items-center gap-0.5 rounded-lg bg-(--ink)/[0.035] p-0.5 lg:flex">
          {TOOLS.map((Tool, i) => (
            <span key={i} className={cn("grid size-7 place-items-center rounded-md", i === 0 ? "bg-(--brand) text-white" : "text-neutral-500 dark:text-neutral-400")}>
              <Tool className="size-3.5" />
            </span>
          ))}
        </div>
      </div>
      <span className="hidden -space-x-1.5 sm:flex">
        {AVATARS.map((src) => (
          <img key={src} src={src} alt="" width={22} height={22} className="size-[22px] rounded-full object-cover ring-2 ring-(--surface)" />
        ))}
      </span>
      <span className={cn("hidden rounded-md px-2 py-1 text-[11px] text-neutral-500 dark:text-neutral-400 shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_8%,transparent)] sm:inline", MONO)}>{"</> dev"}</span>
      <span className="rounded-md bg-(--brand) px-2 py-1 text-[11.5px] font-medium text-white">Share</span>
    </div>
  );
}

/** Rulers along the top and left edge, with a mono number every 100 px. */
function Rulers() {
  const ticks = "bg-[repeating-linear-gradient(90deg,color-mix(in_oklab,var(--ink)_14%,transparent)_0_1px,transparent_1px_10px)]";
  return (
    <>
      <div aria-hidden className="absolute top-0 right-0 left-5 h-5 overflow-hidden border-b border-(--ink)/[0.06] bg-(--surface)">
        <div className={cn("absolute inset-x-0 bottom-0 h-1.5", ticks)} />
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className={cn("absolute top-0.5 text-[8.5px] text-neutral-400 dark:text-neutral-500", MONO)} style={{ left: i * 100 + 3 }}>
            {i * 100}
          </span>
        ))}
      </div>
      <div aria-hidden className="absolute top-5 bottom-0 left-0 w-5 overflow-hidden border-r border-(--ink)/[0.06] bg-(--surface)">
        <div className="absolute inset-y-0 right-0 w-1.5 bg-[repeating-linear-gradient(180deg,color-mix(in_oklab,var(--ink)_14%,transparent)_0_1px,transparent_1px_10px)]" />
      </div>
      <span aria-hidden className="absolute top-0 left-0 size-5 border-r border-b border-(--ink)/[0.06] bg-(--surface)" />
    </>
  );
}

type LayerProps = ReturnType<ReturnType<typeof useLayers<LayerId>>["layer"]>;

function Artboard({ layer }: { layer: (id: LayerId) => LayerProps }) {
  const [yearly, setYearly] = useState(true);
  return (
    <div className="flex flex-col gap-2">
      <span className={cn("flex justify-between text-[11px] text-neutral-400 dark:text-neutral-500", MONO)}>
        <span>Checkout — Desktop</span>
        <span>1440 × 900</span>
      </span>
      <div {...layer("card")} className="flex w-[320px] flex-col gap-4 rounded-2xl bg-(--surface) p-6 shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_6%,transparent),0_8px_24px_-12px_rgb(0_0_0/0.15)]">
        <div className="flex items-center justify-between">
          <span {...layer("badge")} className="flex w-fit items-center gap-1.5 rounded-full bg-(--brand)/10 px-2 py-0.5 text-[11px] font-medium text-(--brand)">
            <span className="size-1.5 rounded-full bg-(--brand)" />
            Team plan
          </span>
          <span className={cn("text-[10.5px] text-neutral-400 dark:text-neutral-500", MONO)}>5 seats</span>
        </div>
        <h3 {...layer("title")} className="w-fit text-[19px] font-medium tracking-[-0.025em]">
          Upgrade your team
        </h3>
        <div {...layer("toggle")} className="flex w-fit rounded-lg bg-(--surface-3) p-0.5 text-[11.5px] font-medium">
          {["Monthly", "Yearly"].map((label) => {
            const on = (label === "Yearly") === yearly;
            return (
              <button key={label} type="button" onClick={() => setYearly(label === "Yearly")} className={cn("relative h-6 rounded-md px-2.5", on ? "text-(--ink)" : "text-neutral-500 dark:text-neutral-400")}>
                {on && <motion.span layoutId="billing-thumb" className="absolute inset-0 rounded-md bg-(--surface) shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_6%,transparent),0_1px_2px_rgb(0_0_0/0.06)]" transition={{ type: "spring", bounce: 0.15, duration: 0.3 }} />}
                <span className="relative">{label}</span>
              </button>
            );
          })}
        </div>
        <p {...layer("price")} className="flex w-fit items-baseline gap-1">
          <span className="text-[32px] font-medium tracking-[-0.04em] tabular-nums">
            $<RollingNumber value={yearly ? 480 : 50} />
          </span>
          <span className="text-[13px] text-neutral-500 dark:text-neutral-400">/ {yearly ? "year" : "month"}</span>
        </p>
        <ul {...layer("features")} className="flex flex-col gap-2 text-[13px] text-neutral-600 dark:text-neutral-400">
          {["Unlimited files and editors", "GitHub and Linear sync", "Version history"].map((f) => (
            <li key={f} className="flex items-center gap-2">
              <IconCheck className="size-3.5 text-(--brand)" stroke={2.5} />
              {f}
            </li>
          ))}
        </ul>
        <span {...layer("email")} className="flex h-9 items-center rounded-lg px-3 text-[13px] text-neutral-400 dark:text-neutral-500 shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_10%,transparent)]">
          you@company.com
        </span>
        <span {...layer("button")} className="flex h-9 items-center justify-center rounded-lg bg-[linear-gradient(color-mix(in_oklab,var(--brand)_78%,white),var(--brand))] text-[13px] font-medium text-white shadow-[0_0_0_1px_color-mix(in_oklab,var(--brand)_68%,black),inset_0_1px_0_rgb(255_255_255/0.22)]">
          Start trial
        </span>
        <span {...layer("note")} className="flex items-center justify-center gap-1 self-center text-[11px] text-neutral-400 dark:text-neutral-500">
          <IconLock className="size-3" />
          Secure checkout · cancel anytime
        </span>
      </div>
    </div>
  );
}

/** The mobile artboard, cut off at the right edge so the canvas reads as larger than the window. */
function MobileArtboard() {
  return (
    <div aria-hidden className="absolute top-1/2 -right-24 hidden -translate-y-1/2 flex-col gap-2 xl:flex">
      <span className={cn("text-[11px] text-neutral-400 dark:text-neutral-500", MONO)}>Checkout — Mobile</span>
      <div className="flex h-[380px] w-[190px] flex-col gap-3 rounded-[22px] bg-(--surface) p-4 shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_6%,transparent)]">
        <span className="h-3 w-16 rounded-full bg-(--brand)/15" />
        <span className="h-3 w-28 rounded-full bg-(--ink)/[0.1]" />
        <span className="h-6 w-24 rounded-md bg-(--ink)/[0.05]" />
        <span className="h-5 w-14 rounded-full bg-(--ink)/[0.1]" />
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2 w-32 rounded-full bg-(--ink)/[0.05]" />
        ))}
        <span className="mt-auto h-8 rounded-lg bg-(--ink)/[0.05]" />
        <span className="h-8 rounded-lg bg-(--brand)/70" />
      </div>
    </div>
  );
}

function Swap({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.div
        key={id}
        initial={reduce ? false : { opacity: 0, filter: "blur(2px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, filter: "blur(2px)" }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function InspectorSection({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col border-b border-(--ink)/[0.06] px-4 py-3", className)}>
      <span className={cn("pb-1.5 text-[10.5px] text-neutral-400 dark:text-neutral-500 uppercase", MONO)}>{label}</span>
      {children}
    </div>
  );
}

function Inspector({ id, width, height }: { id: LayerId; width: number; height: number }) {
  const info = LAYERS[id];
  const Icon = KIND_ICON[info.kind];
  const rows = (items: [string, ReactNode][]) =>
    items.map(([k, v], i) => (
      <div key={k} className={cn("flex h-7 items-center justify-between text-[12px]", i > 0 && "border-t border-dashed border-(--ink)/10")}>
        <span className="text-neutral-500 dark:text-neutral-400">{k}</span>
        <span className="flex items-center gap-1.5 font-medium">{v}</span>
      </div>
    ));

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="flex items-center gap-2 border-b border-(--ink)/[0.06] px-4 py-2.5">
        <span className="grid size-5 place-items-center rounded-[5px] bg-(--brand)/10 text-(--brand)">
          <Icon className="size-3.5" />
        </span>
        <Swap id={id} className="text-[13px] font-medium tracking-[-0.01em]">
          {info.name}
        </Swap>
        <span className={cn("ml-auto text-[10.5px] text-neutral-400 dark:text-neutral-500", MONO)}>@acme/ui</span>
      </div>

      <InspectorSection label="Size">
        <div className={cn("flex gap-2 text-[11.5px]", MONO)}>
          {(
            [
              ["W", width],
              ["H", height],
            ] as const
          ).map(([k, v]) => (
            <span key={k} className="flex h-7 flex-1 items-center gap-2 rounded-md bg-(--ink)/[0.035] px-2 tabular-nums">
              <span className="text-neutral-400 dark:text-neutral-500">{k}</span>
              <RollingNumber value={v} />
            </span>
          ))}
        </div>
      </InspectorSection>

      <InspectorSection label="Props">
        <Swap id={id} className="flex flex-col">
          {rows(info.props.map(([k, v]) => [k, <>{v}<IconChevronDown key="c" className="size-3 text-neutral-400 dark:text-neutral-500" /></>]))}
        </Swap>
      </InspectorSection>

      <InspectorSection label="Auto layout">
        <Swap id={id} className={cn("flex flex-col", MONO)}>
          {rows([
            ["direction", <>{info.layout.direction !== "—" && <IconArrowDown key="a" className={cn("size-3 text-neutral-400 dark:text-neutral-500", info.layout.direction === "horizontal" && "-rotate-90")} />}{info.layout.direction}</>],
            ["gap", info.layout.gap],
            ["padding", info.layout.padding],
          ])}
        </Swap>
      </InspectorSection>

      <InspectorSection label="Tokens">
        <Swap id={id} className="flex flex-col">
          {rows(info.tokens.map(([k, token, swatch]) => [k, <><span key="s" className="size-3 rounded-[3px] shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--ink)_10%,transparent)]" style={{ background: swatch }} /><span key="t" className={cn("text-(--brand)", MONO)}>{token}</span></>]))}
        </Swap>
      </InspectorSection>

      <div className="m-2 mt-auto rounded-[10px] bg-(--surface-2) p-3">
        <span className={cn("text-[10.5px] text-neutral-400 dark:text-neutral-500 uppercase", MONO)}>Code</span>
        <Swap id={id}>
          <pre className={cn("mt-1.5 text-[11px] leading-relaxed whitespace-pre-wrap text-neutral-700 dark:text-neutral-300", MONO)}>{info.code}</pre>
        </Swap>
      </div>
    </div>
  );
}
