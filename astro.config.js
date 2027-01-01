import { defineConfig } from 'astro/config'
import { remarkReadingTime } from './src/plugins/remarkReadingTime'
import { rehypeCodeBlock } from './src/plugins/rehypeCodeBlock'
import { rehypeCodeHighlight } from './src/plugins/rehypeCodeHighlight'
import { rehypeImage } from './src/plugins/rehypeImage'
import { rehypeLink } from './src/plugins/rehypeLink'
import { rehypeHeading } from './src/plugins/rehypeHeading'
import tailwind from '@astrojs/tailwind'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import { rehypeHeadingIds } from '@astrojs/markdown-remark'
import { site } from './src/config.json'

let hasPublicTags = false

// https://astro.build/config
export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  integrations: [
    tailwind(),
    react(),
    {
      name: 'public-tag-routes',
      hooks: {
        'astro:build:done': ({ pages }) => {
          hasPublicTags = pages.some(({ pathname }) => /^\/?tags\/.+/.test(pathname))
        },
      },
    },
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page)
        return pathname !== '/ai/' && (pathname !== '/tags/' || hasPublicTags)
      },
    }),
  ],
  server: {
    port: 24678
  },
  markdown: {
    syntaxHighlight: false,
    smartypants: false,
    remarkPlugins: [remarkReadingTime],
    rehypePlugins: [
      rehypeHeadingIds,
      rehypeLink,
      rehypeImage,
      rehypeHeading,
      rehypeCodeBlock,
      rehypeCodeHighlight,
    ],
    remarkRehype: { footnoteLabel: 'Reference', footnoteBackLabel: 'Back to Content' },
  },
})
