/**
 * /projects/devAI — AI product overview.
 */

import { getSEO } from "@/src/lib/seo";
import { DevAIPage } from "@/src/components/features/ai-visibility/pages";

export const metadata = getSEO({
  title: "Dev AI",
  path: "/projects/devAI",
});

export default DevAIPage;
