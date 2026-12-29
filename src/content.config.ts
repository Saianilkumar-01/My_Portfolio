import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

/**
 * Expandable Projects Collection
 *
 * To add a new project later without modifying any components or pages:
 * 1. Add screenshots to `src/content/projects/images/<slug>/`
 * 2. Create `src/content/projects/<slug>.md` (see `_project-template.md.example`)
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(80),
      slug: z.string(),
      category: z.enum([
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
