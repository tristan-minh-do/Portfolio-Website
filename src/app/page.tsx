import { getSEO } from "@/src/lib/seo";
import { AboutSection } from "@/src/components/agency-template/about";
import { BentoTwo } from "@/src/components/agency-template/bento-two";
import { Hero } from "@/src/components/agency-template/hero";
import { CTA } from "@/src/components/_block/cta";
import { Projects } from "@/src/components/agency-template/projects";
import { Footer } from "../components/agency-template/footer";
import { NavBar } from "../components/ai_saas-starter-landing-page/navbar";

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
