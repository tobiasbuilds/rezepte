import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);

// strictObject: Tippfehler in Feldnamen (z. B. "einhiet") brechen den Build ab.
const zutat = z.strictObject({
  name: text,
  menge: z.number().positive().optional(),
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
    portionen: z.number().int().positive(),
    // Was die Portionenzahl zählt, z. B. "Knödel"
    ergebnis: text.default('Portionen'),
    zeitMinuten: z.number().int().positive().optional(),
    quelle: text.optional(),
    zutaten: z.array(zutatengruppe).min(1),
    // Fehlende oder unklare Angaben, sichtbar auf der Rezeptseite
    offen: z.array(text).min(1).optional(),
  }),
});

export const collections = { rezepte };
