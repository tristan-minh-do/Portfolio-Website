"use client";

import { cn } from "@/src/lib/utils";
import { useEffect, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { IoIosMenu, IoIosClose } from "react-icons/io";
import { IconChevronDown } from "@tabler/icons-react";
import { Logo } from "./logo";
import { Button } from "./button";
import { ModeToggle } from "./theme-toggle";
import { MobileNavMenu } from "./menus";
import { useNavbarBackground } from "./use-navbar-background";
import type { NavBarItemData } from "./types";

function MobileNavEntry({
  item,
  onNavigate,
}: {
  item: NavBarItemData;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  if (!item.menu) {
    return (
      <Link href={item.link} onClick={onNavigate} className="relative">
        <span className="type-nav block text-foreground">{item.title}</span>
      </Link>
    );
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <button
        type="button"
        aria-expanded={expanded}
        aria-label={`${expanded ? "Hide" : "Show"} ${item.title} pages`}
        onClick={() => setExpanded((current) => !current)}
        className="flex cursor-pointer items-center gap-2 text-foreground"
      >
        <span className="type-nav block">{item.title}</span>
        <IconChevronDown
          className={cn("size-5 transition-transform duration-200", expanded && "rotate-180")}
        />
      </button>
      {expanded && <MobileNavMenu menu={item.menu} onNavigate={onNavigate} />}
    </div>
  );
}

function useLockBody(open: boolean) {
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
    };
  }, [open]);
}

export const MobileNavbar = ({ navItems }: { navItems: NavBarItemData[] }) => {
  const [open, setOpen] = useState(false);
  const showBackground = useNavbarBackground();
  useLockBody(open);

  return (
    <div
      className={cn(
        "flex justify-between items-center w-full rounded-full px-2.5 py-1.5 transition duration-200",
        showBackground
          ? "bg-neutral-50 dark:bg-neutral-900 shadow-[0px_-2px_0px_0px_var(--neutral-100),0px_2px_0px_0px_var(--neutral-100)] dark:shadow-[0px_-2px_0px_0px_0px_var(--neutral-800),0px_2px_0px_0px_var(--neutral-800)]"
          : "bg-transparent"
      )}
    >
      <div
        className={cn(
          "flex items-center",
          showBackground || open
            ? "text-black dark:text-white"
            : "text-white mix-blend-difference"
        )}
      >
        <Logo />
      </div>

      <IoIosMenu
        className={cn(
          "h-6 w-6 cursor-pointer",
          showBackground
            ? "text-black dark:text-white"
            : "text-white mix-blend-difference"
        )}
        onClick={() => setOpen(!open)}
      />

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[80] flex h-dvh flex-col overflow-hidden bg-white text-xl text-zinc-600 dark:bg-black">
            <div className="flex w-full shrink-0 items-center justify-between px-5 pt-5">
              <div className="text-black dark:text-white">
                <Logo />
              </div>

              <div className="flex items-center space-x-2">
                <ModeToggle />

                <IoIosClose
                  className="h-8 w-8 text-black dark:text-white"
                  onClick={() => setOpen(!open)}
                />
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="flex flex-col items-start justify-start gap-[14px] px-8 pt-10">
                {navItems.map((navItem, idx) => (
                  <MobileNavEntry
                    key={`nav-${idx}`}
                    item={navItem}
                    onNavigate={() => setOpen(false)}
                  />
                ))}
              </div>

              <div className="flex w-full flex-row items-start gap-2.5 px-8 py-4">
                <Button as={Link} href="/signup">
                  Sign Up
                </Button>

                <Button variant="simple" as={Link} href="/auth">
                  Login
                </Button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};

export const MobileNavbarAlt = ({ navItems }: { navItems: NavBarItemData[] }) => {
  const [open, setOpen] = useState(false);
  const showBackground = useNavbarBackground();
  useLockBody(open);

  return (
    <div
      className={cn(
        "flex justify-between items-center w-full rounded-full px-2.5 py-1.5 transition duration-200",
        showBackground
          ? "bg-neutral-50 dark:bg-neutral-900 shadow-[0px_-2px_0px_0px_var(--neutral-100),0px_2px_0px_0px_var(--neutral-100)] dark:shadow-[0px_-2px_0px_0px_0px_var(--neutral-800),0px_2px_0px_0px_var(--neutral-800)]"
          : "bg-transparent"
      )}
    >
      <div
        className={cn(
          "flex items-center",
          showBackground || open
            ? "text-black dark:text-white"
            : "text-dark"
        )}
      >
        <Logo />
      </div>

      <IoIosMenu
        className={cn(
          "h-6 w-6 cursor-pointer",
          showBackground
            ? "text-black dark:text-white"
            : "text-dark"
        )}
        onClick={() => setOpen(!open)}
      />

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[80] flex h-dvh flex-col overflow-hidden bg-white text-xl text-zinc-600 dark:bg-black">
            <div className="flex w-full shrink-0 items-center justify-between px-5 pt-5">
              <div className="text-black dark:text-white">
                <Logo />
              </div>

              <div className="flex items-center space-x-2">
                <ModeToggle />

                <IoIosClose
                  className="h-8 w-8 text-black dark:text-white"
                  onClick={() => setOpen(!open)}
                />
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="flex flex-col items-start justify-start gap-[14px] px-8 pt-10">
                {navItems.map((navItem, idx) => (
                  <MobileNavEntry
                    key={`nav-${idx}`}
                    item={navItem}
                    onNavigate={() => setOpen(false)}
                  />
                ))}
              </div>

              <div className="flex w-full flex-row items-start gap-2.5 px-8 py-4">
                <Button as={Link} href="/signup">
                  Sign Up
                </Button>

                <Button variant="simple" as={Link} href="/auth">
                  Login
                </Button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};
