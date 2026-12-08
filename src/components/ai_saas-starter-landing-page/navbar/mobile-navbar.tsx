"use client";

import { cn } from "@/src/lib/utils";
import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import { IoIosMenu } from "react-icons/io";
import { IoIosClose } from "react-icons/io";
import { Button } from "../button";
import { Logo } from "../Logo";
import { useMotionValueEvent, useScroll } from "motion/react";
import { ModeToggle } from "../mode-toggle";
import { usePathname } from "next/navigation";

type NavItem = {
  link: string;
  title: string;
  children?: NavItem[];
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

      {open && (
        <div className="fixed inset-0 bg-white dark:bg-black z-50 flex flex-col items-start justify-start space-y-10 pt-5 text-xl text-zinc-600 transition duration-200 hover:text-zinc-800">
          <div className="flex items-center justify-between w-full px-5">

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

          <div className="flex flex-col items-start justify-start gap-[14px] px-8">
            {navItems.map((navItem, idx) => (
              <Fragment key={`nav-${idx}`}>
                {navItem.children && navItem.children.length > 0 ? (
                  <>
                    {navItem.children.map((childNavItem, idx) => (
                      <Link
                        key={`link=${idx}`}
                        href={childNavItem.link}
                        onClick={() => setOpen(false)}
                        className="relative max-w-[15rem] text-left text-2xl"
                      >
                        <span className="block text-black dark:text-white">
                          {childNavItem.title}
                        </span>
                      </Link>
                    ))}
                  </>
                ) : (
                  <Link
                    key={`link=${idx}`}
                    href={navItem.link}
                    onClick={() => setOpen(false)}
                    className="relative"
                  >
                    <span className="block text-[26px] text-black dark:text-white">
                      {navItem.title}
                    </span>
                  </Link>
                )}
              </Fragment>
            ))}
          </div>

          <div className="flex flex-row w-full items-start gap-2.5 px-8 py-4">
            <Button as={Link} href="/signup">
              Sign Up
            </Button>

            <Button variant="simple" as={Link} href="/login">
              Login
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};