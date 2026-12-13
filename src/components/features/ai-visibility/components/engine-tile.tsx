import { cn } from "@/src/lib/utils";
import { ENGINES } from "../data";
import type { Engine } from "../types";

export function EngineTile({ engine, className }: { engine: Engine; className?: string }) {
  const { Logo, tile, glyph } = ENGINES[engine];
  return (
    <span aria-hidden className={cn("inline-grid shrink-0 place-items-center", tile, className)}>
      <Logo className={glyph} />
    </span>
  );
}
