// Eén bron voor naam, adres en telefoon (NAP). Deze gegevens moeten identiek
// zijn aan het Google Bedrijfsprofiel.
export const business = {
  name: 'Locking Solutions',
  owner: 'Robby Adams',
  ownerRole: 'Zaakvoerder & technieker',
  phoneDisplay: '+32 494 48 66 70',
  phoneHref: 'tel:+32494486670',
  email: 'info@lockingsolutions.be',
  street: 'Breedpadstraat 44',
  postalCode: '3870',
  city: 'Heers',
  country: 'BE',
  vat: 'BE 1003 409 075',
  url: 'https://lockingsolutions.be',
  hours: { label: 'Ma–Vr', opens: '07:30', closes: '18:30' },
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Breedpadstraat+44%2C+3870+Heers',
} as const;

/**
 * Tarieven voor dringend een deur openen: prijs voor het eerste uur, excl. btw.
 * Eén bron voor de dienstpagina, de homepagina, schema.org en llms.txt.
 */
export const openingRates = {
  radiusKm: 15,
  periods: [
    { id: 'dag', label: 'Werkuren', when: 'Ma–vr 7u30–18u30', price: 65 },
    { id: 'avond', label: 'Avond', when: 'Ma–vr 18u30–22u00', price: 105 },
    { id: 'nacht', label: 'Nacht en weekend', when: '22u00–7u30, za en zo', price: 165 },
  ],
} as const;

/** Hosting en formulieren via Netlify (staat ook in de privacyverklaring). */
export const host = { name: 'Netlify', privacyUrl: 'https://www.netlify.com/privacy/' };

/** Credit van de webdesigner in de footer. */
export const credit = { name: 'Coop Consult', url: 'https://coopconsult.be' };
