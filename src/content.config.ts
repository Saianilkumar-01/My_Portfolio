import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(80),
      slug: z.string(),
      category: z.enum([
        'Full-Stack',
        'Generative AI',
        'AI / Machine Learning',
        'Data Science',
        'Deep Learning',
        'Algorithms & Systems',
      ]),
      year: z.string().max(12),
      description: z.string().max(400),
      techStack: z.array(z.string()).min(1),
      features: z.array(z.string()).optional().default([]),
      architecture: z.string().optional(),
      featuredImage: image().optional(),
      screenshots: z.array(image()).optional().default([]),
      githubUrl: z.url().optional(),
      liveDemoUrl: z.url().optional(),
      isFeatured: z.boolean().default(true),
      isDraft: z.boolean().default(false),
    }),
});

export const collections = { projects };
