/**
 * /projects/devAI/blenderPlugin — inference / plugin landing.
 */

import { getSEO } from "@/src/lib/seo";
import { BlenderPluginPage } from "@/src/components/features/inference/pages";

export const metadata = getSEO({
  title: "Blender plugin",
  path: "/projects/devAI/blenderPlugin",
});

export default BlenderPluginPage;
