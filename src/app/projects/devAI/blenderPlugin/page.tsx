import { Fonts } from "@/src/components/inference/ui";
import { Hero } from "@/src/components/inference/hero";
import { Features } from "@/src/components/inference/features";
import { Workflows } from "@/src/components/inference/workflows";
import { Network } from "@/src/components/inference/network";
import { Developers } from "@/src/components/inference/developers";
import { Metering } from "@/src/components/inference/metering";
import { Catalog } from "@/src/components/inference/catalog";
import { Pricing } from "@/src/components/inference/pricing";
import { Cta } from "@/src/components/inference/cta";
import { Footer } from "@/src/components/inference/footer";
import { NavBar, NavBarAlt } from "@/src/components/saas/navbar";

export default function InferenceLandingPage() {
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
