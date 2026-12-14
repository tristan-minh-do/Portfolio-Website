"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { cn } from "@/src/lib/utils";
import { citedEaseOut as EASE } from "@/src/theme";

const DEFAULT_STATUS = ["Preparing page", "Gathering content", "Almost ready"] as const;
const API_SHOW_DELAY_MS = 120;
const MIN_VISIBLE_MS = 480;
const LIGHT_IDLE_TIMEOUT_MS = 900;
const HEAVY_IDLE_TIMEOUT_MS = 5000;
const HEAVY_MAX_WAIT_MS = 20000;

const ROUTE_EVENT_PENDING = "page-loader:route-pending";
const ROUTE_EVENT_READY = "page-loader:route-ready";
const HEAVY_EVENT_READY = "page-loader:heavy-ready";

/** Slow client destinations — keep the loader up until `RouteReady` fires. */
export const HEAVY_ROUTE_PREFIXES = [
  "/projects/productDes/pulse",
  "/projects/productDes/rollWell",
  "/projects/productDes/urborist",
  "/projects/devAI",
  "/projects/webDev",
] as const;

export function isHeavyRoute(pathname: string) {
  return HEAVY_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

type PageLoaderApi = {
  pending: boolean;
  start: (label?: string) => void;
  stop: () => void;
  withLoader: <T>(work: Promise<T> | (() => Promise<T>), label?: string) => Promise<T>;
};

const PageLoaderContext = createContext<PageLoaderApi | null>(null);

let heavyReadyFlag = false;

function markHeavyReady() {
  heavyReadyFlag = true;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(HEAVY_EVENT_READY));
  }
}

function resetHeavyReady() {
  heavyReadyFlag = false;
}

function LoaderMark({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div className={cn("relative size-14", className)}>
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-full border border-foreground/10"
        animate={reduce ? undefined : { scale: [1, 1.18, 1], opacity: [0.45, 0.12, 0.45] }}
        transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity }}
      />
      <motion.span
        aria-hidden
        className="absolute inset-[3px] rounded-full border border-transparent border-t-foreground/55 border-r-foreground/15"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 1.1, ease: "linear", repeat: Infinity }}
      />
      <span className="absolute inset-0 m-auto size-5 rounded-[0.35rem] rounded-br-lg rounded-tl-lg bg-foreground" />
    </div>
  );
}

function LoaderStatus({ label }: { label?: string | null }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const text = label?.trim() || DEFAULT_STATUS[index];

  useEffect(() => {
    if (reduce || label?.trim()) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % DEFAULT_STATUS.length);
    }, 1400);
    return () => window.clearInterval(id);
  }, [label, reduce]);

  return (
    <div className="relative h-5 w-52 overflow-hidden text-center">
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={text}
          initial={reduce ? false : { opacity: 0, y: 6, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reduce ? undefined : { opacity: 0, y: -6, filter: "blur(4px)" }}
          transition={{ duration: 0.35, ease: EASE }}
          className="type-caption absolute inset-x-0"
        >
          {text}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function PageLoaderFrame({
  className,
  label,
}: {
  className?: string;
  label?: string | null;
}) {
  const reduce = useReducedMotion();

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={label?.trim() || "Loading"}
      className={cn(
        "flex size-full items-center justify-center overflow-hidden bg-background/78 backdrop-blur-2xl",
        className,
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_42%,color-mix(in_oklab,var(--foreground)_8%,transparent),transparent_70%)]"
        animate={reduce ? undefined : { opacity: [0.55, 0.9, 0.55] }}
        transition={{ duration: 3.2, ease: "easeInOut", repeat: Infinity }}
      />
      <div className="relative flex flex-col items-center gap-5">
        <LoaderMark />
        <LoaderStatus label={label} />
      </div>
    </div>
  );
}

/** Instant Suspense fallback for `loading.tsx` — keeps the shared overlay alive. */
export function PageLoader() {
  useEffect(() => {
    window.dispatchEvent(new Event(ROUTE_EVENT_PENDING));
    return () => {
      window.dispatchEvent(new Event(ROUTE_EVENT_READY));
    };
  }, []);

  return null;
}

/**
 * Mount on heavy pages. Signals the shared loader that the destination
 * has painted and the main thread is idle enough to reveal content.
 */
export function RouteReady() {
  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      await waitForPaint();
      if (cancelled) return;
      if (document.fonts?.ready) {
        try {
          await document.fonts.ready;
        } catch {
          /* ignore */
        }
      }
      if (cancelled) return;
      await waitForIdle(HEAVY_IDLE_TIMEOUT_MS);
      if (cancelled) return;
      await waitForPaint();
      if (cancelled) return;
      markHeavyReady();
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}

function isInternalNavClick(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0) return false;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;

  const anchor = (event.target as Element | null)?.closest("a");
  if (!(anchor instanceof HTMLAnchorElement)) return false;
  if (anchor.target && anchor.target !== "_self") return false;
  if (anchor.hasAttribute("download")) return false;

  const href = anchor.getAttribute("href");
  if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return false;
  }

  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return false;
  }

  if (url.origin !== window.location.origin) return false;
  if (`${url.pathname}${url.search}` === `${window.location.pathname}${window.location.search}`) {
    return false;
  }

  return url;
}

function waitForPaint() {
  return new Promise<void>((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => resolve());
    });
  });
}

function waitForIdle(timeout: number) {
  return new Promise<void>((resolve) => {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(() => resolve(), { timeout });
      return;
    }
    window.setTimeout(resolve, Math.min(timeout, 900));
  });
}

function waitForHeavyReadySignal(timeout = HEAVY_MAX_WAIT_MS) {
  if (heavyReadyFlag) return Promise.resolve();

  return new Promise<void>((resolve) => {
    const onReady = () => {
      cleanup();
      resolve();
    };
    const timer = window.setTimeout(() => {
      cleanup();
      resolve();
    }, timeout);
    const cleanup = () => {
      window.removeEventListener(HEAVY_EVENT_READY, onReady);
      window.clearTimeout(timer);
    };
    window.addEventListener(HEAVY_EVENT_READY, onReady);
    if (heavyReadyFlag) {
      cleanup();
      resolve();
    }
  });
}

export function PageLoaderProvider({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <PageLoaderProviderInner>{children}</PageLoaderProviderInner>
    </Suspense>
  );
}

function PageLoaderProviderInner({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const showTimer = useRef<number | null>(null);
  const hideTimer = useRef<number | null>(null);
  const settleToken = useRef(0);
  const shownAt = useRef(0);
  const visibleRef = useRef(false);
  const apiCountRef = useRef(0);
  const routeNavRef = useRef(false);
  const heavyNavRef = useRef(false);
  const targetPathRef = useRef<string | null>(null);
  const routeSuspenseRef = useRef(0);
  const labelRef = useRef<string | null>(null);

  const clearTimers = useCallback(() => {
    if (showTimer.current !== null) {
      window.clearTimeout(showTimer.current);
      showTimer.current = null;
    }
    if (hideTimer.current !== null) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  }, []);

  const showNow = useCallback((nextLabel?: string | null) => {
    if (nextLabel?.trim()) labelRef.current = nextLabel.trim();
    shownAt.current = Date.now();
    visibleRef.current = true;
    setLabel(labelRef.current);
    setVisible(true);
  }, []);

  const hideSoon = useCallback(() => {
    clearTimers();
    if (!visibleRef.current) {
      setVisible(false);
      setLabel(null);
      labelRef.current = null;
      return;
    }
    const elapsed = Date.now() - shownAt.current;
    const wait = Math.max(0, MIN_VISIBLE_MS - elapsed);
    hideTimer.current = window.setTimeout(() => {
      if (apiCountRef.current > 0 || routeNavRef.current || routeSuspenseRef.current > 0) return;
      visibleRef.current = false;
      setVisible(false);
      setLabel(null);
      labelRef.current = null;
    }, wait);
  }, [clearTimers]);

  const syncFromLocks = useCallback(() => {
    const busy = apiCountRef.current > 0 || routeNavRef.current || routeSuspenseRef.current > 0;
    if (busy) {
      clearTimers();
      if (apiCountRef.current > 0 && !visibleRef.current && !routeNavRef.current) {
        showTimer.current = window.setTimeout(() => {
          if (apiCountRef.current <= 0 && !routeNavRef.current) return;
          showNow(labelRef.current);
        }, API_SHOW_DELAY_MS);
        return;
      }
      showNow(labelRef.current);
      return;
    }
    hideSoon();
  }, [clearTimers, hideSoon, showNow]);

  const start = useCallback(
    (nextLabel?: string) => {
      apiCountRef.current += 1;
      if (nextLabel?.trim()) labelRef.current = nextLabel.trim();
      syncFromLocks();
    },
    [syncFromLocks],
  );

  const stop = useCallback(() => {
    apiCountRef.current = Math.max(0, apiCountRef.current - 1);
    syncFromLocks();
  }, [syncFromLocks]);

  const withLoader = useCallback(
    async <T,>(work: Promise<T> | (() => Promise<T>), nextLabel?: string) => {
      start(nextLabel);
      try {
        return await (typeof work === "function" ? work() : work);
      } finally {
        stop();
      }
    },
    [start, stop],
  );

  const beginRouteNav = useCallback(
    (nextPath: string) => {
      const heavy = isHeavyRoute(nextPath);
      resetHeavyReady();
      routeNavRef.current = true;
      heavyNavRef.current = heavy;
      targetPathRef.current = nextPath;
      labelRef.current = heavy ? "Loading project" : "Loading page";
      showNow(labelRef.current);
    },
    [showNow],
  );

  const finishRouteNav = useCallback(async () => {
    const token = ++settleToken.current;
    const heavy = heavyNavRef.current;

    await waitForPaint();
    if (token !== settleToken.current) return;

    // Stay while Next.js `loading.tsx` Suspense fallback is mounted.
    const suspenseStarted = Date.now();
    while (routeSuspenseRef.current > 0 && Date.now() - suspenseStarted < HEAVY_MAX_WAIT_MS) {
      if (token !== settleToken.current) return;
      await new Promise((r) => window.setTimeout(r, 80));
    }
    if (token !== settleToken.current) return;

    if (heavy) {
      // Wait until the destination page mounts `RouteReady` and finishes painting.
      await waitForHeavyReadySignal(HEAVY_MAX_WAIT_MS);
      if (token !== settleToken.current) return;
      await waitForPaint();
    } else {
      await waitForIdle(LIGHT_IDLE_TIMEOUT_MS);
      if (token !== settleToken.current) return;
      await waitForPaint();
    }

    if (token !== settleToken.current) return;
    routeNavRef.current = false;
    heavyNavRef.current = false;
    targetPathRef.current = null;
    syncFromLocks();
  }, [syncFromLocks]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const url = isInternalNavClick(event);
      if (!url) return;
      // Always cover heavy destinations; light routes get a short transition too.
      beginRouteNav(url.pathname);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [beginRouteNav]);

  useEffect(() => {
    const onPending = () => {
      routeSuspenseRef.current += 1;
      labelRef.current = labelRef.current || "Loading page";
      showNow(labelRef.current);
    };
    const onReady = () => {
      routeSuspenseRef.current = Math.max(0, routeSuspenseRef.current - 1);
    };
    window.addEventListener(ROUTE_EVENT_PENDING, onPending);
    window.addEventListener(ROUTE_EVENT_READY, onReady);
    return () => {
      window.removeEventListener(ROUTE_EVENT_PENDING, onPending);
      window.removeEventListener(ROUTE_EVENT_READY, onReady);
    };
  }, [showNow]);

  useEffect(() => {
    if (!routeNavRef.current) return;
    // Only settle once we've reached the clicked destination (or any new path).
    void finishRouteNav();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, searchParams]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const api = useMemo<PageLoaderApi>(
    () => ({
      pending: visible,
      start,
      stop,
      withLoader,
    }),
    [visible, start, stop, withLoader],
  );

  return (
    <PageLoaderContext.Provider value={api}>
      {children}
      <AnimatePresence>
        {visible ? (
          <motion.div
            key="route-loader"
            className="fixed inset-0 z-[200]"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.38, ease: EASE }}
          >
            <PageLoaderFrame label={label} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </PageLoaderContext.Provider>
  );
}

export function usePageLoader() {
  const ctx = useContext(PageLoaderContext);
  if (!ctx) {
    throw new Error("usePageLoader must be used within PageLoaderProvider");
  }
  return ctx;
}

/** @deprecated Use `PageLoaderProvider`. */
export const NavigationLoader = PageLoaderProvider;
