"use client";
import { useState, useRef, useEffect, useId, useMemo, useCallback, type ChangeEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

function GooeyFilter({
  filterId,
  blur,
}: {
  filterId: string;
  blur: number;
}) {
  return (
    <svg
      aria-hidden
      focusable="false"
      width="1"
      height="1"
      className="pointer-events-none absolute h-px w-px overflow-hidden [clip-path:inset(50%)]"
    >
      <defs>
        <filter
          id={filterId}
          x="-50%"
          y="-50%"
          width="200%"
          height="200%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur in="SourceGraphic" stdDeviation={blur} result="blur" />
          <feColorMatrix
            in="blur"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
  );
}

type GooeyGlyphKind = "email" | "search" | "message" | "password" | "name";

function GooeyGlyph({
  layoutId,
  children,
}: {
  layoutId: string;
  children: ReactNode;
}) {
  return (
    <motion.svg
      layoutId={layoutId}
      transition={layoutTransition}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      className="size-4 shrink-0"
    >
      {children}
    </motion.svg>
  );
}

function SearchIcon({ layoutId }: { layoutId: string }) {
  return (
    <GooeyGlyph layoutId={layoutId}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </GooeyGlyph>
  );
}

function EmailIcon({ layoutId }: { layoutId: string }) {
  return (
    <GooeyGlyph layoutId={layoutId}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </GooeyGlyph>
  );
}

function MessageIcon({ layoutId }: { layoutId: string }) {
  return (
    <GooeyGlyph layoutId={layoutId}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </GooeyGlyph>
  );
}

function PasswordIcon({ layoutId }: { layoutId: string }) {
  return (
    <GooeyGlyph layoutId={layoutId}>
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </GooeyGlyph>
  );
}

function NameIcon({ layoutId }: { layoutId: string }) {
  return (
    <GooeyGlyph layoutId={layoutId}>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </GooeyGlyph>
  );
}

function EyeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      className="size-4 shrink-0"
    >
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      className="size-4 shrink-0"
    >
      <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
      <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
      <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
      <path d="m2 2 20 20" />
    </svg>
  );
}

function GooeyFieldIcon({ kind, layoutId }: { kind: GooeyGlyphKind; layoutId: string }) {
  if (kind === "email") return <EmailIcon layoutId={layoutId} />;
  if (kind === "message") return <MessageIcon layoutId={layoutId} />;
  if (kind === "password") return <PasswordIcon layoutId={layoutId} />;
  if (kind === "name") return <NameIcon layoutId={layoutId} />;
  return <SearchIcon layoutId={layoutId} />;
}

/** Soft liquid spring — low bounce so the goo morph doesn't hitch. */
const springTransition = {
  type: "spring" as const,
  stiffness: 320,
  damping: 30,
  mass: 0.85,
};

const layoutTransition = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.7,
};

const iconBubbleVariants = {
  collapsed: { scale: 0.65, opacity: 0 },
  expanded: { scale: 1, opacity: 1 },
};

export interface GooeyInputClassNames {
  root?: string;
  filterWrap?: string;
  buttonRow?: string;
  trigger?: string;
  input?: string;
  bubble?: string;
  bubbleSurface?: string;
}

export interface GooeyInputProps {
  placeholder?: string;
  className?: string;
  classNames?: GooeyInputClassNames;
  /** Collapsed control width in px */
  collapsedWidth?: number;
  /** Expanded control width in px */
  expandedWidth?: number;
  /** Horizontal offset when expanded (px), aligns detached bubble */
  expandedOffset?: number;
  /** Fill the parent instead of using fixed pixel widths */
  fluid?: boolean;
  /** Gaussian blur amount for the gooey SVG filter */
  gooeyBlur?: number;
  value?: string;
  defaultValue?: string;
  id?:string;
  type?:string;
  icon?: GooeyGlyphKind;
  onValueChange?: (value: string) => void;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
}

export function GooeyInput({
  placeholder = "Type to search...",
  className,
  type="email",
  icon,
  id,
  classNames,
  collapsedWidth = 115,
  expandedWidth = 200,
  expandedOffset = 50,
  fluid = false,
  gooeyBlur = 4,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onOpenChange,
  disabled = false,
}: GooeyInputProps) {
  const reactId = useId();
  const safeId = reactId.replace(/:/g, "");
  const filterId = `gooey-filter-${safeId}`;
  const iconLayoutId = `gooey-input-icon-${safeId}`;
  const iconKind: GooeyGlyphKind =
    icon ??
    (type === "email"
      ? "email"
      : type === "search"
        ? "search"
        : type === "message"
          ? "message"
          : type === "password"
            ? "password"
            : type === "text"
              ? "name"
              : "search");

  const inputRef = useRef<HTMLInputElement>(null);
  const prevExpandedRef = useRef(false);
  const gooTimer = useRef<number | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [gooActive, setGooActive] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  const isControlled = valueProp !== undefined;
  const searchText = isControlled ? valueProp : uncontrolledValue;

  const setSearchText = useCallback(
    (next: string) => {
      if (!isControlled) {
        setUncontrolledValue(next);
      }
      onValueChange?.(next);
    },
    [isControlled, onValueChange],
  );

  const clearGooTimer = useCallback(() => {
    if (gooTimer.current !== null) {
      window.clearTimeout(gooTimer.current);
      gooTimer.current = null;
    }
  }, []);

  // The gaussian filter is only for the pill/bubble morph. Leaving it on at
  // rest makes the field flash blurred whenever a later paint happens, such as
  // disabling the control while a request is in flight.
  const armGoo = useCallback(() => {
    setGooActive(true);
    clearGooTimer();
    gooTimer.current = window.setTimeout(() => {
      gooTimer.current = null;
      setGooActive(false);
    }, 560);
  }, [clearGooTimer]);

  useEffect(() => () => clearGooTimer(), [clearGooTimer]);

  const setExpanded = useCallback(
    (next: boolean) => {
      armGoo();
      setIsExpanded(next);
      onOpenChange?.(next);
    },
    [armGoo, onOpenChange],
  );

  useEffect(() => {
    if (!disabled) return;
    clearGooTimer();
    setGooActive(false);
  }, [disabled, clearGooTimer]);

  useEffect(() => {
    if (isExpanded) {
      inputRef.current?.focus();
      prevExpandedRef.current = true;
      return;
    }

    setShowPassword(false);
    if (prevExpandedRef.current) {
      setSearchText("");
    }
    prevExpandedRef.current = false;
  }, [isExpanded, setSearchText]);

  const buttonVariants = useMemo(
    () =>
      fluid
        ? {
            collapsed: { width: "100%", marginLeft: 0 },
            expanded: {
              width: `calc(100% - ${expandedOffset}px)`,
              marginLeft: expandedOffset,
            },
          }
        : {
            collapsed: { width: collapsedWidth, marginLeft: 0 },
            expanded: { width: expandedWidth, marginLeft: expandedOffset },
          },
    [collapsedWidth, expandedOffset, expandedWidth, fluid],
  );

  const handleExpand = useCallback(() => {
    if (!disabled) setExpanded(true);
  }, [disabled, setExpanded]);

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setSearchText(e.target.value);
    },
    [setSearchText],
  );

  const handleBlur = useCallback(() => {
    if (!searchText) setExpanded(false);
  }, [searchText, setExpanded]);

  // No ring/shadow under the goo filter — they blur into a muddy halo and cost frames.
  const surfaceClass = "bg-white text-neutral-900 dark:bg-neutral-800 dark:text-white";

  return (
    <div
      className={cn(
        "relative flex items-center justify-center",
        fluid && "w-full min-w-0",
        className,
        classNames?.root,
      )}
    >
      <GooeyFilter filterId={filterId} blur={gooeyBlur} />

      <div
        className={cn(
          "relative flex h-10 items-center justify-center",
          fluid && "w-full",
          classNames?.filterWrap,
        )}
        style={gooActive ? { filter: `url(#${filterId})` } : undefined}
      >
        <motion.div
          className={cn(
            "flex h-10 items-center justify-center",
            fluid && "w-full",
            classNames?.buttonRow,
          )}
          variants={buttonVariants}
          initial="collapsed"
          animate={isExpanded ? "expanded" : "collapsed"}
          transition={springTransition}
        >
          <button
            type="button"
            disabled={disabled}
            onClick={handleExpand}
            className={cn(
              "flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
              surfaceClass,
              !gooActive && "shadow-sm ring-1 ring-border/60",
              classNames?.trigger,
            )}
          >
            {!isExpanded ? <GooeyFieldIcon kind={iconKind} layoutId={iconLayoutId} /> : null}
            <input
              ref={inputRef}
              type={inputType}
              enterKeyHint="search"
              autoComplete="off"
              id={id}
              value={searchText}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={disabled || !isExpanded}
              placeholder={placeholder}
              className={cn(
                "h-full min-w-0 flex-1 bg-transparent text-sm font-normal text-neutral-900 outline-none scheme-light caret-neutral-900 placeholder:text-muted-foreground dark:text-white dark:scheme-dark dark:caret-white",
                "[&::-ms-reveal]:hidden [&::-ms-clear]:hidden",
                !isExpanded && "pointer-events-none",
                classNames?.input,
              )}
            />
            {isPassword && isExpanded ? (
              <span
                role="button"
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
                onMouseDown={(e) => e.preventDefault()}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowPassword((visible) => !visible);
                }}
                className="relative z-10 shrink-0 cursor-pointer text-neutral-900 dark:text-white"
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </span>
            ) : null}
          </button>
        </motion.div>

        <motion.div
          className={cn(
            "absolute top-1/2 left-0 flex size-10 -translate-y-1/2 items-center justify-center",
            classNames?.bubble,
          )}
          variants={iconBubbleVariants}
          initial="collapsed"
          animate={isExpanded ? "expanded" : "collapsed"}
          transition={springTransition}
        >
          <div
            className={cn(
              "flex size-10 items-center justify-center rounded-full",
              surfaceClass,
              !gooActive && "shadow-sm ring-1 ring-border/60",
              classNames?.bubbleSurface,
            )}
          >
            <GooeyFieldIcon kind={iconKind} layoutId={iconLayoutId} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
