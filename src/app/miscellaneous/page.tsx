/**
 * /miscellaneous — component collection.
 * Sidebar anchors must stay in sync with SECTION_IDS in grouped-sidebar.tsx.
 */

import { cn } from "@/src/lib/utils";

import GroupedSidebar from "@/src/components/blocks/layout/grouped-sidebar";
import BlogContentWithToc from "@/src/components/blocks/layout/blog-content-with-toc";

import LampDemo from "@/src/components/blocks/hero/lamp-demo";
import AuroraBackgroundDemo from "@/src/components/blocks/hero/aurora-background-demo";

import FeaturesSectionDemo from "@/src/components/blocks/features/features-section-demo-2";
import MultiLevelFeaturesWithIllustrations from "@/src/components/blocks/features/multi-level-features-with-illustrations";
import { Card } from "@/src/components/blocks/features/feature-section-bento-skeletons";
import { cards } from "@/src/components/blocks/features/feature-section-bento-skeleton-for-misc";

import AnimatedTestimonialsDemo from "@/src/components/blocks/demos/animated-testimonials-demo";
import NotchDemo from "@/src/components/blocks/demos/notch-demo";
import { appleCards } from "@/src/components/blocks/demos/apple-cards-carousel-demo";

import { Carousel } from "@/src/components/ui/apple-cards-carousel";
import { Devices } from "@/src/components/templates/meeting-notes/devices";

const TOKENS = cn(
  "[--m-paper:#ffffff] [--m-panel:#f4f4f4] [--m-card:#ffffff] [--m-chip:#ebebeb] [--m-chip-hover:#e2e2e2]",
  "[--m-ink:#171717] [--m-muted:#646464] [--m-accent:#d9531f] [--m-glow:#f7e7de]",
  "[--m-line:oklch(0_0_0/0.08)] [--m-line-strong:oklch(0_0_0/0.16)]",
  "[--m-win:#ffffff] [--m-win-side:#fafafa] [--m-win-line:oklch(0_0_0/0.08)] [--m-footer:#111111]",
  "dark:[--m-paper:#0a0a0a] dark:[--m-panel:#171717] dark:[--m-card:#232323] dark:[--m-chip:#262626] dark:[--m-chip-hover:#303030]",
  "dark:[--m-ink:#ededed] dark:[--m-muted:#a1a1a1] dark:[--m-accent:#f0703d] dark:[--m-glow:#2b1d16]",
  "dark:[--m-line:oklch(1_0_0/0.08)] dark:[--m-line-strong:oklch(1_0_0/0.16)]",
  "dark:[--m-win:#161616] dark:[--m-win-side:#111111] dark:[--m-win-line:oklch(1_0_0/0.08)] dark:[--m-footer:#1a1a1a]",
);

function Panel({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      id={id}
      className={cn(
        "scroll-mt-6 min-w-0 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50/80 dark:border-neutral-700 dark:bg-neutral-950/50 shadow-md lg:shadow-lg hover:scale-[1.01] transition-all ease-out duration-100",
        className,
      )}
    >
      {children}
    </div>
  );
}

export default function MiscellaneousPage() {
  return (
    <div className={cn(TOKENS, "h-dvh max-h-dvh w-full overflow-hidden overscroll-none bg-background antialiased")}>
      <GroupedSidebar>
        <div id="miscellaneous" className="flex scroll-mt-6 flex-col gap-8">
          {/* ---------- Photography ---------- */}
          <section aria-labelledby="photography-heading" className="flex flex-col gap-4">
            <div className="px-1">
              <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
                Collection
              </p>
              <h2
                id="photography-heading"
                className="mt-1 text-xl font-medium tracking-tight text-neutral-900 dark:text-white"
              >
                Photography
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <Panel id="photography-lamp" className="lg:col-span-3">
                <LampDemo />
              </Panel>
              <div id="photography-notches" className="scroll-mt-6 lg:col-span-3">
                <NotchDemo />
              </div>
              <Panel id="photography-article" className="overflow-visible lg:col-span-3 pt-5 pb-10 md:py-15 px-5">
                <BlogContentWithToc />
              </Panel>
              <Panel id="photography-testimonials" className="lg:col-span-3 px-15 md:px-10">
                <AnimatedTestimonialsDemo />
              </Panel>
              <div id="photography-bento" className="scroll-mt-6 lg:col-span-3">
                <div className="mx-auto grid w-full grid-cols-1 gap-1 md:grid-cols-3 md:grid-rows-2">
                  {cards.map((card) => (
                    <Card
                      key={card.title}
                      {...card}
                      className={cn(
                        card.className,
                        "transition-all duration-100 ease-out hover:scale-[1.02]",
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ---------- 3-D CAD Modelling ---------- */}
          <section aria-labelledby="cad-heading" className="flex flex-col gap-4">
            <div className="px-1">
              <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
                Collection
              </p>
              <h2
                id="cad-heading"
                className="mt-1 text-xl font-medium tracking-tight text-neutral-900 dark:text-white"
              >
                3-D CAD Modelling
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              <Panel id="cad-aurora" className="xl:col-span-2">
                <AuroraBackgroundDemo />
              </Panel>
              <Panel id="cad-features" className="xl:col-span-2">
                <MultiLevelFeaturesWithIllustrations />
              </Panel>
              <div id="cad-carousel" className="xl:col-span-2">
                <Carousel items={appleCards} />
              </div>
              <Panel id="cad-devices" className="xl:col-span-2">
                <Devices className="py-10 sm:py-12" />
              </Panel>
              <Panel id="cad-grid" className="xl:col-span-2">
                <FeaturesSectionDemo />
              </Panel>
            </div>
          </section>
        </div>
      </GroupedSidebar>
    </div>
  );
}
