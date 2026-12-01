import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { ElementType, ReactNode } from "react";

/** Font, size and colour only; spacing comes from the caller via `className`. */
const typography = cva("", {
  variants: {
    variant: {
      h1: "font-heading text-6xl font-bold",
      h2: "font-heading text-2xl",
      h3: "font-heading text-xl",
      h4: "font-heading text-lg font-bold",
      p: "text-base text-muted-foreground sm:text-lg",
      lead: "text-lg text-muted-foreground",
      quote: "border-l-2 border-primary pl-4 italic text-muted-foreground",
    },
  },
});

type Variant = NonNullable<VariantProps<typeof typography>["variant"]>;

const DEFAULT_TAG: Record<Variant, ElementType> = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  p: "p",
  lead: "p",
  quote: "blockquote",
};

type Props = {
  variant: Variant;
  /** Overrides the variant's default element, e.g. a quote-styled `h2`. */
  as?: ElementType;
  className?: string;
  children?: ReactNode;
};

/** Shared text styles for `.astro` (no `client:*`, renders static) and `MDX_COMPONENTS`. */
export default function Typography({
  variant,
  as,
  className,
  children,
}: Props) {
  const Tag = as ?? DEFAULT_TAG[variant];
  return (
    <Tag className={cn(typography({ variant }), className)}>{children}</Tag>
  );
}
