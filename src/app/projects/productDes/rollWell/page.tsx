/**
 * /projects/productDes/rollWell — Roll Well product document.
 */

import { getSEO } from "@/src/lib/seo";
import { ProductDesDocumentPage } from "@/src/components/features/documents/pages";

export const metadata = getSEO({
  title: "Roll Well",
  path: "/projects/productDes/rollWell",
});

export default function RollWellPage() {
  return <ProductDesDocumentPage project="rollWell" />;
}
