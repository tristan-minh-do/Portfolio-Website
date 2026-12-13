"use client";
import { IconCircleCheckFilled } from "@tabler/icons-react";
import { cn } from "@/src/lib/utils";
import { PillButton } from "@/src/components/templates/ai-visibility/ui";
import { BorderBeam } from "@/src/components/blocks/hero/hero-with-generated-prompt";
export default function PricingWithSwitch() {
  return (
    <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between py-20 md:py-40">
      <div className="relative">
        <h2 className="text-center text-3xl font-normal text-balance text-neutral-700 md:text-4xl lg:text-5xl dark:text-neutral-300">
          Simple pricing for your ease
        </h2>
        <p className="mx-auto mt-2 px-20 max-w-[60rem] text-center text-base text-pretty text-(--muted) sm:text-[1.0625rem] sm:leading-7">
          Every AI offers a wide range of services. You can choose the one that
          suits your needs. Select from your favourite plan and get started
          instantly.
        </p>
      </div>
      <Pricing />
    </div>
  );
}

export function Pricing() {
  return (
    <div className="relative">
      <div className="relative z-20 mx-auto mt-4 grid grid-cols-1 items-center gap-4 md:mt-20 md:grid-cols-2 xl:grid-cols-4">
        {tiers.map((tier) => (
          <div
            key={tier.id}
            className={cn(
              tier.featured
                ? "relative bg-[radial-gradient(164.75%_100%_at_50%_0%,#334155_0%,#0F172A_48.73%)] shadow-2xl"
                : "bg-white dark:bg-black",
              "flex h-full flex-col justify-between rounded-2xl px-6 py-8 sm:mx-8 lg:mx-0",
            )}
          >
            <div className="">
              <h3
                id={tier.id}
                className={cn(
                  tier.featured
                    ? "text-white"
                    : "text-neutral-700 dark:text-neutral-300",
                  "text-lg font-medium tracking-[-0.02em]",
                )}
              >
                {tier.name}
              </h3>
              <p className="mt-4">
                <span
                  className={cn(
                    "inline-block text-4xl font-semibold tracking-[-0.04em]",
                    tier.featured
                      ? "text-white"
                      : "text-neutral-900 dark:text-neutral-200",
                  )}
                >
                  {tier.price}
                </span>
              </p>
              <p
                className={cn(
                  tier.featured ? "text-[#a3a3a3]" : "text-(--muted)",
                  "mt-6 h-12 text-[15px] leading-6 md:h-12 xl:h-12",
                )}
              >
                {tier.description}
              </p>
              <ul
                role="list"
                className={cn(
                  tier.featured ? "text-[#a3a3a3]" : "text-(--muted)",
                  "mt-8 space-y-3 text-[15px] leading-6 sm:mt-10",
                )}
              >
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <IconCircleCheckFilled
                      className={cn(
                        tier.featured
                          ? "text-white"
                          : "text-neutral-700 dark:text-neutral-400",
                        "h-6 w-5 flex-none",
                      )}
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mx-auto">
              {tier.featured ?
                <div onClick={tier.onClick}>
                  <BorderBeam className="text-white px-7 shadow-sm shadow-white/20 py-2 cursor-pointer">
                    Hello
                  </BorderBeam>
                </div>
                :
                <PillButton onClick={tier.onClick} className="cursor-pointer">
                  {tier.cta}
                </PillButton>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export type Tier = {
  name: string;
  id: string;
  href: string;
  price: string;
  description: string;
  features: string[];
  featured: boolean;
  cta: string;
  onClick: () => void;
};

export const tiers: Tier[] = [
  {
    name: "Starter",
    id: "tier-starter",
    href: "#",
    price: "$4/mo",
    description: "Best for creators starting out",
    features: [
      "Manage up to 2 channels",
      "Basic video upload support",
      "Email support within 48 hours",
      "Access to community forum",
      "Monthly performance reports",
    ],
    featured: false,
    cta: "Browse Starter",
    onClick: () => { },
  },
  {
    name: "Medium",
    id: "tier-medium",
    href: "#",
    price: "$8/mo",
    description: "Perfect for creaters between 10k - 100k",
    features: [
      "Everything in Starter, plus",
      "Manage up to 5 channels",
      "Priority video upload support",
      "Email support within 24 hours",
      "Access to exclusive webinars",
      "Monthly strategy sessions",
      "Advanced analytics reports",
    ],
    featured: false,
    cta: "Buy Now",
    onClick: () => { },
  },
  {
    name: "Influencer",
    id: "tier-influencer",
    href: "#",
    price: "$12/mo",
    description: "Perfect for creaters between 100k - 1m",
    features: [
      "Everything in Starter, plus",
      "Manage up to 10 channels",
      "Priority video upload support",
      "Email support within 12 hours",
      "Access to private creator community",
      "Monthly strategy sessions",
      "Advanced analytics and insights",
    ],
    featured: true,
    cta: "Buy Now",
    onClick: () => { },
  },

  {
    name: "Celebrity",
    id: "tier-celebrity",
    href: "#",
    price: "Contact Us",
    description: "Perfect for creaters between 1m - 100m",
    features: [
      "Everything in Influencer, plus",
      "Manage unlimited channels",
      "24/7 priority support",
      "Access to VIP creator community",
      "Weekly strategy sessions",
      "Comprehensive analytics and insights",
      "Custom branding and design services",
    ],
    featured: false,
    cta: "Contact Us",
    onClick: () => { },
  },
];
