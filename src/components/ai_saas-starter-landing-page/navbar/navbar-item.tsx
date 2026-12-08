"use client";

import { cn } from "@/src/lib/utils";
import Link from "next/link";
import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

type Props = {
  href: string;
  children: ReactNode;
  active?: boolean;
  className?: string;
  target?: "_blank";
  showBackground?: boolean;
  onHover?: (href: string | null) => void;
};

export function NavBarItem({
  children,
  href,
  active,
  target,
  className,
  showBackground,
  onHover,
}: Props) {
  const pathname = usePathname();
  const isActive = active || pathname?.includes(href);

  return (
    <Link
      href={href}
      onMouseEnter={() => onHover?.(href)}
      onMouseLeave={() => onHover?.(null)}
      className={cn(
        "flex items-center justify-center text-sm leading-[110%] px-4 py-2 rounded-md relative",
        className
      )}
      target={target}
    >
      {showBackground && (
        <motion.div
          layoutId="navbar-item-background"
          className="absolute inset-0 bg-[#F5F5F5] dark:bg-neutral-800 rounded-md"
          transition={{
            type: "spring",
            bounce: 0.2,
            duration: 0.6,
          }}
        />
      )}

      <span
        className={cn(
          "relative z-10 transition-opacity duration-200",
          showBackground
            ? "text-black dark:text-white mix-blend-normal opacity-100"
            : "text-white mix-blend-difference",
          !showBackground && !isActive && "opacity-70"
        )}
      >
        {children}
      </span>
    </Link>
  );
}