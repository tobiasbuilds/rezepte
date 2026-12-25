# Familienrezepte

Statische Rezept-Website mit Astro, live unter https://tobiasbuilds.github.io/rezepte/.
Alle sichtbaren Texte sind auf Deutsch. Repo und Website sind öffentlich: keine privaten Daten eintragen.

- `src/content/rezepte/*.md`: ein Rezept pro Datei
- `src/content.config.ts`: Zod-Schema, maßgeblich für das Format
- `src/lib/mengen.ts`: Umrechnen und Runden für den Portionenrechner
- Interne Links immer über `pfad()` aus `src/lib/rezepte.ts`, sonst fehlt die base `/rezepte/`

Befehle: `npm ci`, `npm run dev`, `npm run build` (Typprüfung und Build), `npm test` (Mengenrechnung).
Jeder Push auf `main` baut und veröffentlicht über `.github/workflows/deploy.yml`.

## "Trag das ein"

Wenn ein Rezept als Text, Foto oder Link kommt und "trag das ein" dazu gesagt wird:

1. **Doppelt?** In `src/content/rezepte/` nach Titel und ähnlichen Namen suchen. Gibt es das Rezept schon, nachfragen: ersetzen, als Variante anlegen oder lassen.
2. **Vorhandene Werte ansehen:** `grep -hE '^(kategorie|tags):' src/content/rezepte/*.md | sort | uniq -c`. Kategorien und Tags in exakt dieser Schreibweise wiederverwenden, neue nur, wenn nichts passt.
3. **Unklares klären:** Fehlende, unleserliche oder widersprüchliche Mengen, Portionen oder Temperaturen nie erfinden oder schätzen, sondern gesammelt nachfragen und erst danach eintragen. "Nach Geschmack" ist keine fehlende Menge. Ist ein Link nicht abrufbar, um den Text oder ein Foto bitten.
4. **Datei anlegen** im Format unten. Die Zubereitung in eigenen Worten formulieren, nicht abschreiben, und die Quelle angeben.
5. **Bauen:** `npm run build`. Bei Fehlern das Rezept korrigieren, nicht das Schema lockern.
6. **Veröffentlichen:** committen (`Rezept: <Titel>`) und direkt auf `main` pushen, ohne Branch und Pull Request. Danach prüfen, ob der Deploy durchgelaufen ist, und den Link zum Rezept schicken.

## Format

Dateiname: Titel in Kleinbuchstaben, `ä`→`ae`, `ö`→`oe`, `ü`→`ue`, `ß`→`ss`, Leerzeichen als `-`, keine Unterordner. Er wird zur URL, also später nicht umbenennen.

```markdown
---
titel: Beispielkuchen
beschreibung: Ein Satz.              # optional
kategorie: Backen                    # bisher: Frühstück, Kochen, Abendbrot, Backen
tags: [vegetarisch, Herbst]          # leer: []
portionen: 12                        # ganze Zahl
ergebnis: Stücke                     # optional, was portionen zählt; Standard: Portionen
zeitMinuten: 95                      # optional, Gesamtzeit
quelle: "Oma Erna"                   # optional; auch "Name, https://..." oder nur eine URL
zutaten:
  - gruppe: Teig                     # optional; ohne Gruppen: ein Eintrag ohne "gruppe"
    zutaten:
      - { name: Mehl, menge: 200, einheit: g }
      - { name: Ei, menge: 1 }
      - { name: "Butter, weich", menge: 0.5, einheit: EL }
      - { name: Salz nach Geschmack }
offen:                               # optional, nur wenn etwas ungeklärt bleibt
  - Die Backzeit fehlt.
---

1. Erster Schritt.
2. Zweiter Schritt.
```

- `offen` nur nutzen, wenn eine Angabe trotz Nachfrage fehlt oder ein unvollständiges Rezept ausdrücklich gewünscht ist. Sobald sie geklärt ist, den Eintrag entfernen.
- Zwischenüberschriften und Tipps im Text als `###`.
- `menge` ist eine Zahl mit Punkt (`0.5`). Namen mit Komma in Anführungszeichen setzen.
- Einheiten einheitlich: `g`, `kg`, `ml`, `l`, `EL`, `TL`, `Prise`, `Pck.`, `Bund`, `Zehe`, `Dose`. Stückzahlen ohne Einheit.
- Spannen wie "2–3 Zehen": den kleineren Wert als `menge`, die Spanne in den Namen, z. B. `"Knoblauch (2–3 Zehen)"`.
- Keine Zutatenmengen in den Schritten nennen: Der Portionenrechner ändert nur die Zutatenliste. "Die Hälfte der Milch" ist in Ordnung.
