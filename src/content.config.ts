import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Insight articles are Markdown files in src/content/insights. The file name is the address.
const insights = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/insights" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    readingMinutes: z.number(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { insights };
