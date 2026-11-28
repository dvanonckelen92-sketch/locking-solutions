// Tweetaligheid: Nederlands op de bestaande adressen, Frans onder /fr met Franse slugs.
export type Lang = 'nl' | 'fr';
export const langs: Lang[] = ['nl', 'fr'];

export const getLang = (url: URL): Lang => (/^\/fr(\/|$|\.html)/.test(url.pathname) ? 'fr' : 'nl');

/** Vaste pagina's per taal. */
export const pages = {
  home: { nl: '/', fr: '/fr' },
  services: { nl: '/diensten', fr: '/fr/services' },
  about: { nl: '/over-ons', fr: '/fr/a-propos' },
  contact: { nl: '/contact', fr: '/fr/contact' },
  partners: { nl: '/samenwerking', fr: '/fr/collaboration' },
  privacy: { nl: '/privacy', fr: '/fr/confidentialite' },
  thanks: { nl: '/bedankt', fr: '/fr/merci' },
} as const;
export type PageKey = keyof typeof pages;

export const servicePath = (lang: Lang, slug: string) =>
  lang === 'nl' ? `/diensten/${slug}` : `/fr/services/${slug}`;

export const htmlLang = { nl: 'nl-BE', fr: 'fr-BE' } as const;
export const ogLocale = { nl: 'nl_BE', fr: 'fr_BE' } as const;

/** Korte vaste teksten die in meerdere onderdelen terugkomen. */
export const ui = {
  nl: {
    skip: 'Naar de inhoud',
    home: 'Home',
    homeAria: 'Locking Solutions, naar de startpagina',
    mainNav: 'Hoofdmenu',
    menu: 'Menu',
    breadcrumbs: 'Kruimelpad',
    nav: { services: 'Diensten', about: 'Over ons', contact: 'Contact', partners: 'Samenwerking', privacy: 'Privacyverklaring' },
    callAria: (phone: string) => `Bel ${phone}, dag en nacht`,
    call: 'Bel',
    switchLabel: 'FR',
    switchAria: 'Version française',
    interventions: 'Interventies',
    days: 'Ma–Vr',
    contactDetails: 'Gegevens',
    hours: 'Openingsuren',
    vat: 'Btw',
    footerAbout: (city: string, region: string) =>
      `Slotenmaker uit ${city}, voor particulieren en bedrijven in ${region} en heel België. Interventies dag en nacht, 7 dagen op 7.`,
    googleProfile: 'Ons Google-profiel',
    writeReview: 'Schrijf een review',
    madeBy: 'Website door',
    moreAbout: (name: string) => `Meer over ${name.toLowerCase()}`,
    faqTitle: 'Veelgestelde vragen',
    dialLabel: 'WACHTDIENST',
    cylinder: {
      title: 'Doorsnede van een cilinderslot: de sleutel lijnt de pinnen uit op de breuklijn',
      size: 'Ø 30 MM · PROFIELCILINDER',
      shear: 'BREUKLIJN',
      locked: 'Vergrendeld',
      open: 'Ontgrendeld',
      replay: 'Opnieuw',
    },
  },
  fr: {
    skip: 'Aller au contenu',
    home: 'Accueil',
    homeAria: 'Locking Solutions, vers la page d’accueil',
    mainNav: 'Menu principal',
    menu: 'Menu',
    breadcrumbs: 'Fil d’Ariane',
    nav: { services: 'Services', about: 'À propos', contact: 'Contact', partners: 'Collaboration', privacy: 'Confidentialité' },
    callAria: (phone: string) => `Appelez le ${phone}, jour et nuit`,
    call: 'Appelez le',
    switchLabel: 'NL',
    switchAria: 'Nederlandse versie',
    interventions: 'Interventions',
    days: 'Lu–Ve',
    contactDetails: 'Coordonnées',
    hours: 'Heures d’ouverture',
    vat: 'TVA',
    footerAbout: (city: string, region: string) =>
      `Serrurier à ${city}, pour particuliers et entreprises en ${region} et dans toute la Belgique. Interventions jour et nuit, 7 jours sur 7.`,
    googleProfile: 'Notre profil Google',
    writeReview: 'Laisser un avis',
    madeBy: 'Site web par',
    moreAbout: (name: string) => `En savoir plus`,
    faqTitle: 'Questions fréquentes',
    dialLabel: 'SERVICE DE GARDE',
    cylinder: {
      title: 'Coupe d’un cylindre de serrure : la clé aligne les goupilles sur la ligne de cisaillement',
      size: 'Ø 30 MM · CYLINDRE PROFILÉ',
      shear: 'LIGNE DE COUPE',
      locked: 'Verrouillé',
      open: 'Déverrouillé',
      replay: 'Rejouer',
    },
  },
} as const;
