"use client";
import React from "react";
import Image from "next/image";
import { Container, RightArrow, PageHeader } from "@/src/components/features/agency/ui";
import Link from "next/link";
import { cn } from "@/src/lib/utils";
import { motion, type Variants } from "motion/react";

const MotionLink = motion.create(Link);

type Project = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className: string;
  title: string;
  summary: string;
  client: string;
  category: string;
  timeline: string;
  deliverables: string[];
  impact: string;
};

const projects = [
  {
    src: "/assets/project-1.webp",
    alt: "Urborist",
    width: 2400,
    height: 1564,
    className: "col-span-14 md:col-span-7 lg:col-span-9",
    title: "Urborist",
    summary:
      "A modular green-wall system that transforms existing building façades into living ecosystems.",
    client: "Carleton University",
    category: "Industrial Design, Product Design, Usability Testing, Manufacturing, CAD",
    timeline: "8 months",
    deliverables: [
      "Modular product system",
      "Functional prototypes",
      "Technical documentation",
    ],
    impact:
      "Designed to mitigate urban heat, support biodiversity, and make urban greening more accessible.",
  },
  {
    src: "/assets/project-2.webp",
    alt: "VibeData",
    width: 1248,
    height: 1320,
    className: "col-span-14 md:col-span-7 lg:col-span-5",
    title: "VibeData",
    summary:
      "A business intelligence and management platform connecting customer, transaction, and attendance data.",
    client: "Vibe Salsa",
    category: "Full-Stack Development, Data Analytics",
    timeline: "4 weeks",
    deliverables: [
      "Business analytics platform",
      "Relational database architecture",
      "Payment integration",
    ],
    impact:
      "Designed to centralize business operations and turn customer activity into actionable insights.",
  },
  {
    src: "/assets/project-3.webp",
    alt: "Dandelion",
    width: 1824,
    height: 1320,
    className: "col-span-14 md:col-span-7 lg:col-span-7",
    title: "Dandelion",
    summary:
      "Digital product experiences developed with company working in blockchain technology, gaming, and user experience.",
    client: "Dandelion",
    category: "Product Design, UI/UX, Design Leadership",
    timeline: "2 years",
    deliverables: [
      "Digital product interfaces",
      "Interactive prototypes",
      "Design team management",
    ],
    impact:
      "Supported product development through user-centred design, testing, and cross-functional collaboration.",
  },
  {
    src: "/assets/project-4.webp",
    alt: "RollWell",
    width: 1824,
    height: 1320,
    className: "group relative col-span-14 md:col-span-7 lg:col-span-7",
    title: "RollWell",
    summary:
      "A human-powered transportation and mixing system designed to support traditional Maasai boma construction practices.",
    client: "Academic Fieldwork Project",
    category: "Industrial Design, Ethnographic Research, Sustainable Design",
    timeline: "To confirm",
    deliverables: [
      "On-site field research",
      "Mechanical product concept",
      "Physical prototyping",
    ],
    impact:
      "Designed to reduce physical labour while respecting local materials, resources, and cultural practices.",
  },
  {
    src: "/assets/project-5.webp",
    alt: "Phase 1",
    width: 1248,
    height: 1320,
    className: "col-span-14 md:col-span-7 lg:col-span-5",
    title: "Phase 1",
    summary:
      "An interactive website advertising creative education programs that serve to teach and foster talent in Black youths from underprivileged communities.",
    client: "Phase One Ottawa",
    category: "UI/UX Design, Web Development",
    timeline: "To confirm",
    deliverables: [
      "Website design",
      "Responsive development",
      "Program information architecture",
    ],
    impact:
      "Designed to improve program discoverability and connect aspiring creatives with educational opportunities.",
  },
  {
    src: "/assets/project-6.webp",
    alt: "Product Shot Studio",
    width: 2400,
    height: 1320,
    className: "col-span-14 md:col-span-7 lg:col-span-9",
    title: "Product Shot Studio",
    summary:
      "A Blender plugin designed to simplify and streamline professional product visualization and procedural material creation.",
    client: "Independent Project",
    category: "Python Development, CAD Modelling, Procedural Node Design",
    timeline: "To confirm",
    deliverables: [
      "Blender plugin",
      "100 procedural materials",
      "Reusable visualization tools",
    ],
    impact:
      "Designed to accelerate product rendering workflows and reduce repetitive material setup.",
  },
] satisfies Project[];

const overlayVariants: Variants = {
  rest: { opacity: 0 },
  hover: {
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 30,
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const overlayItemVariants: Variants = {
  rest: { opacity: 0, y: 18 },
  hover: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
};

export const Projects = ({
  disabelHeader = false,
}: {
  disabelHeader?: boolean;
}) => {
  return (
    <section className="w-full" id="projects">
      <Container className="relative flex w-full flex-col gap-20 overflow-hidden pt-40 pb-10 md:pt-65 lg:pt-80">
        {!disabelHeader && (
          <div>
            <PageHeader>Projects</PageHeader>
          </div>
        )}
        {/* grids */}
        <div
          className={cn(
            "z-10 grid grid-cols-14 gap-6",
            "[--card-height:440px]",
            "*:data-[slot='card']:max-h-(--card-height) *:data-[slot='card']:min-h-(--card-height) *:data-[slot='card']:overflow-hidden *:data-[slot='card']:rounded-2xl",
          )}
        >
          {projects.map((project) => (
            <MotionLink
              key={project.src}
              href="#"
              data-slot="card"
              initial="rest"
              animate="rest"
              whileHover="hover"
              className={cn("group relative block text-left", project.className)}
            >
              <Image
                src={project.src}
                alt={project.alt}
                fill
                sizes="(min-width: 1024px) 68vw, 100vw"
                className="rounded-2xl object-cover object-center"
                priority
              />
              <motion.div
                variants={overlayVariants}
                className="bg-black/50 absolute inset-0 flex flex-col justify-between rounded-2xl p-6 backdrop-blur-md md:p-8"
              >
                <motion.div variants={overlayItemVariants} className="space-y-2">
                  <h2 className="type-h2 text-white">
                    {project.title}
                  </h2>
                  <p className="type-p text-white/80">
                    {project.summary}
                  </p>
                </motion.div>
                <motion.div
                  variants={overlayItemVariants}
                  className="flex w-full items-end justify-between gap-4"
                >
                  <div className="flex items-center gap-1">
                    <span className="text-white tracking-xs text-sm leading-3.5 font-medium">
                      View Project
                    </span>
                    <RightArrow />
                  </div>
                  <span className="-tracking-xs text-white/80 text-right text-sm leading-3.5 font-medium">
                    {project.category}
                  </span>
                </motion.div>
              </motion.div>
            </MotionLink>
          ))}
        </div>
      </Container>
    </section>
  );
};
