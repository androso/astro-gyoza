import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const postsCollection = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    lastMod: z.coerce.date().optional(),
    summary: z.string().optional(),
    cover: z.string().optional(),
    category: z.string().optional(),
    tags: z.array(z.string()).default([]),
    comments: z.boolean().default(true),
    draft: z.boolean().default(false),
    sticky: z.number().default(0),
  }),
})

const projectsCollection = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{yaml,yml}' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    image: image().optional(),
    imageAlt: z.string().optional(),
    video: z.string().optional(),
    poster: z.string().optional(),
    link: z.url(),
    demo: z.url().optional(),
    github: z.url().optional(),
    highlighted: z.boolean().default(false),
    dateAdded: z.coerce.date(),
  }).refine(data => data.image || data.video, {
    message: "Either image or video must be provided",
  }).refine(data => !data.video || data.poster, {
    message: "Video previews must include a poster",
    path: ['poster'],
  }),
})

const specCollection = defineCollection({
  loader: glob({ base: './src/content/spec', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
})

const friendsCollection = defineCollection({
  loader: glob({ base: './src/content/friends', pattern: '**/*.{yaml,yml}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    avatar: z.string(),
    link: z.url(),
  }),
})

export const collections = {
  posts: postsCollection,
  projects: projectsCollection,
  spec: specCollection,
  friends: friendsCollection,
}
