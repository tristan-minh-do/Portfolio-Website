"use client";

import { IconMenu2, IconX } from "@tabler/icons-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/src/lib/utils";
import { useSafeReducedMotion } from "@/src/components/ai-visibility-landing-page/faux";
import { EASE_OUT, FOCUS, PillButton, Wordmark } from "@/src/components/ai-visibility-landing-page/ui";

const LINKS = [
  { label: "Product", href: "#product" },
  { label: "Customers", href: "#customers" },
  { label: "Pricing", href: "#pricing" },
];

/**
 * At the top the nav is a plain transparent bar. Once the page scrolls it
 * becomes a floating pill: it drops 12px, narrows to 960px, rounds fully
 * and takes a frosted white fill with a hairline and a soft shadow. All of
 * it moves on one spring, so the bar reads as one object changing shape.
 * The CTA pill opens inside it at the same moment.
 */
const BAR = {
  y: 0,
  maxWidth: 1200,
  height: 56,
  paddingLeft: 24,
  paddingRight: 24,
  borderRadius: 0,
};
const PILL = {
  y: 12,
  maxWidth: 960,
  height: 52,
  paddingLeft: 20,
  paddingRight: 10,
  borderRadius: 999,
};

/** The pill's fill and edge are theme colors, so they sit in classes (with a CSS fade) beside Motion's geometry. */
const PILL_SURFACE =
  "bg-white/82 shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_10px_30px_-14px_rgb(0_0_0/0.22)] dark:bg-[#161616]/82 dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]";

export function Navbar() {
  const reduce = useSafeReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const ctaInnerRef = useRef<HTMLDivElement>(null);
  const [ctaWidth, setCtaWidth] = useState(0);

  useEffect(() => {
    const inner = ctaInnerRef.current;
    if (!inner) return;
    setCtaWidth(inner.offsetWidth);
    const observer = new ResizeObserver(() => setCtaWidth(inner.offsetWidth));
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 4));
  const showCta = scrolled;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[100] px-3">
      <motion.nav
        aria-label="Main"
        initial={false}
        animate={scrolled ? PILL : BAR}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 36, mass: 0.8 }}
        className={cn(
          "pointer-events-auto mx-auto flex items-center gap-6 transition-[background-color,box-shadow] duration-300",
          scrolled || menuOpen ? cn(PILL_SURFACE, "backdrop-blur-md") : "bg-transparent",
        )}
      >
        <a href="#top" aria-label="Cited home" className={cn("-mx-1 rounded-md px-1", FOCUS)}>
          <Wordmark />
        </a>
        <ul className="hidden items-center gap-1 sm:flex">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={cn(
                  "rounded-full px-2.5 py-1.5 text-sm font-medium text-(--ink) transition-colors duration-150 hover:bg-(--panel)",
                  FOCUS,
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center">
          <a
            href="#login"
            className={cn(
              "rounded-full px-2.5 py-1.5 text-sm font-medium text-(--ink) transition-colors duration-150 hover:bg-(--panel)",
              FOCUS,
            )}
          >
            Log in
          </a>
          {/* The slot opens to the pill's measured width in px (never "auto",
              which snaps when it lands), so Log in slides left at one speed.
              The pill fades and scales on its own layer, inside the slot. */}
          <motion.div
            initial={false}
            animate={{ width: showCta ? ctaWidth + 4 : 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.4, ease: EASE_OUT }}
            className="-my-2 -mr-1 overflow-hidden py-2 pr-1"
            inert={!showCta}
          >
            <div ref={ctaInnerRef} className="w-max pl-2">
              <motion.div
                initial={false}
                animate={showCta ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
                transition={
                  reduce ? { duration: 0 } : { duration: 0.3, ease: EASE_OUT, delay: showCta ? 0.08 : 0 }
                }
                className="origin-left"
              >
                <PillButton href="#start" size="sm">
                  Start for free
                </PillButton>
              </motion.div>
            </div>
          </motion.div>
          {/* Phones: the section links move into a menu */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className={cn(
              "relative ml-1 grid size-9 place-items-center rounded-full text-(--ink) transition-colors duration-150 hover:bg-(--panel) sm:hidden",
              FOCUS,
            )}
          >
            <span aria-hidden className="absolute top-1/2 left-1/2 size-12 -translate-1/2" />
            {menuOpen ? <IconX className="size-5" stroke={1.75} /> : <IconMenu2 className="size-5" stroke={1.75} />}
          </button>
        </div>
      </motion.nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -6, transition: { duration: 0.15 } }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="pointer-events-auto mx-auto mt-5 max-w-[960px] origin-top rounded-[24px] bg-(--card) p-2 shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_18px_40px_-18px_rgb(0_0_0/0.3)] sm:hidden dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]"
          >
            <ul>
              {LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex h-12 items-center rounded-2xl px-4 text-base font-medium text-(--ink) transition-colors duration-150 hover:bg-(--panel)",
                      FOCUS,
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
