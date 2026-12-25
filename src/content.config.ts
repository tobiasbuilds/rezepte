import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);

// "?" ist der Platzhalter für Angaben, die noch nachgetragen werden.
const offeneZahl = <T extends z.ZodType>(zahl: T) => z.union([zahl, z.literal('?')]);

// strictObject: Tippfehler in Feldnamen (z. B. "einhiet") brechen den Build ab.
const zutat = z.strictObject({
  name: text,
  menge: offeneZahl(z.number().positive()).optional(),
  einheit: text.optional(),
});

const zutatengruppe = z.strictObject({
  gruppe: text.optional(),
  zutaten: z.array(zutat).min(1),
});

const rezepte = defineCollection({
  loader: glob({ base: './src/content/rezepte', pattern: '**/*.md' }),
  schema: z.strictObject({
    titel: text,
    beschreibung: text.optional(),
    kategorie: text,
    tags: z.array(text),
    portionen: offeneZahl(z.number().int().positive()),
    // Was die Portionenzahl zählt, z. B. "Knödel"
    ergebnis: text.default('Portionen'),
    // Ergänzt die Portionenzahl, z. B. "2 Personen über 2 Tage"
    portionenHinweis: text.optional(),
    zeitMinuten: offeneZahl(z.number().int().positive()).optional(),
    schwierigkeit: text.optional(),
    utensilien: z.array(text).min(1).optional(),
    quelle: text.optional(),
    zutaten: z.array(zutatengruppe).min(1),
    // Offene Fragen, sichtbar auf der Rezeptseite
    offen: z.array(text).min(1).optional(),
  }),
});

export const collections = { rezepte };
