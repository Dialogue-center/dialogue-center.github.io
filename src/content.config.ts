import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const event = z.object({
  title: z.string(),
  publish_date: z.string(),
  description: z.string(),
  project: z.string(),
  project_link: z.string(),
  edition: z.number().optional(),
  type: z.string(),
  gallery: z.string().optional(),
  count_gallery: z.number().optional(),
  fb_link: z.string().optional(),
  registration_link: z.string().optional(),
});

export type Event = z.infer<typeof event>;

// Slovak articles are `<name>.md`; their English translations sit next to
// them as `<name>.en.md` with the same `slug`.
const base = "src/content/events/";

const events = defineCollection({
  loader: glob({ pattern: ["**/*.md", "!**/*.en.md"], base }),
  schema: event,
});

const eventsEn = defineCollection({
  loader: glob({ pattern: "**/*.en.md", base }),
  schema: event,
});

export const collections = { events, eventsEn };
