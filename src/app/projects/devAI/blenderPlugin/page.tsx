/**
 * /projects/devAI/blenderPlugin — inference / plugin landing.
 */

import { NavBar } from "@/src/components/templates/saas/navbar";
import { Hero } from "@/src/components/templates/inference/hero";
import { Features } from "@/src/components/templates/inference/features";
import { Developers } from "@/src/components/templates/inference/developers";
import { Metering } from "@/src/components/templates/inference/metering";
import { Workflows } from "@/src/components/templates/inference/workflows";
import { Pricing } from "@/src/components/templates/inference/pricing";
import { Cta } from "@/src/components/templates/inference/cta";
import { Footer } from "@/src/components/templates/inference/footer";

export default function BlenderPluginPage() {
  return (
    <div className="w-full bg-[#0a0a0a]">
      <NavBar />
      <Hero />
      <Features />
      <Developers />
      <Metering />
      <Workflows />
      <Pricing />
      <Cta />
      <Footer />
    </div>
  );
}
