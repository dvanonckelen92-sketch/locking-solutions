// Eén bron voor naam, adres en telefoon (NAP). Deze gegevens moeten identiek
// zijn aan het Google Bedrijfsprofiel.
export const business = {
  name: 'Locking Solutions',
  owner: 'Robby Adams',
  ownerRole: 'Zaakvoerder & technieker',
  phoneDisplay: '+32 494 48 66 70',
  phoneHref: 'tel:+32494486670',
  /** WhatsApp op hetzelfde nummer */
  whatsapp: '32494486670',
  email: 'info@lockingsolutions.be',
  street: 'Breedpadstraat 44',
  postalCode: '3870',
  city: 'Heers',
  country: 'BE',
  vat: 'BE 1003 409 075',
  url: 'https://lockingsolutions.be',
  /** Kantooruren. Telefonisch bereikbaar is de zaak 24/7, zoals in het Bedrijfsprofiel. */
  hours: { label: 'Ma–Vr', opens: '07:30', closes: '18:30' },
  /** Google Bedrijfsprofiel (place ID gecontroleerd op 28/11/2026). */
  google: {
    profile: 'https://www.google.com/maps/place/?q=place_id:ChIJu8XPV9sFwUcROIZrDVI0o-o',
    review: 'https://search.google.com/local/writereview?placeid=ChIJu8XPV9sFwUcROIZrDVI0o-o',
  },
  /** Facebookpagina */
  facebook: 'https://www.facebook.com/profile.php?id=61593589590815',
  mapsHref: 'https://www.google.com/maps/place/?q=place_id:ChIJu8XPV9sFwUcROIZrDVI0o-o',
  /** Coördinaten uit het Google Bedrijfsprofiel */
  geo: { lat: 50.7275236, lng: 5.2507217 },
  /**
   * Werkgebied: actief in heel België, met de focus op ongeveer 30 km rond Heers.
   * De gemeenten liggen hemelsbreed allemaal binnen 30 km van het adres.
   */
  area: {
    radiusKm: 30,
    region: 'Haspengouw',
    towns: ['Sint-Truiden', 'Borgloon', 'Tongeren', 'Landen', 'Hasselt', 'Borgworm'],
  },
} as const;

/**
 * Tarieven voor dringend een deur openen: prijs per uur, excl. btw.
 * Eén bron voor de dienstpagina, de homepagina, schema.org en llms.txt.
 */
export const openingRates = {
  radiusKm: 15,
  periods: [
    {
      id: 'dag',
      label: 'Werkuren',
      when: 'Ma–vr 7u30–18u30',
      price: 65,
      fr: { label: 'Heures de bureau', when: 'Lu–ve 7h30–18h30' },
    },
    {
      id: 'avond',
      label: 'Avond',
      when: 'Ma–vr 18u30–22u00',
      price: 105,
      fr: { label: 'Soirée', when: 'Lu–ve 18h30–22h00' },
    },
    {
      id: 'nacht',
      label: 'Nacht en weekend',
      when: '22u00–7u30, za en zo',
      price: 165,
      fr: { label: 'Nuit et week-end', when: '22h00–7h30, sa et di' },
    },
  ],
} as const;

/** Tarieven met labels in de gevraagde taal. */
export const ratesFor = (lang: 'nl' | 'fr') =>
  openingRates.periods.map((p) => ({
    id: p.id,
    price: p.price,
    label: lang === 'fr' ? p.fr.label : p.label,
    when: lang === 'fr' ? p.fr.when : p.when,
  }));

/** Werkgebied met plaatsnamen in de gevraagde taal. */
export const areaFor = (lang: 'nl' | 'fr') =>
  lang === 'fr'
    ? {
        radiusKm: business.area.radiusKm,
        region: 'Hesbaye',
        towns: ['Saint-Trond', 'Looz', 'Tongres', 'Landen', 'Hasselt', 'Waremme'],
      }
    : business.area;

/** Hosting en formulieren via Netlify (staat ook in de privacyverklaring). */
export const host = { name: 'Netlify', privacyUrl: 'https://www.netlify.com/privacy/' };

/** Credit van de webdesigner in de footer. */
export const credit = { name: 'Coop Consult', url: 'https://coopconsult.be' };
