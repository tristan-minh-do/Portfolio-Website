import { getSEO } from "@/src/lib/seo";
import { AboutSection } from "@/src/components/agency/about";
import { BentoTwo } from "@/src/components/agency/bento-two";
import { Hero } from "@/src/components/agency/hero";
import { CTA } from "@/src/components/blocks/cta";
import { Projects } from "@/src/components/agency/projects";
import { Footer } from "../components/agency/footer";
import { NavBar } from "../components/saas/navbar";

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
