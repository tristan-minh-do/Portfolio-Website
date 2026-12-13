"use client";
import { useId, useState, type ComponentProps, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { cn } from "@/src/lib/utils";
import { useGenerateReveal } from "@/src/components/sections/content";
import { GlyphMatrix } from "@/src/components/ui/data-display/glyph-matrix";
import NoiseBackgroundDemo from "@/src/components/ui/effects/noise-background";
import { EncryptedText } from "@/src/components/ui/animation/encrypted-text";
import { BorderBeam } from "@/src/components/ui/effects/border-beam";
import { projectIndexType } from "@/src/components/ui/primitives/typography";

const BRAND = "#1D56D7";

const _PREVIEW_LABELS = ["Bakery", "Online orders", "Published"];

type Props = {
  classes?: string,
}

export function HeroWithGeneratedPrompt({ classes }: Props) {
  const router = useRouter();
  const [promptInput, setPromptInput] = useState("");
  const { targetRef: chatboxRef, hostRef, revealed } = useGenerateReveal<HTMLFormElement>();

  function handlePromptSubmit(e: FormEvent) {
    e.preventDefault();
    router.push("/contact");
  }

  return (
    <div className={cn("relative z-10 flex min-h-screen w-full flex-col bg-background font-sans text-slate-950 antialiased selection:bg-[#1D56D7]/25 selection:text-white", classes)}>
      <GlyphMatrix className="absolute opacity-70" />
      <HeroBackground />
      <main
        id="top"
        className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col px-6 pt-25 pb-10 lg:px-10 lg:pt-30"
      >
        <div className="flex flex-col">
          <div className="mx-auto max-w-[860px] text-center">
            <BorderBeam className="">
              <a
                href="#blog"
                className="inline-flex items-center gap-2.5 rounded-full bg-white/10 py-1.5 pr-2.5 pl-3.5 text-[13px] text-white/75 ring-1 ring-white/15 backdrop-blur-sm transition-colors duration-150 hover:bg-white/15"
              >
                <span>We raised a $20M Series A</span>
                <span aria-hidden="true" className="h-3.5 w-px bg-white/20" />
                <span className="inline-flex items-center gap-0.5 font-medium text-white">
                  Read blog
                  <svg
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="size-3.5"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 18a30.6 30.6 0 0 0 5.817-5.49.8.8 0 0 0 0-1.02A30.6 30.6 0 0 0 9 6"
                    />
                  </svg>
                </span>
              </a>
            </BorderBeam>

            <h1 className={cn(projectIndexType.title, "text-white")}>
              <EncryptedText
                text={"Build your website "} 
                encryptedClassName="text-white/60"
                revealedClassName="text-white"
                revealDelayMs={50}
              />
              <span className="block">
                <span className="box-decoration-clone bg-[linear-gradient(to_bottom,color-mix(in_oklch,#8db0ff,white_14%),color-mix(in_oklch,#8db0ff,black_12%))] bg-clip-text text-transparent">
                  without code or a designer
                </span>
              </span>
            </h1>

            <p className={cn(projectIndexType.paragraph, "mx-auto mt-5 max-w-[600px] text-white/75")}>
              Describe your business in a few sentences and Vellum builds the
              pages. Click any text, photo, or button to change it, then publish
              to your own domain.
            </p>
          </div>

          <div ref={hostRef} className="relative mx-auto mt-9 w-full max-w-[720px]">
            <form
              ref={chatboxRef}
              onSubmit={handlePromptSubmit}
              style={revealed ? undefined : { opacity: 0 }}
              className="w-full rounded-2xl bg-white p-3 shadow-sm ring-1 shadow-black/10 ring-black/10 transition-shadow focus-within:ring-black/20 dark:bg-neutral-900 dark:shadow-none dark:ring-white/10 dark:focus-within:ring-white/20"
            >
              <label htmlFor="builder-prompt" className="sr-only">
                Describe your business
              </label>
              <textarea
                id="builder-prompt"
                rows={3}
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    e.currentTarget.form?.requestSubmit();
                  }
                }}
                placeholder="What do you sell, who is it for, and what should visitors do on your site?"
                className="block w-full resize-none bg-transparent px-1.5 pt-1 text-[15px] leading-relaxed text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-neutral-100 dark:placeholder:text-neutral-500"
              />
              <div className="mt-2 flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Attach a file"
                  className={iconButtonClass}
                >
                  <svg
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="size-[18px]"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M18 9v7a6 6 0 0 1-12 0V6a4 4 0 1 1 8 0v10a2 2 0 1 1-4 0V7"
                    />
                  </svg>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Use your voice"
                    className={iconButtonClass}
                  >
                    <svg
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      className="size-[18px]"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 20a8 8 0 0 1-8-8m8 8a8 8 0 0 0 8-8m-8 8v2m0-6a4 4 0 0 1-4-4V7a4 4 0 1 1 8 0v5a4 4 0 0 1-4 4Z"
                      />
                    </svg>
                  </button>
                  <Button
                    type="submit"
                    size="icon"
                    rounded
                    aria-label="Build my website"
                    className="cursor-pointer"
                  >
                    <svg
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 9.83a30.2 30.2 0 0 1 5.406-5.62A.95.95 0 0 1 12 4m6 5.83a30.2 30.2 0 0 0-5.406-5.62A.95.95 0 0 0 12 4m0 0v16"
                      />
                    </svg>
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
        <section aria-labelledby="preview-heading" className="relative z-10 mx-auto mt-auto flex w-full justify-center pt-20">
          <div className="relative w-full max-w-[360px]">
            <div className="absolute top-0 left-1/2 z-20 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 p-[3px] shadow-[0_10px_22px_-4px_rgba(0,0,0,0.55)] ring-1 ring-white/15 backdrop-blur-sm">
              <img
                src="https://assets.aceternity.com/avatars/7.webp"
                alt="Portrait of Maya Chen"
                width={96}
                height={96}
                className="size-full rounded-full object-cover"
              />
            </div>
            <BorderBeam className="w-full rounded-2xl shadow-md" radius="1rem">
              <article className="rounded-2xl bg-white/10 px-6 pt-14 pb-6 text-center text-neutral-800 dark:text-neutral-100 ring-1 ring-white/15 backdrop-blur-sm">
                <p
                  id="preview-heading"
                  className="type-h3 relative z-10"
                >
                  Maya Chen
                </p>
                <p className="type-caption relative z-10 mt-1.5">
                  Founder of North & Rye. One prompt became a shop, a menu, and weekend
                  class bookings.
                </p>
                <div className="mt-3">
                  <NoiseBackgroundDemo />
                </div>
              </article>
            </BorderBeam>

          </div>
        </section>
      </main>
    </div>
  );
}

function _BrandLogo() {
  return (
    <span className="relative inline-flex size-6 shrink-0 items-center justify-center rounded-[7px] bg-[#1D56D7] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_1px_2px_rgba(29,86,215,0.35),0_3px_8px_-2px_rgba(29,86,215,0.45)] ring-1 ring-[#1542a8]">
      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} fill="none" viewBox="0 0 24 24">
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M5 13.289a20.8 20.8 0 0 1 5.347-.202.625.625 0 0 1 .566.566A20.8 20.8 0 0 1 10.71 19M19 10.711a20.8 20.8 0 0 1-5.347.202.625.625 0 0 1-.566-.566A20.8 20.8 0 0 1 13.29 5"
        />
      </svg>
    </span>
  );
}

function HeroBackground() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full [mask-image:linear-gradient(to_bottom,black_0%,black_46%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_46%,transparent_100%)]"
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
    >
      <defs>
        <filter id={`${id}-wide`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="170" />
        </filter>
        <filter id={`${id}-tight`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="95" />
        </filter>
      </defs>
      <rect width="1000" height="1000" className="fill-background" />
      <path
        filter={`url(#${id}-tight)`}
        fill={BRAND}
        d="M-400,-400 L1400,-400 L1400,600 L1000,702 L930,770 L800,800 L600,795 L300,768 L0,745 L-400,740 Z"
      />
      <path
        filter={`url(#${id}-wide)`}
        fill="#000000"
        d="M-400,-400 L1400,-400 L1400,110 L1100,160 L1000,238 L960,305 L900,350 L760,368 L600,352 L300,297 L0,248 L-400,230 Z"
      />
    </svg>
  );
}

export { BorderBeam } from "@/src/components/ui/effects/border-beam";

const iconButtonClass =
  "inline-flex size-8 items-center justify-center rounded-full text-slate-400 outline-none focus-visible:text-slate-700 focus-visible:ring-2 focus-visible:ring-[#1D56D7]/40";

const BUTTON_VARIANTS = {
  primary:
    "text-white before:bg-[linear-gradient(to_bottom,color-mix(in_oklch,#1D56D7,white_14%),color-mix(in_oklch,#1D56D7,black_12%))] before:shadow-[inset_0_1px_0_rgb(255_255_255/0.14),inset_0_1px_2px_-0.5px_rgb(255_255_255/0.12),inset_0_8px_24px_-4px_rgb(255_255_255/0.1),inset_0_-4px_12px_-4px_rgb(255_255_255/0.06),0_0_0_1px_color-mix(in_oklch,#1D56D7,black_40%),0_0.5px_0.5px_rgb(0_0_0/0.08),0_2px_2px_-1px_rgb(0_0_0/0.08),0_3px_3px_-1.5px_rgb(0_0_0/0.08),0_5px_5px_-2.5px_rgb(0_0_0/0.07),0_8px_8px_-3px_rgb(0_0_0/0.06),0_12px_12px_-6px_rgb(0_0_0/0.05)] hover:before:brightness-125",
  ghost: "hover:before:bg-white/10",
};

const BUTTON_SIZES = {
  default: "h-8 gap-1.5 px-2.5",
  sm: "h-7 gap-1 rounded-md px-2.5 text-[0.8rem]",
  icon: "size-8",
};

function Button({
  className,
  variant = "primary",
  size = "default",
  rounded = false,
  type = "button",
  ...props
}: Omit<ComponentProps<typeof motion.button>, "ref"> & {
  variant?: keyof typeof BUTTON_VARIANTS;
  size?: keyof typeof BUTTON_SIZES;
  rounded?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.button
      type={type}
      whileTap={reduce ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "relative isolate inline-flex shrink-0 items-center justify-center rounded-lg text-sm font-medium whitespace-nowrap outline-none select-none transition-colors duration-150 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:transition-[filter,background-color] before:duration-200 focus-visible:ring-3 focus-visible:ring-[#1D56D7]/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        BUTTON_VARIANTS[variant],
        BUTTON_SIZES[size],
        rounded && (size === "icon" ? "rounded-full" : "rounded-full px-3.5"),
        className,
      )}
      {...props}
    />
  );
}
