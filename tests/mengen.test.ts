import assert from 'node:assert/strict';
import { test } from 'node:test';
import { skaliereMenge } from '../src/lib/mengen.ts';

const faelle: [number, string, number, number, string][] = [
  // menge, einheit, original, neu, erwartet
  [333, 'g', 4, 4, '333'], // Original bleibt exakt
  [250, 'g', 4, 6, '375'],
  [250, 'g', 4, 3, '190'],
  [3, '', 4, 6, '4,5'],
  [3, '', 4, 5, '4'], // keine 3,75 Eier
  [1, 'EL', 4, 3, '0,75'],
  [1, 'Prise', 12, 1, '0,25'], // nie 0
  [1, 'kg', 12, 6, '0,5'],
  [1, 'kg', 12, 1, '0,08'],
  [500, 'ml', 4, 40, '5000'], // kein Tausenderpunkt
  [7, 'g', 4, 5, '9'],
];

for (const [menge, einheit, original, neu, erwartet] of faelle) {
  test(`${menge} ${einheit} von ${original} auf ${neu} Portionen = ${erwartet}`, () => {
    assert.equal(skaliereMenge(menge, einheit, original, neu), erwartet);
  });
}
