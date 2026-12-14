import { mkdirSync, readFileSync, unlinkSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";

const root = process.cwd();

function abs(rel) {
  return join(root, rel);
}

function write(rel, contents) {
  const file = abs(rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, contents.endsWith("\n") ? contents : contents + "\n");
  console.log("write", rel);
}

function del(rel) {
  const file = abs(rel);
  if (existsSync(file)) {
    unlinkSync(file);
    console.log("delete", rel);
  }
}

function read(rel) {
  return readFileSync(abs(rel), "utf8");
}

function sliceBetween(src, startToken, endToken) {
  const start = src.indexOf(startToken);
  if (start === -1) throw new Error(`missing start ${startToken}`);
  const end = endToken ? src.indexOf(endToken, start) : src.length;
  if (end === -1) throw new Error(`missing end ${endToken}`);
  return src.slice(start, end).trimEnd() + "\n";
}

function extractConst(src, name) {
  const start = src.search(new RegExp(`(?:export )?const ${name}\\b`));
  if (start === -1) throw new Error(`missing const ${name}`);
  let i = src.indexOf("\n", start);
  let depth = 0;
  let started = false;
  for (; i < src.length; i++) {
    const ch = src[i];
    if (ch === "{" || ch === "(") {
      depth++;
      started = true;
    } else if (ch === "}" || ch === ")") {
      depth--;
    } else if (ch === ";" && started && depth === 0) {
      return src.slice(start, i + 1);
    }
    if (started && depth === 0 && ch === "\n" && src[i + 1] === "\n") {
      return src.slice(start, i);
    }
  }
  return src.slice(start);
}

function extractFunctionLike(src, name) {
  const re = new RegExp(`(?:export )?(?:const|function) ${name}\\b`);
  const match = re.exec(src);
  if (!match) throw new Error(`missing ${name}`);
  const start = match.index;
  const from = src.slice(start);
  if (from.startsWith("function") || from.startsWith("export function")) {
    let i = src.indexOf("{", start);
    let depth = 0;
    for (; i < src.length; i++) {
      if (src[i] === "{") depth++;
      else if (src[i] === "}") {
        depth--;
        if (depth === 0) return src.slice(start, i + 1);
      }
    }
  }
  // arrow / const component
  let i = start;
  let depthParen = 0;
  let depthBrace = 0;
  let seenBody = false;
  for (; i < src.length; i++) {
    const ch = src[i];
    if (ch === "(") depthParen++;
    else if (ch === ")") depthParen--;
    else if (ch === "{") {
      depthBrace++;
      seenBody = true;
    } else if (ch === "}") {
      depthBrace--;
      if (seenBody && depthBrace === 0 && depthParen === 0) {
        let end = i + 1;
        if (src[end] === ";") end++;
        return src.slice(start, end);
      }
    }
  }
  throw new Error(`could not extract ${name}`);
}

function withClient(imports, body) {
  return `"use client";\n${imports}\n\n${body.trim()}\n`;
}

// ---------------------------------------------------------------------------
// 1. Agenforce icons: icons.tsx → icons/brand.tsx; barrel both sets
// ---------------------------------------------------------------------------
{
  let src = read("src/components/features/agenforce/icons.tsx");
  src = src.replace(
    `"use client";
import { Activity, BarChart3, FileText, Mail, ShieldCheck, Users } from "lucide-react";
import { cn } from "@/src/lib/utils";
import Image from "next/image";
import React, { useRef, useEffect, useState } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { IconSettings, IconSparkles, IconClock, IconClipboardData, IconFeatherFilled, IconFileDotsFilled, IconFilter2Search, IconPointerUp } from "@tabler/icons-react";
import { LogoIcon } from "@/src/components/features/agenforce/ui";
`,
    `"use client";
import type { SVGAttributes, SVGProps } from "react";
`,
  );
  src = src.replaceAll("React.SVGAttributes<SVGSVGElement>", "SVGAttributes<SVGSVGElement>");
  src = src.replaceAll("React.SVGProps<SVGSVGElement>", "SVGProps<SVGSVGElement>");
  write("src/components/features/agenforce/icons/brand.tsx", src);
  write(
    "src/components/features/agenforce/icons/index.ts",
    `"use client";
export * from "./brand";
export * from "./bento-icons";
`,
  );
  write(
    "src/components/features/agenforce/icons/bento-icons.tsx",
    `"use client";
import { Activity, BarChart3, FileText, Mail, ShieldCheck, Users } from "lucide-react";

export const FirstIcon = Mail;
export const SecondIcon = Users;
export const ThirdIcon = FileText;
export const FourthIcon = ShieldCheck;
export const FifthIcon = BarChart3;
export const RecentActivityIcon = Activity;
`,
  );
  del("src/components/features/agenforce/icons.tsx");
}

// ---------------------------------------------------------------------------
// 2. Animated beam: core + shared circle/icons + one file per demo
// ---------------------------------------------------------------------------
{
  const src = read("src/components/ui/animation/animated-beam.tsx");
  const core = src.slice(0, src.indexOf("/* --- src/components/sections/demos/animated-beam-demo.tsx --- */")).trimEnd();
  write("src/components/ui/animation/animated-beam/beam.tsx", core + "\n");

  const circle = `const Circle = forwardRef<
  HTMLDivElement,
  { className?: string; children?: React.ReactNode }
>(({ className, children }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "z-10 flex size-12 items-center justify-center rounded-full border-2 bg-white p-3 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]",
        className
      )}
    >
      {children}
    </div>
  )
})

Circle.displayName = "Circle"`;

  write(
    "src/components/ui/animation/animated-beam/circle.tsx",
    withClient(
      `import React, { forwardRef } from "react";
import { cn } from "@/src/lib/utils";`,
      `${circle}\n\nexport { Circle };`,
    ),
  );

  const iconsStart = src.indexOf("const Icons = {");
  const iconsEnd = src.indexOf("/* --- src/components/sections/demos/animated-beam-multi.tsx --- */");
  const icons = src.slice(iconsStart, iconsEnd).trimEnd().replace(/^const Icons/, "export const Icons");
  write(
    "src/components/ui/animation/animated-beam/icons.tsx",
    `"use client";\n${icons}\n`,
  );

  const demoFn = extractFunctionLike(src, "AnimatedBeamDemo");
  const classesType = `type Classes={\n  classNames: string\n}`;
  write(
    "src/components/ui/animation/animated-beam/demo.tsx",
    withClient(
      `import { useRef } from "react";
import { cn } from "@/src/lib/utils";
import { AnimatedBeam } from "./beam";
import { Circle } from "./circle";
import { Icons } from "./icons";`,
      `${classesType}\n\n${demoFn}`,
    ),
  );

  const multiFn = extractFunctionLike(src, "AnimatedBeamMultipleOutputDemo");
  write(
    "src/components/ui/animation/animated-beam/multi.tsx",
    withClient(
      `import { useRef } from "react";
import { cn } from "@/src/lib/utils";
import { AnimatedBeam } from "./beam";
import { Circle } from "./circle";
import { Icons } from "./icons";`,
      multiFn,
    ),
  );

  const biFn = extractFunctionLike(src, "AnimatedBeamDouble");
  write(
    "src/components/ui/animation/animated-beam/bi.tsx",
    withClient(
      `import { useRef } from "react";
import { AnimatedBeam } from "./beam";
import { Circle } from "./circle";
import { Icons } from "./icons";`,
      biFn,
    ),
  );

  const oneFn = extractFunctionLike(src, "AnimatedBeamSingle");
  write(
    "src/components/ui/animation/animated-beam/one.tsx",
    withClient(
      `import { useRef } from "react";
import { AnimatedBeam } from "./beam";
import { Circle } from "./circle";
import { Icons } from "./icons";`,
      oneFn,
    ),
  );

  write(
    "src/components/ui/animation/animated-beam/index.ts",
    `"use client";
export { AnimatedBeam } from "./beam";
export type { AnimatedBeamProps } from "./beam";
export { AnimatedBeamDemo } from "./demo";
export { AnimatedBeamMultipleOutputDemo } from "./multi";
export { AnimatedBeamDouble } from "./bi";
export { AnimatedBeamSingle } from "./one";
`,
  );
  del("src/components/ui/animation/animated-beam.tsx");
}

// ---------------------------------------------------------------------------
// 3. Navbar → layout/navbar/*.tsx
// ---------------------------------------------------------------------------
{
  const src = read("src/components/layout/navbar.tsx");
  const header = `"use client";\n\n`;
  const slices = [
    [
      "src/components/layout/navbar/logo.tsx",
      `import Link from "next/link";`,
      sliceBetween(src, "export const Logo", "/* ---------- nav button ---------- */"),
    ],
    [
      "src/components/layout/navbar/button.tsx",
      `import { cn } from "@/src/lib/utils";
import React from "react";`,
      sliceBetween(src, "export const Button:", "/* ---------- theme toggle ---------- */"),
    ],
    [
      "src/components/layout/navbar/theme-toggle.tsx",
      `import { cn } from "@/src/lib/utils";
import React from "react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { MoonIcon } from "lucide-react";
import { IconSunLow } from "@tabler/icons-react";`,
      sliceBetween(src, "export function ModeToggle()", "/* ---------- menus ---------- */"),
    ],
    [
      "src/components/layout/navbar/menus.tsx",
      `import Link from "next/link";
import type { ComponentType } from "react";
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
} from "@tabler/icons-react";`,
      sliceBetween(src, "export type NavMenuLink", "/* ---------- nav items ---------- */"),
    ],
    [
      "src/components/layout/navbar/nav-items.tsx",
      `import { cn } from "@/src/lib/utils";
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconChevronDown } from "@tabler/icons-react";
import { DesktopNavMenu, type NavMenu } from "./menus";`,
      sliceBetween(src, "type NavItemProps", "/* ---------- desktop / mobile bars ---------- */"),
    ],
    [
      "src/components/layout/navbar/bars.tsx",
      `import { cn } from "@/src/lib/utils";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { useMotionValueEvent, useScroll } from "motion/react";
import { IoIosMenu, IoIosClose } from "react-icons/io";
import { Logo } from "./logo";
import { Button } from "./button";
import { ModeToggle, ModeToggleAlt } from "./theme-toggle";
import { MobileNavMenu, type NavMenu } from "./menus";
import { NavBarItem, NavBarItemAlt } from "./nav-items";`,
      sliceBetween(src, "type NavBarItems", "/* ---------- public navbars ---------- */"),
    ],
    [
      "src/components/layout/navbar/navbars.tsx",
      `import { motion } from "motion/react";
import { aboutMenu, projectsMenu } from "./menus";
import { DesktopNavbar, DesktopNavbarAlt, MobileNavbar, MobileNavbarAlt } from "./bars";`,
      sliceBetween(src, "const navItems =", ""),
    ],
  ];

  for (const [rel, imports, body] of slices) {
    write(rel, header + imports + "\n\n" + body.trimStart());
  }

  write(
    "src/components/layout/navbar/index.ts",
    `"use client";
export { Logo } from "./logo";
export { Button } from "./button";
export { ModeToggle, ModeToggleAlt } from "./theme-toggle";
export type { NavMenu, NavMenuLink, NavMenuFeature, NavMenuFooterLink } from "./menus";
export { aboutMenu, projectsMenu, DesktopNavMenu, MobileNavMenu } from "./menus";
export { NavBarItem, NavBarItemAlt } from "./nav-items";
export { DesktopNavbar, DesktopNavbarAlt, MobileNavbar, MobileNavbarAlt } from "./bars";
export { NavBar, NavBarAlt } from "./navbars";
`,
  );
  del("src/components/layout/navbar.tsx");
}

// ---------------------------------------------------------------------------
// 4. Agency general icons → smaller files
// ---------------------------------------------------------------------------
{
  const src = read("src/components/features/agency/icons/general.tsx");
  const groups = {
    "media.tsx": ["MicIcon", "ThunderIcon", "FlashIcon"],
    "arrows.tsx": ["ChevronRightIcon", "ArrowRightLongerIcon", "RightArrow", "UpArrowIcon"],
    "social.tsx": ["CopyRightIcon", "XformerlyTwitter", "LinkedIn", "Instagram"],
    "objects.tsx": [
      "QuoteIcon",
      "DoorsOpenIcon",
      "DocsIcon",
      "HandsIcon",
      "DimondIcon",
      "ChipIcon",
      "NodeLines",
      "CubeIcon",
    ],
    "messaging.tsx": ["MessageIcon", "MessageSend", "HandShakeIocn", "CallIcon", "PaperClipIcon", "PlusIcon"],
    "status.tsx": ["GreenCheckIcon", "WarningIcon"],
  };

  const header = `"use client";
import type { SVGProps } from "react";
`;

  for (const [file, names] of Object.entries(groups)) {
    const bodies = names.map((name) => {
      let block = extractFunctionLike(src, name);
      block = block.replace("React.SVGProps<SVGSVGElement>", "SVGProps<SVGSVGElement>");
      if (!block.startsWith("export ")) block = "export " + block;
      return block;
    });
    write(`src/components/features/agency/icons/general/${file}`, header + "\n" + bodies.join("\n\n") + "\n");
  }

  write(
    "src/components/features/agency/icons/general/index.ts",
    `"use client";
export { MicIcon, ThunderIcon, FlashIcon } from "./media";
export { ChevronRightIcon, ArrowRightLongerIcon, RightArrow, UpArrowIcon } from "./arrows";
export { CopyRightIcon, XformerlyTwitter, LinkedIn, Instagram } from "./social";
export {
  QuoteIcon,
  DoorsOpenIcon,
  DocsIcon,
  HandsIcon,
  DimondIcon,
  ChipIcon,
  NodeLines,
  CubeIcon,
} from "./objects";
export { MessageIcon, MessageSend, HandShakeIocn, CallIcon, PaperClipIcon, PlusIcon } from "./messaging";
export { GreenCheckIcon, WarningIcon } from "./status";
export { agencyTheme as THEME } from "@/src/theme";
`,
  );
  del("src/components/features/agency/icons/general.tsx");
}

console.log("done splits");
