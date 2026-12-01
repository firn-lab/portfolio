import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** Legal pages; the file name is the route (`impressum.mdx` → `/impressum`). */
const legal = defineCollection({
  loader: glob({ pattern: "*.mdx", base: "./src/content/legal" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    back: z.string(),
  }),
});

/** About texts; words with a tooltip use `<Hint>`. */
const about = defineCollection({
  loader: glob({ pattern: "*.mdx", base: "./src/content/about" }),
  schema: z.object({ title: z.string(), role: z.string() }),
});

export const collections = { legal, about };
