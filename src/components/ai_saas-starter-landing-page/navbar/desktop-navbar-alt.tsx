"use client";

import { Logo } from "../Logo";
import { Button } from "../button";
import { NavBarItem, NavBarItemAlt } from "./navbar-item";
import { useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/src/lib/utils";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ModeToggle } from "../mode-toggle";
import { ModeToggleAlt } from "../mode-toggle-alt";
import type { NavMenu } from "./nav-menu";

type Props = {
  navItems: {
    link: string;
    title: string;
    target?: "_blank";
    menu?: NavMenu;
  }[];
};

export const DesktopNavbarAlt = ({ navItems }: Props) => {
  const { scrollY } = useScroll();
  const pathname = usePathname();

  const [showBackground, setShowBackground] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const syncBackground = () =>
      setShowBackground(window.scrollY > 100);

    syncBackground();

    const frame = window.requestAnimationFrame(syncBackground);

    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  useMotionValueEvent(scrollY, "change", (value) => {
    setShowBackground(value > 100);
  });

  return (
    <div
      className={cn(
        "w-full flex relative justify-between px-4 py-2 rounded-full transition duration-200",
        showBackground
          ? "bg-neutral-50 dark:bg-neutral-900 shadow-[0px_-2px_0px_0px_var(--neutral-100),0px_2px_0px_0px_var(--neutral-100)] dark:shadow-[0px_-2px_0px_0px_0px_var(--neutral-800),0px_2px_0px_0px_var(--neutral-800)]"
          : "bg-transparent"
      )}
    >
      <div className="flex flex-row gap-2 items-center">
        <div
          className={cn(
            "flex items-center",
            showBackground
              ? "text-black dark:text-white"
              : "text-dark mix-blend-difference"
          )}
        >
          <Logo />
        </div>

        <div className="flex items-center gap-1.5">
          {navItems.map((item) => (
            <NavBarItemAlt
              href={item.link}
              key={item.title}
              target={item.target}
              onHover={setHovered}
              menu={item.menu}
            >
              {item.title}
            </NavBarItemAlt>
          ))}
        </div>
      </div>

      <div className="flex space-x-2 items-center">
        <ModeToggleAlt background={showBackground}/>

        <Button background={showBackground} variant="alternative" as={Link} href="/login">
          Login
        </Button>

        <Button as={Link} href="/">
          Back Home
        </Button>
      </div>
    </div>
  );
};