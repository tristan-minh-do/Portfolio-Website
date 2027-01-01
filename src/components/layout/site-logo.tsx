"use client";

import Image from "next/image";
import Link from "next/link";

import { cn } from "@/src/lib/utils";

export const Logo = ({ className }: { className?: string }) => {
  return (
    <Link href="/" className={cn("", className)}>
      <Image
        src="/logo.webp"
        height={50}
        width={50}
        alt="Logo"
        className={cn("block", className)}
      />
    </Link>
  );
};
