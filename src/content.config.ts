import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      publishedAt: z.coerce.date(),
      draft: z.boolean().default(false),
      cover: image().optional(),
    }),
});

const projectShared = {
  title: z.string(),
  description: z.string(),
  publishedAt: z.coerce.date(),
  draft: z.boolean().default(false),
  pinned: z.boolean().default(false),
  order: z.number().optional(),
  repo: z.string().url().optional(),
  demo: z.string().url().optional(),
  tech: z.array(z.string()).optional(),
};

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.discriminatedUnion("tier", [
      z.object({
        tier: z.literal("featured"),
        cover: image().optional(),
        ...projectShared,
      }),
      z.object({
        tier: z.literal("mini"),
        ...projectShared,
      }),
    ]),
});

export const collections = { blog, projects };
