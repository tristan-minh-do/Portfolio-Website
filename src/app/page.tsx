/**
 * / — agency home.
 */

import { getSEO } from "@/src/lib/seo";
import { HomePage } from "@/src/components/features/agency/pages";

export const metadata = getSEO({
  title: "Portfolio - Tristan Do",
  path: "/",
});

export default HomePage;
