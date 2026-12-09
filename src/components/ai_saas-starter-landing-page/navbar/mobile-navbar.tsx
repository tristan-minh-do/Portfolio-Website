"use client";

import { cn } from "@/src/lib/utils";
import { IconChevronDown } from "@tabler/icons-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { IoIosMenu } from "react-icons/io";
import { IoIosClose } from "react-icons/io";
import { Button } from "../button";
import { Logo } from "../Logo";
import { useMotionValueEvent, useScroll } from "motion/react";
import { ModeToggle } from "../mode-toggle";
import { usePathname } from "next/navigation";
import { MobileNavMenu, type NavMenu } from "./nav-menu";

type NavItem = {
  link: string;
  title: string;
  menu?: NavMenu;
};

export const MobileNavbar = ({ navItems }: { navItems: NavItem[] }) => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const { scrollY } = useScroll();

  const [showBackground, setShowBackground] = useState(false);

  useEffect(() => {
    const syncBackground = () => setShowBackground(window.scrollY > 100);
    syncBackground();
    const frame = window.requestAnimationFrame(syncBackground);
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  useMotionValueEvent(scrollY, "change", (value) => {
    if (value > 100) {
      setShowBackground(true);
    } else {
      setShowBackground(false);
    }
  });

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
    };
  }, [open]);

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

                <Button variant="simple" as={Link} href="/login">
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

function MobileNavEntry({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  if (!item.menu) {
    return (
      <Link href={item.link} onClick={onNavigate} className="relative">
        <span className="block text-[26px] text-black dark:text-white">{item.title}</span>
      </Link>
    );
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex items-center gap-2">
        <Link href={item.link} onClick={onNavigate} className="relative">
          <span className="block text-[26px] text-black dark:text-white">{item.title}</span>
        </Link>
        <button
          type="button"
          aria-expanded={expanded}
          aria-label={`${expanded ? "Hide" : "Show"} ${item.title} pages`}
          onClick={() => setExpanded((current) => !current)}
          className="text-black dark:text-white"
        >
          <IconChevronDown
            className={cn("size-5 transition-transform duration-200", expanded && "rotate-180")}
          />
        </button>
      </div>
      {expanded && <MobileNavMenu menu={item.menu} onNavigate={onNavigate} />}
    </div>
  );
}