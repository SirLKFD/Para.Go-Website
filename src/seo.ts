const origin = 'https://parago.top'
const siteName = 'Para.Go'
const imagePath = '/og-image.png?v=2'
const imageAlt =
  'Para.Go passenger app, contactless fare card and a modern Cebu jeepney'

const pages = {
  '/': {
    title: 'Para.Go | Cebu Jeepney Tracking & Cashless Fares',
    description:
      'See how Para.Go helps Cebu jeepney riders track their ride, check available seats and pay fares with a tap.',
    type: 'WebPage',
  },
  '/about': {
    title: 'About Para.Go | Cebu’s Smart Jeepney Project',
    description:
      'Learn how a CIT-U engineering thesis brought GPS tracking and automatic passenger counting to Cebu’s jeepneys.',
    type: 'AboutPage',
  },
}

export function pageHead(path: keyof typeof pages) {
  const { title, description, type } = pages[path]
  const url = origin + path
  // Devtools displays the local asset even before Hosting has been updated.
  const image = import.meta.env.DEV ? imagePath : origin + imagePath
  const organizationId = origin + '/#organization'
  const websiteId = origin + '/#website'

  return {
    links: [{ rel: 'canonical', href: url }],
    meta: [
      { title },
      { name: 'description', content: description },
      {
        name: 'robots',
        content:
          'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: siteName },
      { property: 'og:locale', content: 'en_PH' },
      { property: 'og:url', content: url },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: image },
      { property: 'og:image:type', content: 'image/png' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: imageAlt },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:url', content: url },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
      { name: 'twitter:image:alt', content: imageAlt },
      {
        'script:ld+json': {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': organizationId,
              name: siteName,
              url: origin + '/',
              logo: origin + '/logo512.png',
              sameAs: [
                'https://www.facebook.com/profile.php?id=61579400990238',
              ],
            },
            {
              '@type': 'WebSite',
              '@id': websiteId,
              url: origin + '/',
              name: siteName,
              alternateName: ['ParaGo', 'Para Go'],
              inLanguage: 'en-PH',
              publisher: { '@id': organizationId },
            },
            {
              '@type': type,
              '@id': url + '#webpage',
              url,
              name: title,
              description,
              inLanguage: 'en-PH',
              isPartOf: { '@id': websiteId },
              about: { '@id': organizationId },
              image: origin + imagePath,
            },
          ],
        },
      },
    ],
  }
}
