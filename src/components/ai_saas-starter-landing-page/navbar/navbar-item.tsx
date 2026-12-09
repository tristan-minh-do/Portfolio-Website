"use client";

import { cn } from "@/src/lib/utils";
import { IconChevronDown } from "@tabler/icons-react";
import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { DesktopNavMenu, type NavMenu } from "./nav-menu";

type Props = {
  href: string;
  children: ReactNode;
  active?: boolean;
  className?: string;
  target?: "_blank";
  onHover?: (href: string | null) => void;
  menu?: NavMenu;
};

export function NavBarItem({
  children,
  href,
  active,
  target,
  className,
  onHover,
  menu,
}: Props) {
  const pathname = usePathname();
  const isActive =
    active || pathname === href || pathname?.startsWith(`${href}/`);
  const labelClass = cn(
    "relative z-10 inline-flex items-center gap-1 text-white mix-blend-difference transition-opacity duration-200",
    isActive ? "opacity-100" : "opacity-70 group-hover:opacity-100",
  );

  return (
    <NavItemFrame href={href} target={target} className={className} onHover={onHover} menu={menu} labelClass={labelClass}>
      {children}
    </NavItemFrame>
  );
}

export function NavBarItemAlt({
  children,
  href,
  active,
  target,
  className,
  onHover,
  menu,
}: Props) {
  const pathname = usePathname();
  const isActive =
    active || pathname === href || pathname?.startsWith(`${href}/`);
  const labelClass = cn(
    "relative z-10 inline-flex items-center gap-1 text-black transition-opacity duration-200 dark:text-white",
    isActive ? "opacity-100" : "opacity-70 group-hover:opacity-100",
  );

  return (
    <NavItemFrame href={href} target={target} className={className} onHover={onHover} menu={menu} labelClass={labelClass}>
      {children}
    </NavItemFrame>
  );
}

function NavItemFrame({
  href,
  target,
  className,
  onHover,
  menu,
  labelClass,
  children,
}: Props & { labelClass: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const hasSubItems = !!menu;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div
      className="relative"
      onMouseEnter={() => hasSubItems && setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => hasSubItems && setOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <Link
        href={href}
        onMouseEnter={() => onHover?.(href)}
        onMouseLeave={() => onHover?.(null)}
        aria-expanded={hasSubItems ? open : undefined}
        aria-haspopup={hasSubItems ? "menu" : undefined}
        className={cn(
          "group flex items-center justify-center text-sm leading-[110%] px-4 py-2 rounded-md relative",
          className,
        )}
        target={target}
      >
        <span className={labelClass}>
          {children}
          {hasSubItems && (
            <IconChevronDown
              className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
            />
          )}
        </span>
      </Link>
      {hasSubItems && open && menu && (
        <div className="absolute top-full left-0 z-50 pt-3">
          <DesktopNavMenu menu={menu} />
        </div>
      )}
    </div>
  );
}