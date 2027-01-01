import { author, hero, site } from '@/config.json'

export interface SeoProps {
  title?: string
  description?: string
  image?: string
  type?: 'website' | 'article'
  publishedTime?: Date
  modifiedTime?: Date
  noindex?: boolean
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

export function getCanonicalUrl(pathname: string, origin: URL) {
  const path = /\.[^/]+$/.test(pathname) ? pathname : pathname.replace(/\/?$/, '/')
  return new URL(path, origin)
}

export function getSocialImageUrl(origin: URL, image = '/og-default.png') {
  return new URL(image, origin)
}

export function getSiteEntities(origin: URL) {
  const person = {
    '@type': 'Person',
    '@id': new URL('/#person', origin).href,
    name: 'Anibal Andrade',
    url: new URL('/about/', origin).href,
    image: new URL(author.avatar, origin).href,
    sameAs: hero.socials.filter(({ url }) => url.startsWith('https://')).map(({ url }) => url),
  }

  const website = {
    '@type': 'WebSite',
    '@id': new URL('/#website', origin).href,
    name: site.title,
    url: new URL('/', origin).href,
    inLanguage: site.lang,
    author: { '@id': person['@id'] },
  }

  return { person, website }
}

export function getSiteJsonLd(origin: URL) {
  const { person, website } = getSiteEntities(origin)
  return { '@context': 'https://schema.org', '@graph': [person, website] }
}
