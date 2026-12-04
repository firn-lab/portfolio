import type { ReactNode } from "react";
import Typography from "@/components/react/Typography";

type Props = { children?: ReactNode };

/**
 * Markdown elements → `Typography`, for `<Content components={MDX_COMPONENTS} />` (rendered static, no island).
 * Only the MDX spacing lives here; fonts and colours come from `Typography`.
 */
export const MDX_COMPONENTS = {
  h1: ({ children }: Props) => (
    <Typography variant="h1" className="mb-8">
      {children}
    </Typography>
  ),
  h2: ({ children }: Props) => (
    <Typography variant="h2" className="mt-10 mb-3">
      {children}
    </Typography>
  ),
  h3: ({ children }: Props) => (
    <Typography variant="h3" className="mt-8 mb-2">
      {children}
    </Typography>
  ),
  h4: ({ children }: Props) => (
    <Typography variant="h4" className="mt-6 mb-2">
      {children}
    </Typography>
  ),
  p: ({ children }: Props) => (
    <Typography variant="p" className="mb-3">
      {children}
    </Typography>
  ),
  a: ({ href, children }: Props & { href?: string }) => (
    <a href={href} className="link">
      {children}
    </a>
  ),
  code: ({ children }: Props) => (
    <code className="bg-muted px-1 font-mono">{children}</code>
  ),
  blockquote: ({ children }: Props) => (
    <Typography variant="quote" className="my-4">
      {children}
    </Typography>
  ),
};
