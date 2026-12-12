import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
});

export const collections = {
  // Published posts.
  writing: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
    schema,
  }),
  // Local drafts: git-ignored, and only shown by `npm run dev`.
  drafts: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './drafts' }),
    schema,
  }),
};
