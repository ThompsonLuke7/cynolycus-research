import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A post's file name is its URL name: src/content/papers/does-pe-matter.md -> /paper/does-pe-matter.
// `number` is its short link: /paper/1 redirects to the named URL. Numbers are unique per collection.
const common = {
  title: z.string(),
  description: z.string(), // one or two sentences, used in lists and link previews
  number: z.number().int().positive(),
  date: z.coerce.date(),
  draft: z.boolean().default(false), // drafts show in `npm run dev` only, never in the deployed site
};

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    ...common,
    // 'prose': a normal text page. 'full': the MDX body supplies its own page design (interactive pieces).
    design: z.enum(['prose', 'full']).default('prose'),
    paper: reference('papers').optional(), // the full report behind this article
  }),
});

const papers = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/papers' }),
  schema: z.object({
    ...common,
    article: reference('articles').optional(), // the readable summary of this paper
  }),
});

export const collections = { articles, papers };
