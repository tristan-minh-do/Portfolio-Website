"use client";

import type { ReactNode } from "react";
import { aboutMenu, projectsMenu } from "./menus";
import { DesktopNavbar, DesktopNavbarAlt } from "./desktop-navbar";
import { MobileNavbar, MobileNavbarAlt } from "./mobile-navbar";

const navItems = [
  {
    title: "About",
    link: "/about/designer",
    menu: aboutMenu,
  },
  {
    title: "Projects",
    link: "/projects/productDes",
    menu: projectsMenu,
  },
  {
    title: "Contact",
    link: "/contact",
  },
];

const navClassName =
  "max-w-7xl fixed top-4 mx-auto inset-x-0 z-50 w-[95%] lg:w-full";

/**
 * One plain `<nav>` for the life of the page. Swapping to a Motion nav after
 * mount remounted the bar, replayed the entrance, and restarted the account
 * button.
 */
function PrimaryNavShell({ children }: { children: ReactNode }) {
  return (
    <nav aria-label="Primary" className={navClassName}>
      {children}
    </nav>
  );
}

export function NavBar() {
  return (
    <PrimaryNavShell>
      <div className="hidden md:block w-full">
        <DesktopNavbar navItems={navItems} />
      </div>
      <div className="flex h-full w-full items-center md:hidden">
        <MobileNavbar navItems={navItems} />
      </div>
    </PrimaryNavShell>
  );
}

export function NavBarAlt() {
  return (
    <PrimaryNavShell>
      <div className="hidden md:block w-full">
        <DesktopNavbarAlt navItems={navItems} />
      </div>
      <div className="flex h-full w-full items-center md:hidden">
        <MobileNavbarAlt navItems={navItems} />
      </div>
    </PrimaryNavShell>
  );
}
