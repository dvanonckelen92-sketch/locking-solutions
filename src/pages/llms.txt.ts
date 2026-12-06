import type { APIRoute } from 'astro';
import { business, openingRates } from '../data/business';
import { getServices } from '../data/services';
import { pages, servicePath } from '../i18n';
const services = getServices('nl');

// Korte, feitelijke samenvatting van de site voor taalmodellen.
export const GET: APIRoute = () => {
  const lines = [
    `# ${business.name}`,
    '',
    `> Slotenmaker uit ${business.city} (België) voor particulieren en bedrijven. Focus op ${business.area.region}, binnen ongeveer ${business.area.radiusKm} km rond ${business.city} (onder meer ${business.area.towns.join(', ')}), maar actief in heel België. Telefonisch bereikbaar en interventies 24/7; kantoor ${business.hours.label} ${business.hours.opens}–${business.hours.closes}.`,
    '',
    `- Telefoon: ${business.phoneDisplay}`,
    `- E-mail: ${business.email}`,
    `- Adres: ${business.street}, ${business.postalCode} ${business.city}`,
    `- Btw: ${business.vat}`,
    `- Zaakvoerder: ${business.owner}`,
    '',
    '## Diensten',
    '',
    ...services.map((s) => `- [${s.name}](${business.url}/diensten/${s.slug}): ${s.short}`),
    '',
    '## Services en français',
    '',
    `- [Page d’accueil](${business.url}${pages.home.fr})`,
    ...getServices('fr').map((s) => `- [${s.name}](${business.url}${servicePath('fr', s.slug)}): ${s.short}`),
    '',
    '## Tarieven deur openen',
    '',
    'Prijs per uur, exclusief btw:',
    '',
    ...openingRates.periods.map((p) => `- ${p.label} (${p.when}): € ${p.price}`),
    '',
    `Binnen ${openingRates.radiusKm} km rond ${business.city} zonder verplaatsingskosten, daarbuiten met verplaatsingskosten. Na de interventie kan de deur altijd minstens met een tijdelijk slot weer afgesloten worden. Btw: 6% voor een privéwoning ouder dan 10 jaar, 21% voor een woning jonger dan 10 jaar.`,
    '',
    '## Meer',
    '',
    `- [Over ons](${business.url}/over-ons)`,
    `- [Samenwerking met vastgoedkantoren, syndici en aannemers](${business.url}/samenwerking)`,
    `- [Contact](${business.url}/contact)`,
    `- [Google Bedrijfsprofiel](${business.google.profile})`,
    `- [Facebook](${business.facebook})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
