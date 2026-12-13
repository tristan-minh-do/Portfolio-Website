"use client";
import { cn } from "@/src/lib/utils";
import { useMotionValue, motion, useMotionTemplate } from "motion/react";
import React, { useLayoutEffect, useRef, useState } from "react";

export const HeroHighlight = ({
  children,
  className,
  containerClassName,
}: {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // SVG patterns for different states and themes
  const dotPatterns = {
    light: {
      default: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16' fill='none'%3E%3Ccircle fill='%23d4d4d4' id='pattern-circle' cx='10' cy='10' r='2.5'%3E%3C/circle%3E%3C/svg%3E")`,
      hover: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16' fill='none'%3E%3Ccircle fill='%236366f1' id='pattern-circle' cx='10' cy='10' r='2.5'%3E%3C/circle%3E%3C/svg%3E")`,
    },
    dark: {
      default: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16' fill='none'%3E%3Ccircle fill='%23404040' id='pattern-circle' cx='10' cy='10' r='2.5'%3E%3C/circle%3E%3C/svg%3E")`,
      hover: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16' fill='none'%3E%3Ccircle fill='%238183f4' id='pattern-circle' cx='10' cy='10' r='2.5'%3E%3C/circle%3E%3C/svg%3E")`,
    },
  };

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent<HTMLDivElement>) {
    if (!currentTarget) return;
    const { left, top } = currentTarget.getBoundingClientRect();

    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }
  return (
    <div
      className={cn(
        "group relative flex h-[40rem] w-full items-center justify-center bg-white dark:bg-black",
        containerClassName,
      )}
      onMouseMove={handleMouseMove}
    >
      <div
        className="pointer-events-none absolute inset-0 dark:hidden"
        style={{
          backgroundImage: dotPatterns.light.default,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{
          backgroundImage: dotPatterns.dark.default,
        }}
      />
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 dark:hidden"
        style={{
          backgroundImage: dotPatterns.light.hover,
          WebkitMaskImage: useMotionTemplate`
            radial-gradient(
              200px circle at ${mouseX}px ${mouseY}px,
              black 0%,
              transparent 100%
            )
          `,
          maskImage: useMotionTemplate`
            radial-gradient(
              200px circle at ${mouseX}px ${mouseY}px,
              black 0%,
              transparent 100%
            )
          `,
        }}
      />
      <motion.div
        className="pointer-events-none absolute inset-0 hidden opacity-0 transition duration-300 group-hover:opacity-100 dark:block"
        style={{
          backgroundImage: dotPatterns.dark.hover,
          WebkitMaskImage: useMotionTemplate`
            radial-gradient(
              200px circle at ${mouseX}px ${mouseY}px,
              black 0%,
              transparent 100%
            )
          `,
          maskImage: useMotionTemplate`
            radial-gradient(
              200px circle at ${mouseX}px ${mouseY}px,
              black 0%,
              transparent 100%
            )
          `,
        }}
      />

      <div className={cn("relative z-20", className)}>{children}</div>
    </div>
  );
};

const SWEEP = 2;
const SWEEP_DELAY = 0.5;

function highlightText(children: React.ReactNode): string | null {
  if (typeof children === "string") return children;
  if (Array.isArray(children) && children.every((child) => typeof child === "string")) {
    return children.join("");
  }
  return null;
}

function textNodes(node: Node): Text[] {
  return [...node.childNodes].flatMap((child) => {
    if (child.nodeType === Node.TEXT_NODE && child.textContent) return [child as Text];
    if (child.nodeType === Node.ELEMENT_NODE) return textNodes(child);
    return [];
  });
}

/** Group laid-out text into the lines the browser actually wrapped. */
function visualLines(root: HTMLElement) {
  const range = document.createRange();
  const lines: string[] = [];
  let current = "";
  let lastTop: number | null = null;

  for (const textNode of textNodes(root)) {
    const text = textNode.textContent ?? "";
    for (let index = 0; index < text.length; index++) {
      range.setStart(textNode, index);
      range.setEnd(textNode, index + 1);
      const top: number | null = range.getClientRects()[0]?.top ?? lastTop;
      if (lastTop !== null && top !== null && top - lastTop > 1) {
        lines.push(current);
        current = "";
      }
      current += text[index];
      if (top !== null) lastTop = top;
    }
  }
  if (current) lines.push(current);
  return lines.map((line, index) => (index === 0 ? line.trimEnd() : line.trim()));
}

export const Highlight = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const text = highlightText(children);
  const ref = useRef<HTMLSpanElement>(null);
  const widthRef = useRef(0);
  const [lines, setLines] = useState<string[] | null>(null);
  const highlightClass = cn(
    "relative inline rounded-lg bg-gradient-to-r from-indigo-300 to-purple-300 px-1 -mx-1 pb-1 box-decoration-clone dark:from-indigo-500 dark:to-purple-500",
    className,
  );

  useLayoutEffect(() => {
    if (text === null) return;
    const node = ref.current;
    const parent = node?.parentElement;
    if (!node || !parent) return;
    let cancelled = false;

    const measure = () => {
      if (cancelled) return;
      const painted = [...node.querySelectorAll("span")].filter((span) =>
        getComputedStyle(span).backgroundImage.includes("gradient"),
      );
      // Already one span per row. Measuring again would restart the sweep.
      if (painted.length !== 1) return;
      const next = visualLines(painted[0]).filter(Boolean);
      if (next.length < 2) return;
      widthRef.current = parent.clientWidth;
      setLines((prev) =>
        prev && prev.length === next.length && prev.every((line, index) => line === next[index])
          ? prev
          : next,
      );
    };

    measure();
    document.fonts?.ready.then(measure);

    const observer = new ResizeObserver(() => {
      if (parent.clientWidth === widthRef.current) {
        measure();
        return;
      }
      widthRef.current = parent.clientWidth;
      setLines(null);
    });
    observer.observe(parent);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [text, lines]);

  const rows = text !== null && lines && lines.length > 0 ? lines : null;
  const each = rows ? SWEEP / rows.length : SWEEP;

  if (!rows) {
    return (
      <span ref={text !== null ? ref : undefined} className="inline">
        <motion.span
          initial={{ backgroundSize: "0% 100%" }}
          animate={{ backgroundSize: "100% 100%" }}
          transition={{ duration: SWEEP, ease: "linear", delay: SWEEP_DELAY }}
          style={{ backgroundRepeat: "no-repeat", backgroundPosition: "left center" }}
          className={highlightClass}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <span ref={ref} className="inline">
      {rows.map((line, index) => (
        <React.Fragment key={`${line}-${index}`}>
          {index > 0 ? " " : null}
          <motion.span
            initial={{ backgroundSize: "0% 100%" }}
            animate={{ backgroundSize: "100% 100%" }}
            transition={{
              duration: each,
              ease: "linear",
              delay: SWEEP_DELAY + index * each,
            }}
            style={{ backgroundRepeat: "no-repeat", backgroundPosition: "left center" }}
            className={highlightClass}
          >
            {line}
          </motion.span>
        </React.Fragment>
      ))}
    </span>
  );
};
