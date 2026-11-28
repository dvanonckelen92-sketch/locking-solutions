// Zet een korte tekst met [ankertekst](/pad) om naar veilige HTML, zodat
// dienstteksten in services.ts interne links in lopende tekst kunnen bevatten.
const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const inline = (text: string) =>
  escape(text).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>');

/** Dezelfde tekst zonder linkopmaak, voor schema.org en llms.txt. */
export const plain = (text: string) => text.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '$1');
