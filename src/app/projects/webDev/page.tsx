import { Fonts } from "@/src/components/inference-landing-page/ui";
import { Hero } from "@/src/components/inference-landing-page/hero";
import { Features } from "@/src/components/inference-landing-page/features";
import { Workflows } from "@/src/components/inference-landing-page/workflows";
import { Network } from "@/src/components/inference-landing-page/network";
import { Developers } from "@/src/components/inference-landing-page/developers";
import { Catalog } from "@/src/components/inference-landing-page/catalog";
import { Pricing } from "@/src/components/inference-landing-page/pricing";
import { Cta } from "@/src/components/inference-landing-page/cta";
import { Footer } from "@/src/components/inference-landing-page/footer";
import { BentoOne } from "@/src/components/agency-template/bento-one";
import { LogoCloud } from "@/src/components/agency-template/logo-cloud";
import { NavBar, NavBarAlt } from "@/src/components/ai_saas-starter-landing-page/navbar";

export default function InferenceLandingPage() {
  return (
    <div className="w-full bg-[#0a0a0a]">
      <Fonts />
      <main>
        <NavBar />
        <Hero />
        <Features />
        <Workflows />
        <Network />
        <Developers />
        <Catalog />
        <LogoCloud />
        <BentoOne />
        <Pricing />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
