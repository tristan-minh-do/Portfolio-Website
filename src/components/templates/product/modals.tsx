"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { IconBrandGithub, IconCheck, IconLoader2, IconMail, IconX } from "@tabler/icons-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { createContext, useContext, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { cn } from "@/src/lib/utils";
import { MarqueeMark } from "@/src/components/templates/product/mark";
import { buttonClass, MONO, THEME, TOKENS } from "@/src/components/templates/product/ui";

/*
 * The page's two modals: sign-up / sign-in (email code, after the vibrant.design
 * sign-up dialog) and the product tour video. Radix Dialog gives focus trap,
 * Esc, scroll lock and outside click; Motion does enter and exit.
 */

type AuthMode = "signup" | "signin";
type Modals = { openAuth: (mode?: AuthMode) => void; openTour: () => void };

const ModalsContext = createContext<Modals>({ openAuth: () => {}, openTour: () => {} });
export const useModals = () => useContext(ModalsContext);

export function ModalsProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthMode | null>(null);
  const [tour, setTour] = useState(false);
  const value = useMemo<Modals>(() => ({ openAuth: (mode = "signup") => setAuth(mode), openTour: () => setTour(true) }), []);

  return (
    <ModalsContext.Provider value={value}>
      {children}
      <Modal open={auth !== null} onOpenChange={(open) => !open && setAuth(null)} title={auth === "signin" ? "Sign in" : "Sign up"} className="max-w-md">
        <AuthBody initialMode={auth ?? "signup"} onDone={() => setAuth(null)} />
      </Modal>
      <Modal open={tour} onOpenChange={setTour} title="Marquee in 2 minutes" className="max-w-4xl">
        <TourBody />
      </Modal>
    </ModalsContext.Provider>
  );
}

function Modal({ open, onOpenChange, title, className, children }: { open: boolean; onOpenChange: (open: boolean) => void; title: string; className?: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[100] bg-black/25 backdrop-blur-[2px] dark:bg-black/60"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                className={cn("fixed top-1/2 left-1/2 z-[100] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 outline-none", className)}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 6, filter: "blur(2px)" }}
                transition={reduce ? { duration: 0.15 } : { type: "spring", bounce: 0.12, duration: 0.4 }}
              >
                <div style={TOKENS} className={cn(THEME, "relative text-(--ink) antialiased")}>
                  <Dialog.Title className="sr-only">{title}</Dialog.Title>
                  {children}
                  <Dialog.Close
                    aria-label="Close"
                    className="absolute top-2.5 right-2.5 z-20 grid size-8 place-items-center rounded-lg text-neutral-500 dark:text-neutral-400 outline-none transition-colors duration-150 hover:bg-(--ink)/[0.05] hover:text-(--ink) focus-visible:ring-2 focus-visible:ring-(--brand)/40"
                  >
                    <IconX className="size-4" />
                  </Dialog.Close>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

function Spinner() {
  const reduce = useReducedMotion();
  return (
    <motion.span className="inline-flex" animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 0.8, ease: "linear", repeat: Infinity }}>
      <IconLoader2 className="size-4" />
    </motion.span>
  );
}

/** Full-width hairlines above and below the white card, with a joint where they meet the card edges. */
function GuideBand({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("relative p-3", className)}>
      {(["top-0", "bottom-0"] as const).map((edge) => (
        <div key={edge} aria-hidden className={cn("pointer-events-none absolute inset-x-0 h-px bg-(--ink)/[0.06]", edge)}>
          <span className="absolute top-1/2 left-3 size-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--surface) shadow-sm ring-1 shadow-black/10 ring-(--ink)/10" />
          <span className="absolute top-1/2 right-3 size-[9px] translate-x-1/2 -translate-y-1/2 rounded-full bg-(--surface) shadow-sm ring-1 shadow-black/10 ring-(--ink)/10" />
        </div>
      ))}
      <div className="rounded-xl bg-(--surface) p-6 shadow-sm ring-1 shadow-black/5 ring-(--ink)/[0.06] sm:p-7">{children}</div>
    </div>
  );
}

const STEP_MOTION = {
  initial: { opacity: 0, y: 8, filter: "blur(3px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -6, filter: "blur(3px)" },
  transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] as const },
};

const RESEND_SECONDS = 30;

/**
 * Email-code sign-up, after vibrant.design: email → 6-digit code → done.
 * There is no backend on this page, so sending and checking are simulated
 * (any 6 digits sign in). Wire `send` and `verify` to your auth provider.
 */
function AuthBody({ initialMode, onDone }: { initialMode: AuthMode; onDone: () => void }) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState(initialMode);
  const [step, setStep] = useState<"email" | "code" | "done">("email");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  const emailRef = useRef<HTMLInputElement>(null);

  const later = (fn: () => void, ms: number) => {
    const t = setTimeout(() => {
      timers.current.delete(t);
      fn();
    }, ms);
    timers.current.add(t);
  };
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const send = (e?: FormEvent) => {
    e?.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Enter a valid email address.");
      emailRef.current?.focus();
      return;
    }
    setError(null);
    setBusy(true);
    later(() => {
      setEmail(trimmed);
      setBusy(false);
      setCode("");
      setStep("code");
      setCooldown(RESEND_SECONDS);
    }, 700);
  };

  const verify = (otp: string) => {
    if (busy || otp.length < 6) return;
    setBusy(true);
    later(() => {
      setBusy(false);
      setStep("done");
      later(onDone, 1500);
    }, 700);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-(--surface-2) py-10 shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_8%,transparent),0_24px_60px_-20px_rgb(0_0_0/0.35)]">
      <AnimatePresence mode="popLayout" initial={false}>
        {step === "email" && (
          <motion.form key="email" onSubmit={send} {...STEP_MOTION} noValidate>
            <h2 className="flex flex-wrap items-center justify-center gap-x-2 px-10 text-[24px] font-semibold tracking-[-0.03em] text-balance">
              <span>{mode === "signup" ? "Start designing in" : "Sign in to"}</span>
              <span className="flex items-center gap-2">
                <MarqueeMark hovered className="size-6" />
                Marquee
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-sm px-6 text-center text-[12.5px] leading-5 text-pretty text-neutral-500 dark:text-neutral-400">
              {mode === "signup" ? "Free for 3 editors. Connect your component library in five minutes. No card needed." : "Welcome back. We will email you a 6-digit code."}
            </p>

            <GuideBand className="mt-8">
              <div className="relative">
                <IconMail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-400 dark:text-neutral-500" aria-hidden />
                <input
                  ref={emailRef}
                  type="email"
                  name="email"
                  aria-label="Email"
                  autoComplete="email"
                  autoFocus
                  disabled={busy}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="you@company.com"
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? "marquee-email-error" : undefined}
                  className={cn(
                    "h-11 w-full rounded-lg bg-(--surface) pr-3 pl-10 text-[14px] outline-none placeholder:text-neutral-400 dark:placeholder:text-neutral-500 transition-shadow duration-150 disabled:opacity-60 max-sm:text-base",
                    error
                      ? "shadow-[inset_0_0_0_1px_rgb(220_38_38/0.5),0_0_0_3px_rgb(220_38_38/0.08)]"
                      : "shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--ink)_10%,transparent),0_1px_2px_rgb(0_0_0/0.04)] hover:shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--ink)_20%,transparent),0_1px_2px_rgb(0_0_0/0.04)] focus:shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--ink)_25%,transparent),0_0_0_3px_rgb(255_91_31/0.18)]",
                  )}
                />
              </div>
              <AnimatePresence initial={false}>
                {error && (
                  <motion.p
                    id="marquee-email-error"
                    role="alert"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.18 }}
                    className="overflow-hidden pt-2 text-[12px] text-red-600"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
              <button type="submit" disabled={busy} className={buttonClass("primary", "mt-4 h-11 w-full rounded-xl")}>
                {busy && <Spinner />}
                {busy ? "Sending code…" : "Continue with email"}
              </button>
              <div className={cn("my-4 flex items-center gap-3 text-[11px] text-neutral-400 dark:text-neutral-500", MONO)}>
                <span className="h-px flex-1 bg-(--ink)/[0.06]" />
                or
                <span className="h-px flex-1 bg-(--ink)/[0.06]" />
              </div>
              <button type="button" disabled={busy} className={buttonClass("outline", "h-11 w-full rounded-xl")}>
                <IconBrandGithub />
                Continue with GitHub
              </button>
            </GuideBand>

            <p className="mt-5 px-6 text-center text-[12.5px] text-neutral-500 dark:text-neutral-400">
              {mode === "signup" ? "Already have an account?" : "New to Marquee?"}{" "}
              <button type="button" onClick={() => setMode(mode === "signup" ? "signin" : "signup")} className="font-medium text-(--brand-ink) hover:underline">
                {mode === "signup" ? "Sign in" : "Create an account"}
              </button>
            </p>
            {mode === "signup" && <ArtboardFan className="mt-6 -mb-10" />}
          </motion.form>
        )}

        {step === "code" && (
          <motion.div key="code" {...STEP_MOTION}>
            <div className="px-10 text-center">
              <h2 className="text-[24px] font-semibold tracking-[-0.03em]">Check your inbox</h2>
              <p className="mt-2 text-[13.5px] text-pretty text-neutral-500 dark:text-neutral-400">
                Enter the code sent to <span className="font-medium wrap-anywhere text-(--ink)">{email}</span>
              </p>
            </div>
            <GuideBand className="mt-8">
              <Otp
                value={code}
                disabled={busy}
                onChange={(next) => {
                  setCode(next);
                  if (next.length === 6) verify(next);
                }}
              />
              <div className="mt-6 flex h-5 items-center justify-center gap-3 text-[13px] text-neutral-500 dark:text-neutral-400" aria-live="polite">
                {busy ? (
                  <span className="flex items-center gap-2 text-(--brand-ink)">
                    <Spinner />
                    Verifying…
                  </span>
                ) : (
                  <>
                    {cooldown > 0 ? (
                      <span className="text-neutral-400 dark:text-neutral-500 tabular-nums">Resend in {cooldown}s</span>
                    ) : (
                      <button type="button" onClick={() => send()} className="font-medium text-(--brand-ink) hover:underline">
                        Resend code
                      </button>
                    )}
                    <span aria-hidden className="text-neutral-300 dark:text-neutral-600">
                      ·
                    </span>
                    <button type="button" onClick={() => setStep("email")} className="hover:text-(--ink)">
                      Change email
                    </button>
                  </>
                )}
              </div>
            </GuideBand>
            <p className={cn("mt-5 text-center text-[11px] text-neutral-400 dark:text-neutral-500", MONO)}>demo · any 6 digits work</p>
          </motion.div>
        )}

        {step === "done" && (
          <motion.div key="done" {...STEP_MOTION} className="flex flex-col items-center gap-4 px-10 py-10 text-center">
            <motion.span
              initial={reduce ? false : { scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", bounce: 0.5, duration: 0.5, delay: 0.05 }}
              className="grid size-14 place-items-center rounded-full bg-(--brand) text-white shadow-[0_0_0_6px_rgb(255_91_31/0.14)]"
            >
              <IconCheck className="size-7" stroke={2.5} />
            </motion.span>
            <h2 className="text-[24px] font-semibold tracking-[-0.03em]">You are in</h2>
            <p className="text-[13.5px] text-neutral-500 dark:text-neutral-400">Opening your first file…</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Six code slots over one real input, so paste, autofill and the keyboard all work. */
function Otp({ value, onChange, disabled }: { value: string; onChange: (next: string) => void; disabled?: boolean }) {
  const reduce = useReducedMotion();
  const [focused, setFocused] = useState(true);
  return (
    <div className="relative">
      <input
        autoFocus
        value={value}
        disabled={disabled}
        inputMode="numeric"
        autoComplete="one-time-code"
        aria-label="Sign-in code"
        maxLength={6}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 6))}
        className="absolute inset-0 z-10 cursor-text opacity-0"
      />
      <div aria-hidden className="flex gap-2">
        {Array.from({ length: 6 }, (_, i) => {
          const ch = value[i];
          const active = focused && !disabled && (i === value.length || (i === 5 && value.length === 6));
          return (
            <span
              key={i}
              className={cn(
                "grid h-12 flex-1 place-items-center rounded-lg bg-(--surface) text-[20px] font-medium tabular-nums transition-shadow duration-150",
                active ? "shadow-[inset_0_0_0_1px_var(--brand),0_0_0_3px_rgb(255_91_31/0.16)]" : "shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--ink)_10%,transparent),0_1px_2px_rgb(0_0_0/0.04)]",
              )}
            >
              {ch ? (
                <motion.span key={ch} initial={reduce ? false : { opacity: 0, y: 6, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", bounce: 0.3, duration: 0.3 }}>
                  {ch}
                </motion.span>
              ) : active ? (
                <motion.span className="h-5 w-px bg-(--ink)" animate={reduce ? undefined : { opacity: [1, 1, 0, 0] }} transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }} />
              ) : null}
            </span>
          );
        })}
      </div>
    </div>
  );
}

const AVATARS = ["https://assets.aceternity.com/avatars/1.webp", "https://assets.aceternity.com/avatars/2.webp", "https://assets.aceternity.com/avatars/realistic-4.webp"];
const BTN = "flex h-5 items-center justify-center rounded-[4px] px-2 text-[8px] font-medium";
const BTN_PRIMARY = cn(BTN, "bg-[linear-gradient(#ff6a33,#f04d12)] text-white shadow-[0_0_0_0.5px_#c93a08,inset_0_0.5px_0_rgb(255_255_255/0.25)]");
const BTN_OUTLINE = cn(BTN, "bg-(--surface) text-(--ink) shadow-[0_0_0_0.5px_color-mix(in_oklab,var(--ink)_15%,transparent),0_0.5px_1px_rgb(0_0_0/0.06)]");

function MiniSwitch({ on }: { on: boolean }) {
  return (
    <span className={cn("flex h-2.5 w-[18px] rounded-full p-px", on ? "justify-end bg-(--brand)" : "justify-start bg-(--ink)/15")}>
      <span className="size-2 rounded-full bg-(--surface) shadow-[0_0.5px_1px_rgb(0_0_0/0.25)]" />
    </span>
  );
}

/** Real components from the library, drawn small. Outer tiles first, the one in the middle is the most visible. */
const FAN: { name: string; node: ReactNode }[] = [
  {
    name: "Toast",
    node: (
      <div className="flex w-full items-start gap-1.5 rounded-[5px] bg-(--surface) p-1.5 shadow-[0_0_0_0.5px_color-mix(in_oklab,var(--ink)_10%,transparent),0_2px_4px_rgb(0_0_0/0.06)]">
        <span className="grid size-3 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
          <IconCheck className="size-2" stroke={3} />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[8px] font-medium">Saved</span>
          <span className="text-[7px] text-neutral-500 dark:text-neutral-400">2 changes synced</span>
        </span>
      </div>
    ),
  },
  {
    name: "Switch",
    node: (
      <div className="flex w-full flex-col text-[8px]">
        {[
          ["Autosave", true],
          ["Dark mode", false],
          ["Snap to grid", true],
        ].map(([label, on], i) => (
          <span key={label as string} className={cn("flex items-center justify-between py-1", i > 0 && "border-t border-dashed border-(--ink)/10")}>
            {label}
            <MiniSwitch on={on as boolean} />
          </span>
        ))}
      </div>
    ),
  },
  {
    name: "PricingCard",
    node: (
      <div className="flex w-full flex-col gap-1">
        <span className="flex items-center justify-between text-[8px] font-medium">
          Team
          <span className="rounded-full bg-(--brand)/10 px-1 text-[6.5px] text-(--brand-ink)">popular</span>
        </span>
        <span className="text-[17px] leading-none font-medium tracking-[-0.04em]">
          $18<span className="text-[7px] font-normal tracking-normal text-neutral-500 dark:text-neutral-400"> /editor</span>
        </span>
        <span className={cn(BTN_PRIMARY, "mt-1 w-full")}>Start trial</span>
      </div>
    ),
  },
  {
    name: "Button",
    node: (
      <div className="flex w-full flex-col items-center gap-1.5">
        <span className="flex items-center gap-1 self-start rounded-full bg-emerald-500/10 px-1.5 py-px text-[7px] font-medium text-emerald-700 dark:text-emerald-400">
          <span className="size-1 rounded-full bg-emerald-500" />
          Live
        </span>
        <span className={cn(BTN_PRIMARY, "w-full")}>Publish</span>
        <span className={cn(BTN_OUTLINE, "w-full")}>Preview</span>
      </div>
    ),
  },
  {
    name: "AvatarGroup",
    node: (
      <div className="flex w-full flex-col items-start gap-1.5">
        <span className="flex -space-x-1.5">
          {AVATARS.map((src) => (
            <img key={src} src={src} alt="" width={18} height={18} className="size-[18px] rounded-full object-cover ring-[1.5px] ring-(--surface)" />
          ))}
          <span className="grid size-[18px] place-items-center rounded-full bg-neutral-100 dark:bg-neutral-800 text-[6.5px] font-medium text-neutral-600 dark:text-neutral-400 ring-[1.5px] ring-(--surface)">+4</span>
        </span>
        <span className="text-[8px] leading-tight text-neutral-600 dark:text-neutral-400">
          <span className="font-medium text-(--ink)">Ana</span> and 6 others are editing
        </span>
      </div>
    ),
  },
  {
    name: "Input",
    node: (
      <div className="flex w-full flex-col gap-1">
        <span className="text-[7.5px] font-medium">Work email</span>
        <span className="flex h-5 items-center rounded-[4px] bg-(--surface) px-1.5 text-[7.5px] shadow-[inset_0_0_0_0.5px_var(--brand),0_0_0_1.5px_rgb(255_91_31/0.15)]">
          ana@acme.co
          <span className="ml-px h-2.5 w-px bg-(--ink)" />
        </span>
        <span className="text-[6.5px] text-neutral-400 dark:text-neutral-500">We will send a code.</span>
      </div>
    ),
  },
  {
    name: "BarChart",
    node: (
      <div className="flex w-full flex-col gap-1">
        <span className="flex items-baseline justify-between">
          <span className="text-[7.5px] text-neutral-500 dark:text-neutral-400">Handoffs</span>
          <span className="text-[9px] font-medium tabular-nums">+38%</span>
        </span>
        <span className="flex h-9 items-end gap-[3px]">
          {[40, 55, 35, 70, 60, 85, 100].map((h, i) => (
            <span key={i} className={cn("flex-1 rounded-t-[1.5px]", i === 6 ? "bg-(--brand)" : "bg-(--brand)/25")} style={{ height: `${h}%` }} />
          ))}
        </span>
      </div>
    ),
  },
];
const TILE_W = 112;

/** Library components fanned out in an arc under the form (decorative). It runs off the bottom edge of the modal. */
function ArtboardFan({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const mid = (FAN.length - 1) / 2;
  return (
    <div aria-hidden className={cn("relative h-[96px]", className)}>
      {FAN.map((tile, i) => {
        const d = i - mid;
        const placed = { opacity: 1, x: d * 66, y: d * d * 3.2, rotate: d * 5, scale: 1 - Math.abs(d) * 0.04 };
        return (
          <motion.div
            key={tile.name}
            initial={reduce ? { ...placed, opacity: 0 } : { opacity: 0, x: 0, y: 14, rotate: 0, scale: 0.9 }}
            animate={placed}
            transition={reduce ? { duration: 0.2 } : { type: "spring", bounce: 0.2, duration: 0.6, delay: 0.1 + Math.abs(d) * 0.04 }}
            style={{ width: TILE_W, marginLeft: -TILE_W / 2, zIndex: FAN.length - Math.ceil(Math.abs(d)), transformOrigin: "50% 100%" }}
            className="absolute top-2 left-1/2 flex h-[128px] flex-col gap-2 rounded-[7px] bg-(--surface) p-2 text-(--ink) shadow-[0_6px_16px_rgb(0_0_0/0.12),0_1px_3px_rgb(0_0_0/0.08)]"
          >
            <span className={cn("text-[7px] text-neutral-400 dark:text-neutral-500", MONO)}>{tile.name}</span>
            <div className="flex flex-1 items-start">{tile.node}</div>
          </motion.div>
        );
      })}
    </div>
  );
}

const TOUR_SRC = "https://assets.aceternity.com/cloudinary_bkp/bento-video.mp4";
const CHAPTERS = ["Canvas", "Components", "Handoff", "Review"];
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** The product tour: the video in a double frame, chapters below it that jump to their part. */
function TourBody() {
  const video = useRef<HTMLVideoElement>(null);
  const [duration, setDuration] = useState(0);
  const [time, setTime] = useState(0);
  const part = duration / CHAPTERS.length;
  const current = part ? Math.min(CHAPTERS.length - 1, Math.floor(time / part)) : 0;

  const jump = (i: number) => {
    const v = video.current;
    if (!v || !part) return;
    v.currentTime = i * part;
    void v.play();
  };

  return (
    <div className="rounded-[22px] bg-(--surface)/60 p-1.5 shadow-[0_0_0_1px_rgb(255_255_255/0.6),0_30px_80px_-24px_rgb(0_0_0/0.5)] backdrop-blur-md">
      <div className="overflow-hidden rounded-[16px] bg-(--surface) shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_6%,transparent)]">
        <div className="flex h-[52px] items-center gap-2.5 border-b border-(--ink)/[0.06] pr-14 pl-4">
          <MarqueeMark hovered className="size-[18px]" />
          <span className="text-[14px] font-medium tracking-[-0.015em]">Marquee in 2 minutes</span>
          {duration > 0 && <span className={cn("text-[11.5px] text-neutral-400 dark:text-neutral-500", MONO)}>{clock(duration)}</span>}
        </div>
        <div className="relative aspect-video bg-neutral-950">
          <video
            ref={video}
            src={TOUR_SRC}
            autoPlay
            controls
            playsInline
            preload="metadata"
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            className="size-full object-cover"
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4">
          {CHAPTERS.map((c, i) => {
            const fill = i < current ? 1 : i === current && part ? (time - i * part) / part : 0;
            return (
              <button
                key={c}
                type="button"
                onClick={() => jump(i)}
                className={cn(
                  "relative flex flex-col items-start gap-0.5 px-4 pt-3.5 pb-3 text-left outline-none transition-colors duration-150 hover:bg-(--ink)/[0.02] focus-visible:bg-(--ink)/[0.03]",
                  i % 2 === 1 && "border-l border-dashed border-(--ink)/10",
                  i === 2 && "border-t border-dashed border-(--ink)/10 sm:border-t-0 sm:border-l",
                  i === 3 && "border-t border-dashed border-(--ink)/10 sm:border-t-0",
                )}
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-(--ink)/[0.04]">
                  <motion.span className="block h-full origin-left bg-(--brand)" initial={false} animate={{ scaleX: fill }} transition={{ duration: 0.25, ease: "linear" }} />
                </span>
                <span className={cn("text-[11px] text-neutral-400 dark:text-neutral-500 tabular-nums", MONO)}>{clock(i * part)}</span>
                <span className={cn("text-[13px] font-medium tracking-[-0.01em]", i === current ? "text-(--ink)" : "text-neutral-500 dark:text-neutral-400")}>{c}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
