/**
 * /about/work — process, features, and timeline.
 */

import { getSEO } from "@/src/lib/seo";
import { WorkPage } from "@/src/components/features/ai-visibility/pages";

export const metadata = getSEO({
  title: "Work",
  path: "/about/work",
});

export default WorkPage;
