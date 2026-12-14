/**
 * /miscellaneous — component collection.
 */

import { getSEO } from "@/src/lib/seo";
import { MiscellaneousPage } from "@/src/components/layout/sidebar";

export const metadata = getSEO({
  title: "Miscellaneous",
  path: "/miscellaneous",
  noIndex: true,
});

export default MiscellaneousPage;
