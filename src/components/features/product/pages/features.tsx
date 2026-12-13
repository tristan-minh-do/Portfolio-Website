"use client";
import { IconArrowRight, IconCheck, IconGitMerge, IconSearch } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode, useId } from "react";
import { cn } from "@/src/lib/utils";

import { LayerSelection, MONO, Section, useLayers, SectionHeader, Selection, useIsDark } from "@/src/components/features/product/ui";
import { productFontMono, productFontSerif } from "@/src/theme";

const _HERO_TOKENS = {
  "--brand": "#1a5cff",
  "--serif": productFontSerif,
  "--mono": productFontMono,
} as const;

const FEATURES = [
  { title: "Components, not copies", body: "Connect your React library once. Drag in the real Button, with its real props, states and edge cases.", art: <PropsArt /> },
  { title: "Tokens all the way down", body: "Pick from your color, spacing and type tokens. There is no hex field, so there is nothing to get wrong.", art: <TokensArt /> },
  { title: "Specs that measure themselves", body: "Hold ⌥ over any layer to see padding and gaps, in the same units your CSS uses.", art: <MeasureArt /> },
  { title: "Every state, already drawn", body: "Marquee reads your props and lays out each variant and state. You see the edge cases before QA does.", art: <StatesArt /> },
  { title: "Breakpoints that reflow", body: "Resize a frame and the layout follows your real CSS. There is no separate mobile file to keep in sync.", art: <ResponsiveArt /> },
  { title: "Branch it like code", body: "Try a direction on a branch, review it, then merge it into main. Every change has a history.", art: <BranchArt /> },
];

export function Features() {
  return (
    <Section id="features" className="flex flex-col gap-14">
      <SectionHeader label="Canvas" title="Stop redrawing what already exists." sub="Your design system is already written in code. Marquee puts that code on the canvas, so the file and the product are the same thing." />
      <div className="grid md:grid-cols-2 xl:grid-cols-3">
        {FEATURES.map((f, i) => (
          <div
            key={f.title}
            className={cn(
              "flex flex-col gap-6 py-8 md:px-8",
              i > 0 && "border-t border-dashed border-(--ink)/10",
              // Two columns on tablets and small laptops: the art needs about 300 px.
              i < 2 ? "md:border-t-0" : "md:border-t",
              i % 2 === 1 ? "md:border-l md:pr-0" : "md:border-l-0 md:pl-0",
              // Three columns from lg.
              i < 3 ? "xl:border-t-0" : "xl:border-t",
              i % 3 === 0 ? "xl:border-l-0 xl:pr-8 xl:pl-0" : i % 3 === 1 ? "xl:border-l xl:px-8" : "xl:border-l xl:pr-0 xl:pl-8",
            )}
          >
            <div className="relative grid h-60 place-items-center overflow-hidden rounded-[14px] bg-(--surface-2) bg-[radial-gradient(circle,color-mix(in_oklab,var(--ink)_7%,transparent)_1px,transparent_1px)] bg-size-[14px_14px] shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--ink)_4%,transparent)]">
              {f.art}
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="type-h3">{f.title}</h3>
              <p className="type-caption">{f.body}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

const PANEL = "rounded-xl bg-(--surface) shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_6%,transparent),0_1px_2px_rgb(0_0_0/0.04),0_8px_20px_-10px_rgb(0_0_0/0.15)]";
const SPRING = { type: "spring", bounce: 0.15, duration: 0.3 } as const;

function Segmented<T extends string>({ options, value, onChange }: { options: readonly T[]; value: T; onChange: (v: T) => void }) {
  const id = useId();
  return (
    <div className="flex min-w-0 rounded-md bg-(--ink)/[0.04] p-0.5">
      {options.map((o) => (
        <button key={o} type="button" onClick={() => onChange(o)} className={cn("relative h-5 flex-auto rounded-[5px] px-1.5 text-[10px] whitespace-nowrap", MONO, value === o ? "text-(--ink)" : "text-neutral-400 dark:text-neutral-500")}>
          {value === o && <motion.span layoutId={id} className="absolute inset-0 rounded-[5px] bg-(--surface) shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_6%,transparent),0_1px_1px_rgb(0_0_0/0.06)]" transition={SPRING} />}
          <span className="relative">{o}</span>
        </button>
      ))}
    </div>
  );
}

function PanelRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[42px_minmax(0,1fr)] items-center gap-2 py-1">
      <span className={cn("text-[10px] text-neutral-400 dark:text-neutral-500", MONO)}>{label}</span>
      {children}
    </div>
  );
}

const VARIANT_STYLE = {
  primary: "bg-[linear-gradient(color-mix(in_oklab,var(--brand)_78%,white),var(--brand))] text-white shadow-[0_0_0_1px_color-mix(in_oklab,var(--brand)_68%,black),inset_0_1px_0_rgb(255_255_255/0.22)]",
  secondary: "bg-(--surface-3) text-(--ink) shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_8%,transparent)]",
  ghost: "bg-transparent text-(--ink)",
} as const;
const SIZE_STYLE = { sm: "h-7 px-2.5 text-[11.5px]", md: "h-8 px-3.5 text-[12.5px]", lg: "h-10 px-4 text-[13.5px]" } as const;
type Variant = keyof typeof VARIANT_STYLE;
type Size = keyof typeof SIZE_STYLE;

/** A props panel driving the real Button: change a prop, the canvas follows. */
function PropsArt() {
  const [variant, setVariant] = useState<Variant>("primary");
  const [size, setSize] = useState<Size>("md");
  const [icon, setIcon] = useState(true);
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="grid h-12 place-items-center">
        <Selection label={`Button / ${variant} / ${size}`} labelPosition="top">
          <span className={cn("flex items-center gap-1.5 rounded-lg font-medium whitespace-nowrap", VARIANT_STYLE[variant], SIZE_STYLE[size])}>
            Get started
            {icon && <IconArrowRight className="size-3.5" />}
          </span>
        </Selection>
      </div>
      <div className={cn(PANEL, "w-[244px] px-2.5 py-1.5")}>
        <PanelRow label="variant">
          <Segmented options={["primary", "secondary", "ghost"] as const} value={variant} onChange={setVariant} />
        </PanelRow>
        <div className="border-t border-dashed border-(--ink)/10" />
        <PanelRow label="size">
          <Segmented options={["sm", "md", "lg"] as const} value={size} onChange={setSize} />
        </PanelRow>
        <div className="border-t border-dashed border-(--ink)/10" />
        <PanelRow label="icon">
          <button
            type="button"
            role="switch"
            aria-checked={icon}
            aria-label="Icon"
            onClick={() => setIcon(!icon)}
            className={cn("flex h-4 w-7 rounded-full p-0.5 transition-colors duration-150", icon ? "justify-end bg-(--brand)" : "justify-start bg-(--ink)/15")}
          >
            <motion.span layout transition={SPRING} className="size-3 rounded-full bg-(--surface) shadow-[0_1px_2px_rgb(0_0_0/0.2)]" />
          </button>
        </PanelRow>
      </div>
    </div>
  );
}

const COLOR_TOKENS = [
  { name: "brand/500", hex: "#1A5CFF" },
  { name: "brand/200", hex: "#C5D4FF" },
  { name: "ink/900", hex: "#1D1D1F" },
  { name: "mint/400", hex: "#5FD3B3" },
  { name: "gray/100", hex: "#F2F2F3" },
];

/** A token picker. Hover a token: the selected layer takes its fill. */
function TokensArt() {
  const [picked, setPicked] = useState(0);
  const id = useId();
  return (
    <div className="flex items-center gap-6">
      <Selection label="fill">
        <span className="flex w-[78px] flex-col gap-1.5 bg-(--surface) p-2">
          <motion.span className="h-10 rounded-[5px]" animate={{ backgroundColor: COLOR_TOKENS[picked].hex }} transition={{ duration: 0.25 }} />
          <span className="h-1.5 w-4/5 rounded-full bg-(--ink)/10" />
          <span className="h-1.5 w-1/2 rounded-full bg-(--ink)/[0.06]" />
        </span>
      </Selection>
      <div className={cn(PANEL, "w-[168px] p-1.5")}>
        <div className={cn("flex h-7 items-center gap-1.5 rounded-md bg-(--ink)/[0.035] px-2 text-[10.5px] text-neutral-500 dark:text-neutral-400", MONO)}>
          <IconSearch className="size-3" />
          color
          <span className="ml-auto rounded-[3px] bg-(--surface) px-1 text-[9px] text-neutral-400 dark:text-neutral-500 shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_8%,transparent)]">⌘K</span>
        </div>
        <div className="flex flex-col pt-1" onPointerLeave={() => setPicked(0)}>
          {COLOR_TOKENS.map((t, i) => (
            <button key={t.name} type="button" onPointerEnter={() => setPicked(i)} onFocus={() => setPicked(i)} className="relative flex h-7 items-center gap-2 rounded-md px-2 text-left">
              {picked === i && <motion.span layoutId={id} className="absolute inset-0 rounded-md bg-(--brand)/[0.08]" transition={SPRING} />}
              <span className="relative size-3 rounded-[3px] shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--ink)_10%,transparent)]" style={{ background: t.hex }} />
              <span className={cn("relative text-[10.5px]", MONO, picked === i ? "text-(--brand)" : "text-neutral-700 dark:text-neutral-300")}>{t.name}</span>
              <span className={cn("relative ml-auto text-[9.5px] text-neutral-400 dark:text-neutral-500", MONO)}>{t.hex.slice(1)}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Measure({ className, label }: { className: string; label: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      className={cn("pointer-events-none absolute grid place-items-center bg-[repeating-linear-gradient(-45deg,color-mix(in_oklab,var(--brand)_22%,transparent)_0_1px,transparent_1px_5px)]", className)}
      variants={{ rest: { opacity: 0 }, measure: { opacity: 1 } }}
      transition={reduce ? { duration: 0 } : { duration: 0.18 }}
    >
      <motion.span
        className={cn("rounded-[3px] bg-(--brand) px-1 text-[9px] leading-[14px] text-white", MONO)}
        variants={{ rest: { scale: 0.6 }, measure: { scale: 1 } }}
        transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0.4, duration: 0.3 }}
      >
        {label}
      </motion.span>
    </motion.span>
  );
}

/** Hover the art (or hold ⌥ in the app): padding and gaps show as hatched redlines. */
function MeasureArt() {
  const reduce = useReducedMotion();
  const edge = useIsDark() ? "rgb(255 255 255 / 0.12)" : "rgb(0 0 0 / 0.1)";
  return (
    <motion.div initial="rest" animate="rest" whileHover="measure" whileFocus="measure" tabIndex={0} className="flex flex-col items-center gap-5 rounded-lg p-2 outline-none">
      <div className={cn(PANEL, "relative flex w-[200px] flex-col gap-3 p-4")}>
        <div className="flex items-center gap-3">
          <span className="size-9 shrink-0 rounded-full bg-[linear-gradient(140deg,color-mix(in_oklab,var(--brand)_28%,white),var(--brand))]" />
          <span className="flex flex-1 flex-col gap-1.5">
            <span className="h-2 w-4/5 rounded-full bg-(--ink)/15" />
            <span className="h-2 w-1/2 rounded-full bg-(--ink)/[0.07]" />
          </span>
        </div>
        <span className="h-7 rounded-md bg-(--surface-3)" />
        <Measure className="inset-x-0 top-0 h-4" label="16" />
        <Measure className="inset-y-0 left-0 w-4" label="16" />
        <Measure className="top-4 left-[52px] h-9 w-3" label="12" />
        <Measure className="inset-x-4 top-[52px] h-3" label="12" />
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-xl"
          variants={{ rest: { boxShadow: "0 0 0 0px color-mix(in oklab, var(--brand) 0%, transparent)" }, measure: { boxShadow: "0 0 0 1.5px var(--brand)" } }}
          transition={reduce ? { duration: 0 } : { duration: 0.15 }}
        />
      </div>
      <div className={cn("flex items-center gap-2 text-[10.5px] text-neutral-400 dark:text-neutral-500", MONO)}>
        <motion.span
          className="grid h-6 min-w-7 place-items-center rounded-md bg-(--surface) px-1.5 text-[12px] text-neutral-600 dark:text-neutral-400"
          variants={{
            rest: { y: 0, boxShadow: `0 0 0 1px ${edge}, 0 2px 0 0 rgb(0 0 0 / 0.08)` },
            measure: { y: 2, boxShadow: "0 0 0 1px color-mix(in oklab, var(--brand) 60%, transparent), 0 0px 0 0 rgb(0 0 0 / 0.08)" },
          }}
          transition={reduce ? { duration: 0 } : { duration: 0.12 }}
        >
          ⌥
        </motion.span>
        hold to measure
      </div>
    </motion.div>
  );
}

const STATE_COLS = ["default", "hover", "pressed", "disabled"] as const;
const STATE_ROWS = ["primary", "secondary"] as const;
const STATE_STYLE: Record<(typeof STATE_ROWS)[number], Record<(typeof STATE_COLS)[number], string>> = {
  primary: {
    default: "bg-[linear-gradient(color-mix(in_oklab,var(--brand)_78%,white),var(--brand))] text-white shadow-[0_0_0_1px_color-mix(in_oklab,var(--brand)_68%,black),inset_0_1px_0_rgb(255_255_255/0.22)]",
    hover: "bg-[linear-gradient(color-mix(in_oklab,var(--brand)_70%,white),color-mix(in_oklab,var(--brand)_92%,white))] text-white shadow-[0_0_0_1px_color-mix(in_oklab,var(--brand)_68%,black),inset_0_1px_0_rgb(255_255_255/0.28)]",
    pressed: "bg-[color-mix(in_oklab,var(--brand)_72%,black)] text-white shadow-[0_0_0_1px_color-mix(in_oklab,var(--brand)_68%,black),inset_0_2px_3px_rgb(0_0_0/0.2)]",
    disabled: "bg-(--brand) text-white opacity-40",
  },
  secondary: {
    default: "bg-(--surface) text-(--ink) shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_10%,transparent),0_1px_1px_rgb(0_0_0/0.04)]",
    hover: "bg-(--ink)/[0.06] text-(--ink) shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_12%,transparent),0_1px_1px_rgb(0_0_0/0.04)]",
    pressed: "bg-(--ink)/[0.1] text-(--ink) shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_12%,transparent),inset_0_1px_2px_rgb(0_0_0/0.1)]",
    disabled: "bg-(--surface) text-(--ink) opacity-40 shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_10%,transparent)]",
  },
};

/** The variant × state matrix Marquee lays out from the props. Hover a cell to select it. */
function StatesArt() {
  const { root, active, select, layer } = useLayers<string>("primary/hover");
  return (
    <div className={cn(PANEL, "p-3")}>
      <div className={cn("flex items-center justify-between pb-2 text-[10px] text-neutral-400 dark:text-neutral-500", MONO)}>
        <span className="text-neutral-600 dark:text-neutral-400">Button</span>
        <span>2 × 4 · auto</span>
      </div>
      <div ref={root} onPointerLeave={() => select("primary/hover")} className="relative grid grid-cols-4 gap-x-2 gap-y-2.5 rounded-lg bg-(--surface-2) p-3">
        {STATE_COLS.map((c) => (
          <span key={c} className={cn("text-center text-[9px] text-neutral-400 dark:text-neutral-500", MONO)}>
            {c}
          </span>
        ))}
        {STATE_ROWS.map((r) =>
          STATE_COLS.map((c) => (
            <span key={`${r}/${c}`} className="flex justify-center">
              <span {...layer(`${r}/${c}`)} className={cn("flex h-6 items-center rounded-md px-2.5 text-[10.5px] font-medium", STATE_STYLE[r][c])}>
                Save
              </span>
            </span>
          )),
        )}
        <LayerSelection active={active} pad={{ x: 3, y: 3 }} tag={(id) => id} />
      </div>
    </div>
  );
}

const BREAKPOINTS = { mobile: { width: 104, cols: 1 }, tablet: { width: 172, cols: 2 }, desktop: { width: 248, cols: 3 } } as const;
type Breakpoint = keyof typeof BREAKPOINTS;

/** One frame, three widths. The cards reflow like the real grid would. */
function ResponsiveArt() {
  const [bp, setBp] = useState<Breakpoint>("desktop");
  const { width, cols } = BREAKPOINTS[bp];
  const reduce = useReducedMotion();
  const layout = reduce ? { duration: 0 } : { type: "spring", bounce: 0.12, duration: 0.45 } as const;
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex h-[150px] items-center">
        <motion.div layout transition={layout} style={{ width }} className={cn(PANEL, "relative rounded-[10px] p-2")}>
          <motion.span layout="position" transition={layout} className={cn("absolute -top-5 left-0 text-[9.5px] whitespace-nowrap text-neutral-400 dark:text-neutral-500", MONO)}>
            {bp} · {width * 4}
          </motion.span>
          <motion.span layout="position" transition={layout} className="mb-2 block h-1.5 w-10 rounded-full bg-(--ink)/15" />
          <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
            {[0, 1, 2].map((i) => (
              <motion.span key={i} layout transition={layout} className="flex h-9 flex-col gap-1 rounded-[5px] bg-(--surface-3) p-1.5">
                <span className="h-1 w-3/5 rounded-full bg-(--brand)/40" />
                <span className="h-1 w-2/5 rounded-full bg-(--ink)/10" />
              </motion.span>
            ))}
          </div>
          <span className="absolute top-1/2 -right-[5px] h-6 w-[5px] -translate-y-1/2 rounded-full bg-(--surface) shadow-[0_0_0_1px_var(--brand)]" />
        </motion.div>
      </div>
      <div className="w-[200px]">
        <Segmented options={["mobile", "tablet", "desktop"] as const} value={bp} onChange={setBp} />
      </div>
    </div>
  );
}

/** A branch off main, three commits, merged back. Draws in once when it scrolls into view. */
function BranchArt() {
  const reduce = useReducedMotion();
  const draw = reduce ? { duration: 0 } : { duration: 1.1, ease: [0.65, 0, 0.35, 1] as const, delay: 0.2 };
  const pop = (delay: number) => (reduce ? { duration: 0 } : { type: "spring" as const, bounce: 0.5, duration: 0.4, delay });
  const commits = [
    { x: 104, a: "https://assets.aceternity.com/avatars/1.webp" },
    { x: 136, a: "https://assets.aceternity.com/avatars/2.webp" },
    { x: 168, a: "https://assets.aceternity.com/avatars/realistic-4.webp" },
  ];
  return (
    <div className="relative h-[140px] w-[264px]">
      <svg viewBox="0 0 264 140" className="absolute inset-0 size-full" fill="none" aria-hidden>
        <path d="M8 96H256" className="stroke-(--ink)/20" strokeWidth="2" strokeLinecap="round" />
        <motion.path
          d="M56 96C76 96 72 48 96 48H176C200 48 196 96 216 96"
          stroke="var(--brand)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: reduce ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={draw}
        />
        {[28, 56, 236].map((x) => (
          <circle key={x} cx={x} cy="96" r="4" className="fill-(--surface) stroke-neutral-400 dark:stroke-neutral-500" strokeWidth="2" />
        ))}
      </svg>
      {commits.map((c, i) => (
        <motion.img
          key={c.x}
          src={c.a}
          alt=""
          width={20}
          height={20}
          className="absolute size-5 -translate-x-1/2 -translate-y-1/2 rounded-full object-cover shadow-[0_0_0_2px_var(--surface),0_0_0_3.5px_var(--brand)]"
          style={{ left: c.x, top: 48 }}
          initial={{ scale: reduce ? 1 : 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={pop(0.55 + i * 0.12)}
        />
      ))}
      <motion.span
        className="absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-(--brand) text-white shadow-[0_0_0_3px_color-mix(in_oklab,var(--brand)_18%,transparent)]"
        style={{ left: 216, top: 96 }}
        initial={{ scale: reduce ? 1 : 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={pop(1.2)}
      >
        <IconGitMerge className="size-3.5" />
      </motion.span>
      <span className={cn("absolute top-[18px] left-[96px] rounded-[4px] bg-(--brand) px-1.5 py-px text-[9.5px] text-white", MONO)}>pricing-v2</span>
      <span className={cn("absolute top-[106px] left-[8px] text-[9.5px] text-neutral-400 dark:text-neutral-500", MONO)}>main</span>
      <motion.span
        className={cn("absolute top-[114px] left-[216px] flex -translate-x-1/2 items-center gap-1 rounded-full bg-(--surface) px-2 py-0.5 text-[9.5px] whitespace-nowrap text-neutral-600 dark:text-neutral-400 shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_8%,transparent)]", MONO)}
        initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : -4 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={reduce ? { duration: 0 } : { duration: 0.3, delay: 1.35 }}
      >
        <IconCheck className="size-3 text-(--brand)" stroke={2.5} />
        merged #482
      </motion.span>
    </div>
  );
}
