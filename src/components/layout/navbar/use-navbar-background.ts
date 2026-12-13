"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useMotionValueEvent, useScroll } from "motion/react";

export function useNavbarBackground() {
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const [showBackground, setShowBackground] = useState(false);

  useEffect(() => {
    const syncBackground = () => setShowBackground(window.scrollY > 100);
    syncBackground();
    const frame = window.requestAnimationFrame(syncBackground);
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  useMotionValueEvent(scrollY, "change", (value) => {
    setShowBackground(value > 100);
  });

  return showBackground;
}
