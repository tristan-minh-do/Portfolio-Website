/**
 * /contact — contact form.
 */

import { getSEO } from "@/src/lib/seo";
import { ContactPage } from "@/src/components/sections/forms";

export const metadata = getSEO({
  title: "Contact",
  path: "/contact",
});

export default ContactPage;
