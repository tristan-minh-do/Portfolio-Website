import type { SVGProps } from "react";

export function KestrelMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M12 2.5 20.25 7.25v9.5L12 21.5l-8.25-4.75v-9.5Z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </svg>
  );
}
