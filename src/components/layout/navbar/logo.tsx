"use client";

import Link from "next/link";

export const Logo = () => {
  return (
    <Link
      href="/"
      className="type-nav relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-inherit"
    >
      <div className="h-5 w-6 bg-current rounded-br-lg rounded-tr-sm rounded-tl-lg rounded-bl-sm" />

      <span className="font-medium text-inherit">
        Every AI
      </span>
    </Link>
  );
};
