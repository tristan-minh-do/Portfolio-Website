/**
 * /meeting-notes-landing-page — Parley marketing page.
 */

import { getSEO } from "@/src/lib/seo";
import { MeetingNotesLandingPage } from "@/src/components/features/meeting-notes/landing/pages";

export const metadata = getSEO({
  title: "Meeting notes",
  path: "/meeting-notes-landing-page",
});

export default MeetingNotesLandingPage;
