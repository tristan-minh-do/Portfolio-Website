"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

/**
 * `useReducedMotion`, but false until the component has mounted. The server
 * cannot know the setting, so reading it during the first render makes the
 * server and client HTML differ; after mount the real value takes over.
 */
export function useSafeReducedMotion() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && Boolean(reduce);
}
