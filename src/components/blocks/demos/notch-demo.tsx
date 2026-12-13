"use client";
import React, { useState } from "react";
import { Notch, type NotchItem } from "@/src/components/ui/notch";
import { cn } from "@/src/lib/utils";

const COLORS = [
  { id: "#3b82f6", label: "Blue" },
  { id: "#8b5cf6", label: "Violet" },
  { id: "#10b981", label: "Emerald" },
  { id: "#f43f5e", label: "Rose" },
];

const ALIGNMENTS = [
  { id: "left", label: "Left" },
  { id: "center", label: "Center" },
  { id: "right", label: "Right" },
];

function SeaCard({
  bg,
  alignClass,
}: {
  bg: string;
  alignClass: string;
}) {
  return (
    <div className="relative flex min-h-[28rem] w-full translate-z-0 items-center justify-center overflow-hidden shadow-md lg:shadow-lg rounded-2xl bg-neutral-100 dark:bg-neutral-950">
      <div
        className={cn(
          "relative flex flex-col justify-center gap-2 overflow-hidden rounded-2xl px-1 pt-1 pb-8 text-white shadow-xl transition-colors duration-300",
          alignClass,
        )}
      >
        <div
          style={{ background: bg }}
          className="absolute inset-0 mask-t-from-10% transition-colors duration-300"
        />
        <img
          src="https://images.unsplash.com/photo-1559825481-12a05cc00344?q=80&w=1365&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="The serenity of the sea"
          className="relative z-20 h-full w-full rounded-xl object-cover shadow-2xl"
        />
        <div className="px-4">
          <h3 className="relative mt-4 text-xl font-semibold">
            The serenity of the sea
          </h3>
          <p className="relative text-sm text-white/80">
            Use the notch below to change my background color and text
            alignment.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function NotchDemo() {
  const [bg, setBg] = useState("#3b82f6");
  const [align, setAlign] = useState<"left" | "center" | "right">("center");

  const items: NotchItem[] = [
    {
      id: "background",
      label: "Background",
      options: COLORS,
      value: bg,
      onChange: (id) => setBg(id),
    },
    {
      id: "alignment",
      label: "Alignment",
      options: ALIGNMENTS,
      value: align,
      onChange: (id) => setAlign(id as "left" | "center" | "right"),
    },
  ];

  const alignClass =
    align === "left"
      ? "items-start text-left"
      : align === "right"
        ? "items-end text-right"
        : "items-center text-center";

  return (
    <div className="relative w-full [&_.fixed]:absolute">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <SeaCard bg={bg} alignClass={alignClass} />
        <SeaCard bg={bg} alignClass={alignClass} />
        <SeaCard bg={bg} alignClass={alignClass} />
      </div>
      <Notch items={items} position="top" />
    </div>
  );
}
