import { HorizontalTimeline } from "@/src/components/ui/timeline-horizontal";

const imageClassName =
  "aspect-[16/10] w-full rounded-2xl object-cover shadow-[0_0_24px_rgba(34,42,53,0.06),0_1px_1px_rgba(0,0,0,0.05),0_0_0_1px_rgba(34,42,53,0.04),0_16px_40px_rgba(47,48,55,0.08)]";

const entries = [
  {
    title: "2022",
    content: (
      <div>
        <p className="mb-6 w-full text-sm text-neutral-800 md:text-base dark:text-neutral-200">
          Started with card layouts and the first reusable interface pieces.
        </p>
        <img
          src="https://assets.aceternity.com/cards.png"
          alt="Card layouts from 2022"
          width={1200}
          height={750}
          draggable={false}
          className={imageClassName}
        />
      </div>
    ),
  },
  {
    title: "Early 2023",
    content: (
      <div>
        <p className="mb-6 w-full text-sm text-neutral-800 md:text-base dark:text-neutral-200">
          Here are some more examples of beautiful designs I built.
        </p>
        <img
          src="https://assets.aceternity.com/pro/hero-sections.png"
          alt="Hero section designs from early 2023"
          width={1200}
          height={750}
          draggable={false}
          className={imageClassName}
        />
      </div>
    ),
  },
  {
    title: "Late 2023",
    content: (
      <div>
        <p className="mb-6 w-full text-sm text-neutral-800 md:text-base dark:text-neutral-200">
          Built out feature sections and the layout patterns around them.
        </p>
        <img
          src="https://assets.aceternity.com/features-section.png"
          alt="Feature section designs from late 2023"
          width={1200}
          height={750}
          draggable={false}
          className={imageClassName}
        />
      </div>
    ),
  },
  {
    title: "2024",
    content: (
      <div>
        <p className="mb-6 w-full text-sm text-neutral-800 md:text-base dark:text-neutral-200">
          Built and launched Aceternity UI and Aceternity UI Pro from scratch
        </p>
        <img
          src="https://assets.aceternity.com/templates/startup-1.webp"
          alt="Startup template launched in 2024"
          width={1200}
          height={750}
          draggable={false}
          className={imageClassName}
        />
      </div>
    ),
  },
  {
    title: "Changelog",
    content: (
      <div>
        <p className="mb-6 w-full text-sm text-neutral-800 md:text-base dark:text-neutral-200">
          Deployed 5 new components on Aceternity today
        </p>
        <img
          src="https://assets.aceternity.com/pro/bento-grids.png"
          alt="Bento grid components from the changelog"
          width={1200}
          height={750}
          draggable={false}
          className={imageClassName}
        />
      </div>
    ),
  },
];

export default function TimelineHorizontalDemo() {
  return (
    <div className="relative w-full overflow-clip">
      <HorizontalTimeline data={entries} />
    </div>
  );
}
