/**
 * /projects/productDes/urborist — Urborist product document.
 */

import { getSEO } from "@/src/lib/seo";
import { ProductDesDocumentPage } from "@/src/components/features/documents/pages";

export const metadata = getSEO({
  title: "Urborist",
  path: "/projects/productDes/urborist",
});

export default function UrboristPage() {
  return <ProductDesDocumentPage project="urborist" />;
}
