import { defineCollection, z } from "astro:content"

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    titleTh: z.string(),
    description: z.string(),
    descriptionTh: z.string(),
    pubDate: z.coerce.date(),
    workshop: z.number().optional(),
    tags: z.array(z.string()).default([]),
  }),
})

export const collections = { blog }
