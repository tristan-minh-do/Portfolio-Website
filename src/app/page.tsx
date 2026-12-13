/**
 * / — agency home.
 */

import { getSEO } from "@/src/lib/seo";

import { NavBar } from "@/src/components/templates/saas/navbar";
import { Hero } from "@/src/components/templates/agency/hero";
import { Projects } from "@/src/components/templates/agency/projects";
import { AboutSection } from "@/src/components/templates/agency/about";
import { BentoTwo } from "@/src/components/templates/agency/bento-two";
import { Footer } from "@/src/components/templates/agency/footer";
import { CTA } from "@/src/components/blocks/cta/cta";

export const metadata = getSEO({
  title: "Design and Development Agency",
  path: "/",
});

export default function Home() {
  return (
    <div>
      <section className="flex max-w-screen overflow-x-hidden flex-col items-center justify-center">
        <NavBar />
        <Hero />
        <Projects />
        <CTA />
        <AboutSection />
        <BentoTwo />
      </section>
      <Footer />
    </div>
  );
}
