"use client";
import type { LivelinePoint } from "liveline";
import { useEffect, useState } from "react";

export function useLiveSeries({
  seed,
  step,
  intervalMs,
  active = true,
}: {
  seed: () => number[];
  step: (previous: number, index: number) => number;
  intervalMs: number;
  active?: boolean;
}) {
  const [data, setData] = useState<LivelinePoint[]>([]);

  useEffect(() => {
    const values = seed();
    const now = Date.now() / 1000;
    const history = values.map((value, i) => ({
      time: now - ((values.length - 1 - i) * intervalMs) / 1000,
      value,
    }));
    setData(history);
    if (!active) return;

    let index = values.length;
    const timer = setInterval(() => {
      setData((current) => {
        const last = current[current.length - 1];
        const next = { time: Date.now() / 1000, value: step(last.value, index++) };
        return [...current.slice(-(values.length - 1)), next];
      });
    }, intervalMs);
    return () => clearInterval(timer);
  }, [seed, step, intervalMs, active]);

  return data;
}
