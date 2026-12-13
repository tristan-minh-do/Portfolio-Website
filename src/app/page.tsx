/**
 * / — agency home.
 */

import { getSEO } from "@/src/lib/seo";
import { HomePage } from "@/src/components/features/agency/pages";

export const metadata = getSEO({
  title: "Design and Development Agency",
  path: "/",
});

export default HomePage;
