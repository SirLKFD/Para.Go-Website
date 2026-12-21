import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { homeHead } from '../src/seo'

it('keeps search and social metadata aligned for the homepage', () => {
  const url = 'https://parago.top/'
  const { links, meta } = homeHead()
  const title = meta.find((tag) => tag.title)?.title
  const description = meta.find((tag) => tag.name === 'description')?.content
  expect(title).toBeTruthy()
  expect(description).toBeTruthy()
  expect(links).toContainEqual({ rel: 'canonical', href: url })
  expect(meta).toContainEqual({ property: 'og:url', content: url })
  expect(meta).toContainEqual({ name: 'twitter:url', content: url })
  expect(meta).toContainEqual({
    name: 'twitter:card',
    content: 'summary_large_image',
  })
  for (const key of ['title', 'description', 'image', 'image:alt']) {
    const value = meta.find((tag) => tag.property === 'og:' + key)?.content
    expect(value).toBeTruthy()
    expect(meta).toContainEqual({ name: 'twitter:' + key, content: value })
  }
  const schema = meta.find((tag) => tag['script:ld+json'])?.['script:ld+json']
  expect(schema?.['@graph']).toContainEqual(
    expect.objectContaining({
      '@type': 'WebPage',
      url,
      name: title,
      description,
    }),
  )
})

it('lists only the canonical homepage in the sitemap', () => {
  const xml = readFileSync('assets/sitemap.xml', 'utf8')
  expect(xml.match(/<loc>[^<]+<\/loc>/g)).toEqual([
    '<loc>https://parago.top/</loc>',
  ])
})

it('describes the actual social card PNG', () => {
  const { meta } = homeHead()
  const image = meta.find((tag) => tag.property === 'og:image')?.content
  const { pathname } = new URL(image!, 'https://parago.top')
  const data = readFileSync('assets' + pathname)
  expect(data.toString('ascii', 1, 4)).toBe('PNG')
  expect(meta).toContainEqual({
    property: 'og:image:type',
    content: 'image/png',
  })
  expect(meta).toContainEqual({
    property: 'og:image:width',
    content: String(data.readUInt32BE(16)),
  })
  expect(meta).toContainEqual({
    property: 'og:image:height',
    content: String(data.readUInt32BE(20)),
  })
})
