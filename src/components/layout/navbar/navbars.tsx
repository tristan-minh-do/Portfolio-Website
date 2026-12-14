"use client";

import { motion } from "motion/react";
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

export function NavBar() {
  return (
    <motion.nav
      aria-label="Primary"
      initial={{
        y: -80,
      }}
      animate={{
        y: 0,
      }}
      transition={{
        ease: [0.6, 0.05, 0.1, 0.9],
        duration: 0.8,
      }}
      className="max-w-7xl fixed top-4 mx-auto inset-x-0 z-50 w-[95%] lg:w-full"
    >
      <div className="hidden lg:block w-full">
        <DesktopNavbar navItems={navItems} />
      </div>
      <div className="flex h-full w-full items-center lg:hidden ">
        <MobileNavbar navItems={navItems} />
      </div>
    </motion.nav>
  );
}

export function NavBarAlt() {
  return (
    <motion.nav
      aria-label="Primary"
      initial={{
        y: -80,
      }}
      animate={{
        y: 0,
      }}
      transition={{
        ease: [0.6, 0.05, 0.1, 0.9],
        duration: 0.8,
      }}
      className="max-w-7xl fixed top-4 mx-auto inset-x-0 z-50 w-[95%] lg:w-full"
    >
      <div className="hidden lg:block w-full">
        <DesktopNavbarAlt navItems={navItems} />
      </div>
      <div className="flex h-full w-full items-center lg:hidden ">
        <MobileNavbarAlt navItems={navItems} />
      </div>
    </motion.nav>
  );
}
