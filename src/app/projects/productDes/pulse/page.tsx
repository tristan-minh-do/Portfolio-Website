/**
 * /projects/productDes/pulse — Pulse product document.
 */

import { getSEO } from "@/src/lib/seo";
import { ProductDesDocumentPage } from "@/src/components/features/documents/pages";

export const metadata = getSEO({
  title: "Pulse",
  path: "/projects/productDes/pulse",
});

export default function PulsePage() {
  return <ProductDesDocumentPage project="pulse" />;
}
