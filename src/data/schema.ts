import { business, openingRates } from './business';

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
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: business.hours.opens,
      closes: business.hours.closes,
    },
  ],
  areaServed: { '@type': 'Country', name: 'België' },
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

export const serviceSchema = (name: string, description: string, path: string, withRates = false) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: `${business.url}${path}`,
  provider: { '@id': id },
  areaServed: { '@type': 'Country', name: 'België' },
  ...(withRates ? { offers: rateOffers(path) } : {}),
});

/** De tarieven voor deur openen, zoals ze zichtbaar op de dienstpagina staan. */
const rateOffers = (path: string) =>
  openingRates.periods.map((p) => ({
    '@type': 'Offer',
    name: `${p.label} (${p.when}), eerste uur`,
    url: `${business.url}${path}#tarieven`,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: p.price,
      priceCurrency: 'EUR',
      valueAddedTaxIncluded: false,
      unitCode: 'HUR',
      referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'HUR' },
    },
  }));
