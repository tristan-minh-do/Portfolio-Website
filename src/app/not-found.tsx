import type { Metadata } from "next";

import { NotFoundPage } from "@/src/components/ui/feedback/not-found-page";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundPage />;
}
