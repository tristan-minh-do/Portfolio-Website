"use client";

import Link from "next/link";

export const Logo = () => {
  return (
    <Link
      href="/"
      className="type-nav relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-inherit"
    >
      <svg
        viewBox="0 0 557.43 744.11"
        fill="currentColor"
        aria-hidden="true"
        className="me-3 h-5 w-auto shrink-0"
      >
        <path d="M557.43,321.06l-406.56,284.42h-43.8l313.02-218.87c82.18-54.25,137.32-154.36,137.34-268.9V0H0v117.65c0,123.17,63.75,229.68,156.33,280.41l117.21-82c-78.03-3.23-160.03-79.03-160.03-198.41,0-4.67.13-9.27.37-13.81h329.68c.25,4.53.37,9.14.37,13.81,0,81.38-38.1,142.5-87.07,174.2l.04.07-171.63,119.79.38.15L0,541.74v138.6h0S0,711.02,0,711.02v33.09h557.43v-138.63h-208.55l208.55-145.9v-138.52Z" />
      </svg>

      <span className="font-medium text-inherit">
      Portfolio
      </span>
    </Link>
  );
};
