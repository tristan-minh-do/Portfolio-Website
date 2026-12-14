/**
 * /auth — sign-in / sign-up form.
 */

import { getSEO } from "@/src/lib/seo";
import { AuthPage } from "@/src/components/sections/forms";

export const metadata = getSEO({
  title: "Sign in",
  path: "/auth",
  noIndex: true,
});

export default AuthPage;
