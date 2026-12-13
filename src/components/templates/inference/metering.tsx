import { IconArrowRight } from "@tabler/icons-react";
import { Section } from "@/src/components/templates/inference/ui";

const CARDS = [
  {
    title: "Usage metering",
    body: "Every token, agent run and GPU second streams into live meters, priced and ready to bill the moment it happens.",
    image: "/placeholders/black.svg",
  },
  {
    title: "Global payments",
    body: "Accept cards and wallets from customers worldwide. Localized currencies, sales tax included, one link to start selling.",
    image: "/placeholders/black.svg",
  },
  {
    title: "On-demand payouts",
    body: "Withdraw your balance to your bank account whenever you want. Sales tax already collected, remitted and off your plate.",
    image: "/placeholders/black.svg",
  },
];

export function Metering() {
  return (
    <Section id="metering" labelledBy="metering-heading" className="pt-20 lg:pt-30">
      <div className="mx-auto max-w-7xl px-6">
        <h2 id="metering-heading" className="text-4xl font-medium tracking-tight text-balance sm:text-5xl">
          Usage in, revenue out
        </h2>
        <p className="mt-2 text-xl text-balance font-normal text-(--paper)/45 sm:text-2xl">Kestrel runs everything in between</p>

        <ul className="mt-14 grid gap-10 sm:mt-16 md:grid-cols-3 md:gap-6">
          {CARDS.map((card) => (
            <li key={card.title}>
              <img
                src={card.image}
                alt=""
                width={800}
                height={640}
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
              <h3 className="mt-5 font-medium md:text-2xl text-xl">{card.title}</h3>
              <p className="mt-2 max-w-[48ch] text-sm leading-relaxed text-pretty text-(--paper)/55">{card.body}</p>
              <a
                href="#pricing"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-(--paper) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--paper)"
              >
                Learn more
                <IconArrowRight className="size-3.5" stroke={2} aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
