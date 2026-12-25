import { getCollection, type CollectionEntry } from 'astro:content';

const basis = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Interner Link inklusive base, z. B. pfad('/rezept/x/') → /rezepte/rezept/x/ */
export const pfad = (ziel: string): string => `${basis}${ziel}`;

/** Alle Rezepte nach Titel sortiert. Bricht bei Formatfehlern ab, die das Schema nicht sieht. */
export async function alleRezepte() {
  const rezepte = await getCollection('rezepte');
  for (const { id, body } of rezepte) {
    if (!/^[a-z0-9-]+$/.test(id)) {
      throw new Error(`Rezept "${id}": Dateiname nur aus a-z, 0-9 und "-", ohne Unterordner.`);
    }
    if (!/^1\.\s+\S/m.test(body ?? '')) {
      throw new Error(`Rezept "${id}": Die Zubereitung muss eine nummerierte Liste sein ("1. ...").`);
    }
  }
  return rezepte.sort((a, b) => a.data.titel.localeCompare(b.data.titel, 'de'));
}

/** Enthält das Rezept noch Platzhalter ("?") oder offene Fragen? */
export function istUnvollstaendig({ data, body }: CollectionEntry<'rezepte'>): boolean {
  return (
    !!data.offen ||
    data.portionen === '?' ||
    data.zeitMinuten === '?' ||
    data.schwierigkeit === '?' ||
    data.zutaten.some((g) => g.zutaten.some((z) => z.menge === '?' || z.name === '?')) ||
    /^\d+\.\s+\?\s*$/m.test(body ?? '')
  );
}

/** Öffnet die Rezeptdatei direkt im GitHub-Editor. */
export const bearbeitenLink = (id: string): string =>
  `https://github.com/tobiasbuilds/rezepte/edit/main/src/content/rezepte/${id}.md`;

export function formatiereZeit(minuten: number | '?'): string {
  if (minuten === '?') return '?';
  const h = Math.floor(minuten / 60);
  const min = minuten % 60;
  return [h && `${h} Std.`, min && `${min} Min.`].filter(Boolean).join(' ');
}

/** Zerlegt "Name, https://..." in Text und Link. */
export function zerlegeQuelle(quelle: string): { text: string; url?: string } {
  const url = quelle.match(/https?:\/\/\S+/)?.[0];
  if (!url) return { text: quelle };
  const text = quelle.replace(url, '').replace(/[\s,:–-]+$/, '').trim();
  return { text: text || new URL(url).hostname.replace(/^www\./, ''), url };
}
