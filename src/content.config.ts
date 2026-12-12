import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Entradas del blog: archivos Markdown en src/content/blog/
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      autor: z.string().default('Eshdei'),
      imagen: image().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
