/**
 * /projects/webDev — web development case studies.
 */

import { getSEO } from "@/src/lib/seo";
import { WebDevPage } from "@/src/components/features/documents/pages";

export const metadata = getSEO({
  title: "Web development",
  path: "/projects/webDev",
});

export default WebDevPage;
