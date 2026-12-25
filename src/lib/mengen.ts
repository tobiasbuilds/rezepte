// Wird beim Build und im Browser verwendet, daher ohne Abhängigkeiten.

const zahl = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2, useGrouping: false });

export const formatiereMenge = (menge: number | '?'): string => (menge === '?' ? '?' : zahl.format(menge));

function schrittweite(menge: number, einheit: string): number {
  switch (einheit.toLowerCase()) {
    case 'g':
    case 'ml':
      if (menge >= 100) return 5;
      if (menge >= 10) return 1;
      return menge >= 1 ? 0.5 : 0.1;
    case 'kg':
    case 'l':
      return menge >= 1 ? 0.05 : 0.01;
    case '':
      // Stückzahlen: 3,5 Eier statt 3,75
      return menge >= 2 ? 0.5 : 0.25;
    default:
      // EL, TL, Prise ...: in Vierteln, größere Mengen in Halben
      return menge >= 10 ? 0.5 : 0.25;
  }
}

/** Rundet küchentauglich und nie auf 0. */
export function rundeMenge(menge: number, einheit = ''): number {
  const schritt = schrittweite(menge, einheit);
  const gerundet = Math.max(schritt, Math.round(menge / schritt) * schritt);
  return Number(gerundet.toFixed(2));
}

/** Bei der Original-Portionenzahl bleibt die Menge exakt wie im Rezept. */
export function skaliereMenge(menge: number, einheit: string, original: number, neu: number): string {
  return formatiereMenge(neu === original ? menge : rundeMenge((menge * neu) / original, einheit));
}
