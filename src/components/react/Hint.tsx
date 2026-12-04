import type { ReactNode } from "react";
import { useReducedMotion } from "motion/react";

import { Highlighter } from "@/components/ui/highlighter";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type Props = { text: string; children: ReactNode };

/** Word with a tooltip (click/tap), used in MDX as an island: `<Hint client:visible text="…">Wort</Hint>`. */
export default function Hint({ text, children }: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <Popover>
      <PopoverTrigger className="cursor-pointer text-foreground">
        {/* marker drawn when scrolled into view; primary at 35% keeps the text readable in both themes */}
        <Highlighter
          action="highlight"
          color="color-mix(in oklab, var(--primary) 35%, transparent)"
          iterations={1}
          isView
          // rough-notation treats 0 as "default", so 1 ms means no animation
          animationDuration={reduceMotion ? 1 : undefined}
        >
          {children}
        </Highlighter>
      </PopoverTrigger>
      <PopoverContent className="max-w-75 text-sm backdrop-blur-lg rounded shadow">
        <p>{text}</p>
      </PopoverContent>
    </Popover>
  );
}
