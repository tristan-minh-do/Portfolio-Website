/**
 * /projects/devAI/vibeData — Agenforce + beam / compare demos.
 */
import { auth } from "@clerk/nextjs/server"
// This is a server compoonent so we can use this, and it's not provided by the ClerkProvider
// but from the Clerk server itself 
// Rather than an API call, this is automatic import 

import { getSEO } from "@/src/lib/seo";
import { VibeDataPage } from "@/src/components/features/agenforce/pages";

export const metadata = getSEO({
  title: "Vibe Data",
  path: "/projects/devAI/vibeData",
});

export default async function Page() {
  const {userId, sessionId, isAuthenticated, getToken } = await auth();
  const token = await Promise.resolve(getToken())
  console.log(isAuthenticated? (userId + sessionId + token) : "Null. not logged in.")

  await auth.protect()
  return <VibeDataPage />
}
