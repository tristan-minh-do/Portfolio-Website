"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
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

const navTransition = {
  ease: [0.6, 0.05, 0.1, 0.9] as const,
  duration: 0.8,
};

/**
 * SSR must render a plain `<nav>` (no Motion transform). Motion previously
 * stamped `translateY(-80px)` on the server and never settled to `y: 0`, which
 * parked the chrome off-screen and could also break hydration so mobile menu
 * clicks never reached React. Mount first, then play the entrance on the client.
 */
function PrimaryNavShell({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <nav aria-label="Primary" className={navClassName}>
        {children}
      </nav>
    );
  }

  return (
    <motion.nav
      aria-label="Primary"
      className={navClassName}
      initial={reduce === false ? { y: -80 } : false}
      animate={{ y: 0 }}
      transition={reduce === false ? navTransition : { duration: 0 }}
    >
      {children}
    </motion.nav>
  );
}

export function NavBar() {
  return (
    <PrimaryNavShell>
      <div className="hidden lg:block w-full">
        <DesktopNavbar navItems={navItems} />
      </div>
      <div className="flex h-full w-full items-center lg:hidden ">
        <MobileNavbar navItems={navItems} />
      </div>
    </PrimaryNavShell>
  );
}

export function NavBarAlt() {
  return (
    <PrimaryNavShell>
      <div className="hidden lg:block w-full">
        <DesktopNavbarAlt navItems={navItems} />
      </div>
      <div className="flex h-full w-full items-center lg:hidden ">
        <MobileNavbarAlt navItems={navItems} />
      </div>
    </PrimaryNavShell>
  );
}
