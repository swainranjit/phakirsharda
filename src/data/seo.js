// Single source of truth for SEO: canonical domain, per-route metadata and JSON-LD.
//
// Used in two places, so it must stay plain JavaScript with explicit `.js` imports:
//   - in the browser by src/hooks/usePageMeta.js (updates <head> on client-side navigation)
//   - in Node by scripts/seo.mjs (sitemap, robots.txt, .htaccess routes, per-route HTML at build time)
//
// Every fact used here comes from src/data/site.js or src/data/businesses.js. Do not add ratings,
// awards, founding dates, employee counts or social profiles unless the company verifies them.

import { company, offices, subsidiaries, trust } from './site.js'
import { businesses } from './businesses.js'

export const SITE_URL = 'https://www.phakirsarada.com'
export const SITE_NAME = company.legalName
export const LOCALE = 'en_IN'

// 1200×630 share image in public/images (verified to exist).
export const DEFAULT_IMAGE = {
  path: '/images/og-image.jpg',
  width: 1200,
  height: 630,
  alt: `${company.legalName} logo with its five businesses: mining, construction, manufacturing, transportation and industrial training`,
}

// 512×512 square logo in public/icons (verified to exist). Used as the Organization logo.
const LOGO = { path: '/icons/icon-512.png', width: 512, height: 512 }

/** Absolute canonical URL. Home is `/`; every other path has no trailing slash. */
export function absoluteUrl(path = '/') {
  const clean = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`
  return `${SITE_URL}${clean}`
}

// ---------------------------------------------------------------------------
// Per-route metadata
// ---------------------------------------------------------------------------

const HOME = { name: 'Home', path: '/' }

// Per-business titles and descriptions. Facts match the business pages (businesses.js).
const businessCopy = {
  mining: {
    title: `Mining Operations in Odisha | ${SITE_NAME}`,
    description:
      'Mining operations of Phakir Sarada Private Limited in the Keonjhar, Sundargarh, Jajpur and Mayurbhanj districts of Odisha. Send us a mining enquiry.',
  },
  construction: {
    title: `Construction in Paradip, Odisha | ${SITE_NAME}`,
    description:
      'Construction work at Paradip, Odisha, through our subsidiary Suntech Infra Consultancy Private Limited. Find the Paradip office and send a construction enquiry.',
  },
  manufacturing: {
    title: `Manufacturing | ${SITE_NAME}`,
    description:
      'Manufacturing at Phakir Sarada Private Limited, serving industrial customers as part of a diversified industrial group rooted in Odisha. Send a manufacturing enquiry.',
  },
  transportation: {
    title: `Transportation & Logistics | ${SITE_NAME}`,
    description:
      'Transportation and logistics services from Phakir Sarada Private Limited for moving materials and goods. Send us a transport or logistics enquiry.',
  },
  'industrial-training': {
    title: `Industrial Training in Data, Cloud & IT | ${SITE_NAME}`,
    description:
      'Job-focused training in data engineering, data science, cloud computing, QA testing, and VMware, Windows and Red Hat Linux administration in Bengaluru and Bhubaneswar.',
  },
}

/**
 * Page entries. Fields:
 *   path        canonical path (also the React Router route)
 *   title       full <title> (already includes the brand)
 *   description unique meta description
 *   schemaType  schema.org WebPage subtype
 *   breadcrumb  trail after Home, as [{ name, path }]
 *   indexable   false = noindex and left out of the sitemap
 */
export const pages = {
  home: {
    path: '/',
    title: `${SITE_NAME} | Mining, Construction & Manufacturing`,
    description:
      'Phakir Sarada Private Limited is an industrial group rooted in Odisha, working in mining, construction, manufacturing, transportation and industrial training.',
    schemaType: 'WebPage',
    breadcrumb: [],
  },
  about: {
    path: '/about',
    title: `About Us | ${SITE_NAME}`,
    description:
      'Meet the leadership of Phakir Sarada Private Limited, an industrial group rooted in Odisha, and learn about our mission, values and five businesses.',
    schemaType: 'AboutPage',
    breadcrumb: [{ name: 'About Us', path: '/about' }],
  },
  businesses: {
    path: '/businesses',
    title: `Our Businesses | ${SITE_NAME}`,
    description:
      'Explore the five businesses of Phakir Sarada Private Limited: mining, construction, manufacturing, transportation and logistics, and industrial training.',
    schemaType: 'CollectionPage',
    breadcrumb: [{ name: 'Businesses', path: '/businesses' }],
  },
  projects: {
    path: '/projects',
    title: `Projects & Operations | ${SITE_NAME}`,
    description:
      'Projects and operations of Phakir Sarada Private Limited: construction at Paradip, mining in four districts of Odisha, and the clients we work with.',
    schemaType: 'CollectionPage',
    breadcrumb: [{ name: 'Projects & Operations', path: '/projects' }],
  },
  community: {
    path: '/community',
    title: `${trust.name} | Community | ${SITE_NAME}`,
    description: `The ${trust.name}, associated with Phakir Sarada Private Limited: ${trust.tagline}. Learn about the trust and how to get in touch.`,
    schemaType: 'WebPage',
    breadcrumb: [{ name: 'Community', path: '/community' }],
    about: { '@type': 'Organization', name: trust.name, url: trust.website },
  },
  locations: {
    path: '/locations',
    title: `Office Locations in Odisha & Bengaluru | ${SITE_NAME}`,
    description:
      'Addresses and maps for our offices in Bengaluru, Bhubaneswar, Jagatsinghpur and Paradip, our training centres, and our mining districts in Odisha.',
    schemaType: 'WebPage',
    breadcrumb: [{ name: 'Locations', path: '/locations' }],
  },
  careers: {
    path: '/careers',
    title: `Careers | ${SITE_NAME}`,
    description:
      'Careers at Phakir Sarada Private Limited across mining, construction, manufacturing, transportation and industrial training. See openings and how to apply.',
    schemaType: 'WebPage',
    breadcrumb: [{ name: 'Careers', path: '/careers' }],
  },
  contact: {
    path: '/contact',
    title: `Contact & Business Enquiry | ${SITE_NAME}`,
    description:
      'Contact Phakir Sarada Private Limited for business, training, vendor, partnership, community and careers enquiries. Phone, email and office addresses.',
    schemaType: 'ContactPage',
    breadcrumb: [{ name: 'Contact', path: '/contact' }],
  },
  privacy: {
    path: '/privacy',
    title: `Privacy Notice | ${SITE_NAME}`,
    description:
      "How Phakir Sarada Private Limited collects, uses and protects the personal information you send through this website's enquiry form.",
    schemaType: 'WebPage',
    breadcrumb: [{ name: 'Privacy Notice', path: '/privacy' }],
  },
  notFound: {
    path: null, // no canonical: a 404 page is not a real URL
    title: `Page Not Found | ${SITE_NAME}`,
    description: 'The page you were looking for could not be found on the Phakir Sarada Private Limited website.',
    indexable: false,
  },
}

// Business pages, generated from businesses.js so a new vertical gets a route, a sitemap entry and metadata.
export const businessPages = Object.fromEntries(
  businesses.map((b) => {
    const copy = businessCopy[b.slug] ?? { title: `${b.name} | ${SITE_NAME}`, description: b.summary }
    const path = `/businesses/${b.slug}`
    return [
      b.slug,
      {
        path,
        ...copy,
        schemaType: 'WebPage',
        breadcrumb: [
          { name: 'Businesses', path: '/businesses' },
          { name: b.name, path },
        ],
        business: b.slug,
      },
    ]
  }),
)

/** Every indexable page in sitemap order. */
export function indexablePages() {
  const { home, about, businesses: biz, projects, community, locations, careers, contact, privacy } = pages
  return [home, about, biz, ...Object.values(businessPages), projects, community, locations, careers, contact, privacy].filter(
    (p) => p.indexable !== false,
  )
}

// ---------------------------------------------------------------------------
// Structured data (JSON-LD, one @graph per page, entities linked by stable @id)
// ---------------------------------------------------------------------------

const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`
const subsidiaryId = (id) => `${SITE_URL}/#${id}`

// addressLines: street lines first; the last line holds city/state/postcode.
function postalAddress(o) {
  return {
    '@type': 'PostalAddress',
    streetAddress: o.addressLines.slice(0, -1).join(', '),
    addressLocality: o.city,
    addressRegion: o.state,
    ...(o.postalCode && { postalCode: o.postalCode }),
    addressCountry: 'IN',
  }
}

function organization() {
  const corporate = offices.find((o) => o.id === 'bengaluru')
  const otherOffices = offices.filter((o) => o.id !== 'bengaluru' && !o.entity)
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: company.legalName,
    legalName: company.legalName,
    alternateName: company.shortName,
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: absoluteUrl(LOGO.path), width: LOGO.width, height: LOGO.height },
    image: absoluteUrl(DEFAULT_IMAGE.path),
    email: company.email,
    telephone: company.phoneHref.replace(/^tel:/, ''),
    address: postalAddress(corporate),
    location: otherOffices.map((o) => ({ '@type': 'Place', name: `${o.city} office`, address: postalAddress(o) })),
    subOrganization: subsidiaries.map((s) => ({ '@id': subsidiaryId(s.id) })),
  }
}

function subsidiaryNodes() {
  return subsidiaries.map((s) => {
    const office = offices.find((o) => o.id === s.officeId)
    return {
      '@type': 'Organization',
      '@id': subsidiaryId(s.id),
      name: s.name,
      parentOrganization: { '@id': ORG_ID },
      ...(office && { address: postalAddress(office) }),
    }
  })
}

function website() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: 'en-IN',
    publisher: { '@id': ORG_ID },
  }
}

function breadcrumbList(page, url) {
  const trail = [HOME, ...page.breadcrumb]
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
  }
}

function service(page, url) {
  const b = businesses.find((x) => x.slug === page.business)
  const provider = b.subsidiary ? { '@id': subsidiaryId(b.subsidiary) } : { '@id': ORG_ID }
  const areaServed =
    b.slug === 'industrial-training' || !b.locations.length
      ? undefined
      : b.locations.map((l) => ({ '@type': 'Place', name: `${l}, Odisha` }))
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: b.name,
    serviceType: b.name,
    description: b.summary,
    url,
    provider,
    ...(areaServed && { areaServed }),
  }
}

/** The full JSON-LD @graph for a page, or null for non-indexable pages. */
export function structuredData(page) {
  if (page.indexable === false) return null
  const url = absoluteUrl(page.path)
  const isHome = page.path === '/'
  const webPage = {
    '@type': page.schemaType ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    ...(isHome || page.schemaType === 'AboutPage' ? { about: { '@id': ORG_ID } } : {}),
    ...(page.about ? { about: page.about } : {}),
    ...(page.business ? { mainEntity: { '@id': `${url}#service` } } : {}),
    ...(!isHome ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
  }
  const graph = [organization(), ...subsidiaryNodes(), website(), webPage]
  if (!isHome) graph.push(breadcrumbList(page, url))
  if (page.business) graph.push(service(page, url))
  return { '@context': 'https://schema.org', '@graph': graph }
}

// ---------------------------------------------------------------------------
// Head tags: one list rendered to HTML at build time and applied to the DOM at runtime,
// so both always agree. Every page emits the same keys (except canonical/og:url/JSON-LD on 404).
// ---------------------------------------------------------------------------

export function headTags(page) {
  const indexable = page.indexable !== false
  const url = indexable ? absoluteUrl(page.path) : null
  const image = absoluteUrl(DEFAULT_IMAGE.path)
  const ld = structuredData(page)
  const tags = [
    { tag: 'title', text: page.title },
    { tag: 'meta', name: 'description', content: page.description },
    { tag: 'meta', name: 'robots', content: indexable ? 'index, follow, max-image-preview:large' : 'noindex, follow' },
    url && { tag: 'link', rel: 'canonical', href: url },
    { tag: 'meta', property: 'og:type', content: 'website' },
    { tag: 'meta', property: 'og:site_name', content: SITE_NAME },
    { tag: 'meta', property: 'og:locale', content: LOCALE },
    { tag: 'meta', property: 'og:title', content: page.title },
    { tag: 'meta', property: 'og:description', content: page.description },
    url && { tag: 'meta', property: 'og:url', content: url },
    { tag: 'meta', property: 'og:image', content: image },
    { tag: 'meta', property: 'og:image:width', content: String(DEFAULT_IMAGE.width) },
    { tag: 'meta', property: 'og:image:height', content: String(DEFAULT_IMAGE.height) },
    { tag: 'meta', property: 'og:image:alt', content: DEFAULT_IMAGE.alt },
    { tag: 'meta', name: 'twitter:card', content: 'summary_large_image' },
    { tag: 'meta', name: 'twitter:title', content: page.title },
    { tag: 'meta', name: 'twitter:description', content: page.description },
    { tag: 'meta', name: 'twitter:image', content: image },
    { tag: 'meta', name: 'twitter:image:alt', content: DEFAULT_IMAGE.alt },
    ld && { tag: 'script', id: 'structured-data', type: 'application/ld+json', text: JSON.stringify(ld) },
  ]
  return tags.filter(Boolean)
}
