"use client";

import { cn } from "@/src/lib/utils";
import { useState } from "react";
import Link from "next/link";
import { Logo } from "./logo";
import { Button } from "./button";
import { ModeToggle, ModeToggleAlt } from "./theme-toggle";
import { NavBarItem, NavBarItemAlt } from "./nav-items";
import { useNavbarBackground } from "./use-navbar-background";
import type { NavBarItems } from "./types";

export const DesktopNavbar = ({ navItems }: { navItems: NavBarItems }) => {
  const showBackground = useNavbarBackground();
  const [, setHovered] = useState<string | null>(null);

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
              : "text-white mix-blend-difference"
          )}
        >
          <Logo />
        </div>

        <div className="flex items-center gap-1.5">
          {navItems.map((item) => (
            <NavBarItem
              href={item.link}
              key={item.title}
              target={item.target}
              onHover={setHovered}
              menu={item.menu}
            >
              {item.title}
            </NavBarItem>
          ))}
        </div>
      </div>

      <div className="flex space-x-2 items-center">
        <ModeToggle />

        <Button variant="simple" as={Link} href="/auth">
          Login
        </Button>

        <Button as={Link} href="/">
          Back Home
        </Button>
      </div>
    </div>
  );
};

export const DesktopNavbarAlt = ({ navItems }: { navItems: NavBarItems }) => {
  const showBackground = useNavbarBackground();
  const [, setHovered] = useState<string | null>(null);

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

        <Button background={showBackground} variant="alternative" as={Link} href="/auth">
          Login
        </Button>

        <Button as={Link} href="/">
          Back Home
        </Button>
      </div>
    </div>
  );
};
