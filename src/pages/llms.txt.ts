import type { APIRoute } from 'astro';
import { business } from '../data/business';
import { services } from '../data/services';

// Korte, feitelijke samenvatting van de site voor taalmodellen.
export const GET: APIRoute = () => {
  const lines = [
    `# ${business.name}`,
    '',
    `> Slotenmaker uit ${business.city} (België) voor particulieren en bedrijven, actief in heel België. Interventies 24/7; kantoor ${business.hours.label} ${business.hours.opens}–${business.hours.closes}.`,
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
    '## Meer',
    '',
    `- [Over ons](${business.url}/over-ons)`,
    `- [Contact](${business.url}/contact)`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
