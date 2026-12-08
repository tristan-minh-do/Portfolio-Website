import { getSEO } from "@/src/lib/seo";
import { AboutSection } from "@/src/components/agency-template/about";
import { Navbar } from "@/src/components/agency-template/navbar";
import { BentoTwo } from "@/src/components/agency-template/bento-two";
import { Hero } from "@/src/components/agency-template/hero";
import { CTA } from "@/src/components/_block/cta";
import { Projects } from "@/src/components/agency-template/projects";
import { Footer } from "../components/agency-template/footer";


export const metadata = getSEO({
  title: "Design and Development Agency",
  path: "/",
});

export default function Home() {
  return (
    <div>
      <Navbar />
      <section className="flex max-w-screen overflow-x-hidden flex-col items-center justify-center">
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
