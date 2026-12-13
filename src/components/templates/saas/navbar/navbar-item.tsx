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

function matchesPath(pathname: string | null, href: string) {
  if (!pathname || href === "#") return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function isNavItemActive(pathname: string | null, href: string, menu?: NavMenu, active?: boolean) {
  if (active || matchesPath(pathname, href)) return true;
  if (!menu) return false;

  const hrefs = [
    ...menu.columns.flat().map((item) => item.href),
    ...(menu.footer?.links.map((item) => item.href) ?? []),
    ...(menu.feature ? [menu.feature.href] : []),
  ];

  return hrefs.some((itemHref) => matchesPath(pathname, itemHref));
}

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
  const isActive = isNavItemActive(pathname, href, menu, active);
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
  const isActive = isNavItemActive(pathname, href, menu, active);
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
      {hasSubItems ? (
        <button
          type="button"
          onMouseEnter={() => onHover?.(href)}
          onMouseLeave={() => onHover?.(null)}
          aria-expanded={open}
          aria-haspopup="menu"
          className={cn(
            "group pointer-events-none flex items-center justify-center text-sm leading-[110%] px-4 py-2 rounded-md relative [&_*]:pointer-events-none",
            className,
          )}
        >
          <span className={labelClass}>
            {children}
            <IconChevronDown
              className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
            />
          </span>
        </button>
      ) : (
        <Link
          href={href}
          onMouseEnter={() => onHover?.(href)}
          onMouseLeave={() => onHover?.(null)}
          className={cn(
            "group flex items-center justify-center text-sm leading-[110%] px-4 py-2 rounded-md relative",
            className,
          )}
          target={target}
        >
          <span className={labelClass}>{children}</span>
        </Link>
      )}
      {hasSubItems && open && menu && (
        <div className="absolute top-full left-0 z-50 pt-3">
          <DesktopNavMenu menu={menu} />
        </div>
      )}
    </div>
  );
}