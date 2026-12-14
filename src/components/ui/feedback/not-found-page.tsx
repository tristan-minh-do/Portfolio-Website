"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { PageHeader } from "@/src/components/ui/primitives/page-header";
import { BackgroundRippleEffect } from "@/src/components/ui/effects/background-ripple-effect";
import NoiseBackgroundDemo from "@/src/components/ui/effects/noise-background";
import { Spotlight } from "@/src/components/ui/effects/spotlight-new";
import { citedEaseOut as EASE } from "@/src/theme";

export function NotFoundPage() {
  const reduce = useReducedMotion();
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <main className="fixed inset-0 flex h-dvh min-h-dvh w-full items-center justify-center overflow-hidden bg-background-dark px-6 text-white scheme-only-dark">
      {/* Local `.dark` so ripple cells use dark chrome even if site theme is light. */}
      <div className="dark pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="pointer-events-auto absolute inset-0">
          {!reduce && (
            <BackgroundRippleEffect fillContainer cellSize={56} />
          )}
        </div>
      </div>

      {!reduce && (
        <div className="pointer-events-none absolute inset-0 z-[1] opacity-50">
          <Spotlight
            width={compact ? 300 : 720}
            height={compact ? 680 : 1600}
            smallWidth={compact ? 110 : 280}
            xOffset={compact ? 40 : 140}
            translateY={compact ? -160 : -350}
          />
        </div>
      )}

      <PageHeader className="pointer-events-none top-auto bottom-[40%] left-1/2 z-20 w-max -translate-x-1/2 overflow-visible text-[clamp(10rem,52vw,20rem)] leading-none from-neutral-700 to-background-dark opacity-100 md:top-auto md:bottom-[40%] md:text-[clamp(14rem,36vw,22rem)] lg:top-auto lg:bottom-[40%] lg:text-[22rem] to-transparent from-20% to-80%">
        404
      </PageHeader>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.55, ease: EASE }}
        className="pointer-events-none relative z-50 flex max-w-xl flex-col items-center text-center"
      >
        <p className="type-subcaption mb-5">Error 404</p>
        <h1 className="type-h2 text-white">Page not found</h1>
        <p className="type-p mt-4 max-w-[36ch] text-pretty text-white/65">
          That route doesn&apos;t exist, or it moved. Head back home and keep
          going.
        </p>
        <div className="pointer-events-auto mt-8">
          <NoiseBackgroundDemo
            href="/"
            tone="dark"
            label="Back home →"
            aria-label="Back home"
          />
        </div>
      </motion.div>
    </main>
  );
}
