import {
  IconArrowRight,
  IconBook,
  IconCode,
  IconCube,
  IconPalette,
  IconPhoto,
  IconRocket,
  IconSparkles,
  IconUsers,
} from "@tabler/icons-react";
import Link from "next/link";
import type { ComponentType } from "react";

export type NavMenuLink = {
  title: string;
  description: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
};

export type NavMenuFeature = {
  title: string;
  description: string;
  href: string;
  image: string;
};

export type NavMenuFooterLink = {
  title: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
};

export type NavMenu = {
  columnHeadings: string[];
  columns: NavMenuLink[][];
  feature?: NavMenuFeature;
  footer?: {
    label: string;
    links: NavMenuFooterLink[];
  };
};

const FEATURE_IMAGE =
  "https://assets.aceternity.com/components/hero-section-with-shadow-and-scales.webp";

export const aboutMenu: NavMenu = {
  columnHeadings: ["Studio"],
  columns: [
    [
      {
        title: "About Me",
        description: "The point of view behind the work",
        href: "/about/designer",
        icon: IconSparkles,
      },
      {
        title: "About my Work",
        description: "How the studio got here",
        href: "/about/work",
        icon: IconBook,
      },
      {
        title: "About my Vision",
        description: "Who is in the room",
        href: "/about/vision",
        icon: IconUsers,
      },
    ],
  ],
  footer: {
    label: "Studio",
    links: [
      { title: "Work", href: "/about/work", icon: IconBook },
      { title: "Vision", href: "/about/vision", icon: IconUsers },
    ],
  },
};

export const projectsMenu: NavMenu = {
  columnHeadings: ["Selected work", "Services"],
  columns: [
    [
      {
        title: "Product Design",
        description: "Type, color, and components",
        href: "/projects/productDes",
        icon: IconPalette,
      },
      {
        title: "Web Development",
        description: "Product sites and case studies",
        href: "/projects/webDev",
        icon: IconCode,
      },
      {
        title: "Software Development",
        description: "A single screen with one job",
        href: "/projects/devAI",
        icon: IconRocket,
      },
    ],
    [
      {
        title: "Photography",
        description: "Stills and collections",
        href: "/miscellaneous#photography-heading",
        icon: IconPhoto,
      },
      {
        title: "3D CAD",
        description: "Models and studies",
        href: "/miscellaneous#cad-heading",
        icon: IconCube,
      },
    ],
  ],
  feature: {
    title: "Introducing the latest case study",
    description: "A full-bleed walkthrough of a recent launch, from the first frame to the last.",
    href: "#",
    image: FEATURE_IMAGE,
  },
  footer: {
    label: "Latest",
    links: [
      { title: "Case study", href: "#", icon: IconArrowRight },
      { title: "Product design", href: "/projects/productDes", icon: IconPalette },
      { title: "Web", href: "/projects/webDev", icon: IconCode },
    ],
  },
};

export function DesktopNavMenu({ menu }: { menu: NavMenu }) {
  const [primary, ...secondary] = menu.columns;

  return (
    <div
      role="menu"
      className="overflow-hidden rounded-2xl bg-[#ececec] p-2 shadow-[0_16px_50px_rgba(0,0,0,0.12)] dark:bg-neutral-950 dark:shadow-[0_16px_50px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-stretch gap-1">
        {primary && (
          <DetailColumn heading={menu.columnHeadings[0]} items={primary} />
        )}
        {secondary.map((items, index) => (
          <PlainColumn
            key={menu.columnHeadings[index + 1]}
            heading={menu.columnHeadings[index + 1]}
            items={items}
          />
        ))}
      </div>
      {menu.footer && <MenuFooter footer={menu.footer} />}
    </div>
  );
}

function DetailColumn({ heading, items }: { heading: string; items: NavMenuLink[] }) {
  return (
    <div className="w-80 rounded-xl bg-white p-2 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_20px_rgba(0,0,0,0.05)] dark:bg-neutral-900">
      <p className="px-2 pt-1.5 pb-2 text-sm text-neutral-500 dark:text-neutral-400">{heading}</p>
      <ul role="list" className="grid">
        {items.map((item) => (
          <li key={item.title}>
            <Link
              href={item.href}
              role="menuitem"
              className="group flex items-start gap-3 rounded-lg px-2 py-2 hover:bg-neutral-50 dark:hover:bg-white/6"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 shadow-sm ring-1 ring-black/5 dark:bg-neutral-800 dark:ring-white/10">
                <item.icon className="size-4 text-neutral-600 dark:text-neutral-300" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-neutral-900 dark:text-white">{item.title}</p>
                {item.description && (
                  <p className="text-[13px] leading-snug text-neutral-500 dark:text-neutral-400">
                    {item.description}
                  </p>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PlainColumn({ heading, items }: { heading: string; items: NavMenuLink[] }) {
  return (
    <div className="w-56 p-2">
      <p className="px-2 pt-1.5 pb-2 text-sm text-neutral-500 dark:text-neutral-400">{heading}</p>
      <ul role="list" className="grid">
        {items.map((item) => (
          <li key={item.title}>
            <Link
              href={item.href}
              role="menuitem"
              className="group flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-black/5 dark:hover:bg-white/8"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/5 dark:bg-neutral-700 dark:ring-white/10">
                <item.icon className="size-4 text-neutral-700 dark:text-neutral-200" />
              </div>
              <p className="text-sm font-medium text-neutral-800 dark:text-neutral-100">{item.title}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MenuFooter({ footer }: { footer: NonNullable<NavMenu["footer"]> }) {
  return (
    <div className="mt-1 flex items-center justify-between gap-6 border-t border-black/5 px-3 py-2.5 dark:border-white/10">
      <p className="text-sm text-neutral-500 dark:text-neutral-400">{footer.label}</p>
      <div className="flex items-center gap-4">
        {footer.links.map((link) => (
          <Link
            key={link.title}
            href={link.href}
            className="flex items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
          >
            <link.icon className="size-4" />
            {link.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function MobileNavMenu({ menu, onNavigate }: { menu: NavMenu; onNavigate: () => void }) {
  const groups = menu.columns.map((items, index) => ({
    heading: menu.columnHeadings[index],
    items,
  }));

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {groups.map((group) => (
        <div key={group.heading}>
          <p className="px-1 pb-1 text-xs font-medium tracking-wide text-neutral-400 uppercase dark:text-neutral-500">
            {group.heading}
          </p>
          <div className="flex flex-col">
            {group.items.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                onClick={onNavigate}
                className="flex items-center gap-3 rounded-lg px-1 py-2"
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-neutral-100 ring-1 ring-black/5 dark:bg-neutral-800 dark:ring-white/10">
                  <item.icon className="size-4 text-neutral-500 dark:text-neutral-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-neutral-800 dark:text-neutral-100">{item.title}</p>
                  <p className="text-xs text-neutral-400 dark:text-neutral-500">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
      {menu.feature && (
        <Link
          href={menu.feature.href}
          onClick={onNavigate}
          className="mt-1 flex items-center gap-3 rounded-lg px-1 py-2"
        >
          <img
            src={menu.feature.image}
            alt=""
            className="size-10 shrink-0 rounded-md object-cover"
          />
          <div className="min-w-0">
            <p className="text-sm font-medium text-neutral-800 dark:text-neutral-100">{menu.feature.title}</p>
            <p className="text-xs text-neutral-400 dark:text-neutral-500">Read more</p>
          </div>
        </Link>
      )}
    </div>
  );
}
