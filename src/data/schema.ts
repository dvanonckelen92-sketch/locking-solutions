import { business, ratesFor } from './business';
import type { Lang } from '../i18n';
import { plain } from './inline';

/** FAQPage: enkel met vragen die zichtbaar op dezelfde pagina staan. */
export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: plain(item.a) },
  })),
});

const id = `${business.url}/#bedrijf`;

/** Locksmith (subtype van LocalBusiness). Alles hierin staat zichtbaar op de site. */
export const localBusiness = (imageUrl: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Locksmith',
  '@id': id,
  name: business.name,
  url: business.url,
  logo: `${business.url}/logo.jpg`,
  image: imageUrl,
  telephone: '+32494486670',
  email: business.email,
  vatID: business.vat.replace(/\s/g, ''),
  founder: { '@type': 'Person', name: business.owner, jobTitle: business.ownerRole },
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.street,
    postalCode: business.postalCode,
    addressLocality: business.city,
    addressCountry: business.country,
  },
  // 24/7 bereikbaar, identiek aan het Google Bedrijfsprofiel en zichtbaar op de site.
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  ],
  hasMap: business.google.profile,
  sameAs: [business.google.profile],
  geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
  // Focus op ongeveer 30 km rond Heers (Haspengouw), maar actief in heel België.
  areaServed: [
    {
      '@type': 'GeoCircle',
      geoMidpoint: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
      geoRadius: business.area.radiusKm * 1000,
    },
    { '@type': 'Place', name: business.area.region, alternateName: 'Hesbaye' },
    { '@type': 'Country', name: 'België' },
  ],
});

export const breadcrumbs = (items: { name: string; path?: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    ...(item.path ? { item: `${business.url}${item.path}` } : {}),
  })),
});

export const serviceSchema = (name: string, description: string, path: string, withRates = false, lang: Lang = 'nl') => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: `${business.url}${path}`,
  provider: { '@id': id },
  areaServed: { '@type': 'Country', name: 'België' },
  inLanguage: lang === 'fr' ? 'fr-BE' : 'nl-BE',
  ...(withRates ? { offers: rateOffers(path, lang) } : {}),
});

/** De tarieven voor deur openen, zoals ze zichtbaar op de dienstpagina staan. */
const rateOffers = (path: string, lang: Lang) =>
  ratesFor(lang).map((p) => ({
    '@type': 'Offer',
    name: `${p.label} (${p.when}), ${lang === 'fr' ? 'première heure' : 'eerste uur'}`,
    url: `${business.url}${path}#${lang === 'fr' ? 'tarifs' : 'tarieven'}`,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: p.price,
      priceCurrency: 'EUR',
      valueAddedTaxIncluded: false,
      unitCode: 'HUR',
      referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'HUR' },
    },
  }));
