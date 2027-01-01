"use client";

import Link from "next/link";

import { Container } from "@/src/components/ui/primitives/container";
import { CopyRightIcon } from "@/src/components/ui/icons/social";
import { Logo } from "@/src/components/layout/site-logo";
import { BorderBeam } from "@/src/components/ui/effects/border-beam";
import { Lens } from "@/src/components/ui/effects/lens";

const data = {
  About: [
    { label: "About Me", href: "/about/designer" },
    { label: "About my Work", href: "/about/work" },
    { label: "About my Vision", href: "/about/vision" },
  ],
  Projects: [
    { label: "Product Design", href: "/projects/productDes" },
    { label: "Website Development", href: "/projects/webDev" },
    { label: "Software Development", href: "/projects/devAI" },
  ],
};

export const Footer = () => {
  return (
    <footer aria-label="Site footer" className="bg-black relative overflow-hidden">
      <Lens className="w-full rounded-none">
        <Container className="flex flex-col gap-30 pt-20 pb-10">
          <div className="relative z-10 flex flex-col items-center justify-center gap-18">
            <div className="w-full justify-between flex">
              <Logo className="size-8" />
              <div className="grid grid-cols-2 gap-10 md:grid-cols-2 md:gap-10">
                {Object.entries(data).map(([key, value]) => (
                  <div key={key} className="flex flex-col gap-4">
                    <h3 className="type-caption">
                      {key}
                    </h3>
                    <ul className="flex flex-col gap-4">
                      {value.map((item, index) => (
                        <li key={index}>
                          <Link
                            href={item.href}
                            className="type-nav text-white hover:underline"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex w-full">
              <span className="flex items-center gap-1">
                <CopyRightIcon />
                <span className="type-subcaption">
                  2026 Tristan Do. All rights reserved.
                </span>
              </span>
            </div>
          </div>
        </Container>
      </Lens>
    </footer>
  );
};
