import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    /** <= 160 chars, used as meta description. */
    description: z.string().max(170),
    client: z.string(),
    role: z.string(),
    period: z.coerce.string(),
    /** Short outcome shown on the card. */
    outcome: z.string(),
    tags: z.array(z.string()),
    order: z.number(),
    /** Card size in the bento grid. */
    size: z.enum(['lg', 'md', 'sm']).default('md'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work };
