# Familienrezepte

Statische Rezept-Website mit Astro, live unter https://tobiasbuilds.github.io/rezepte/.
Alle sichtbaren Texte sind auf Deutsch. Alle Rezepte sind vegan, das steht auf der Startseite: kein Tag "vegan" nötig, und bei nicht veganen Zutaten nachfragen. Repo und Website sind öffentlich: keine privaten Daten eintragen.

- `src/content/rezepte/*.md`: ein Rezept pro Datei
- `src/content.config.ts`: Zod-Schema, maßgeblich für das Format
- `src/lib/mengen.ts`: Umrechnen und Runden für den Portionenrechner
- `src/lib/motive.ts`: gezeichnete Motive und Kartenfarben, Zuordnung über den Dateinamen des Rezepts
- Interne Links immer über `pfad()` aus `src/lib/rezepte.ts`, sonst fehlt die base `/rezepte/`

Befehle: `npm ci`, `npm run dev`, `npm run build` (Typprüfung und Build), `npm test` (Mengenrechnung).
Jeder Push auf `main` baut und veröffentlicht über `.github/workflows/deploy.yml`.
Nach **jeder** Änderung, nicht nur bei Rezepten: Ablauf in [PRUEFEN.md](PRUEFEN.md) befolgen und das Ergebnis direkt auf der Live-Seite prüfen.

## "Trag das ein"

Wenn ein Rezept als Text, Foto oder Link kommt und "trag das ein" dazu gesagt wird:

1. **Doppelt?** In `src/content/rezepte/` nach Titel und ähnlichen Namen suchen. Gibt es das Rezept schon, nachfragen: ersetzen, als Variante anlegen oder lassen.
2. **Vorhandene Werte ansehen:** `grep -hE '^(kategorie|tags):' src/content/rezepte/*.md | sort | uniq -c`. Kategorien und Tags in exakt dieser Schreibweise wiederverwenden, neue nur, wenn nichts passt.
3. **Unklares klären:** Fehlende, unleserliche oder widersprüchliche Mengen, Portionen oder Temperaturen nie erfinden oder schätzen, sondern gesammelt nachfragen und erst danach eintragen. "Nach Geschmack" ist keine fehlende Menge. Ist ein Link nicht abrufbar, um den Text oder ein Foto bitten.
4. **Datei anlegen** im Format unten. Die Zubereitung in eigenen Worten formulieren, nicht abschreiben, und die Quelle angeben.
5. **Motiv:** Passt ein vorhandenes Motiv, das Rezept in `src/lib/motive.ts` bei `jeRezept` eintragen, sonst im gleichen Stil ein neues zeichnen (flache Formen, nur die vorhandenen Goldtöne). Ohne Eintrag erscheint das Motiv der Kategorie.
6. **Bauen:** `npm run build`. Bei Fehlern das Rezept korrigieren, nicht das Schema lockern.
7. **Veröffentlichen:** committen (`Rezept: <Titel>`) und direkt auf `main` pushen, ohne Branch und Pull Request. Danach auf der echten Seite prüfen, siehe [PRUEFEN.md](PRUEFEN.md), und den Link zum Rezept schicken.

## Format

Dateiname: Titel in Kleinbuchstaben, `ä`→`ae`, `ö`→`oe`, `ü`→`ue`, `ß`→`ss`, Leerzeichen als `-`, keine Unterordner. Er wird zur URL, also später nicht umbenennen.

```markdown
---
titel: Beispielkuchen
beschreibung: "Ein paar Worte"       # optional, persönlicher Ton; Worte der Familie möglichst übernehmen
kategorie: Backen                    # bisher: Frühstück, Kochen, Abendbrot, Backen
tags: [schnell, Herbst]              # leer: []
portionen: 12                        # ganze Zahl
ergebnis: Stücke                     # optional, was portionen zählt; Standard: Portionen
portionenHinweis: "2 Personen über 2 Tage"  # optional
zeitMinuten: 95                      # optional, Gesamtzeit
schwierigkeit: einfach               # optional, freier Text, bitte nach Möglichkeit angeben
utensilien: [1 Wok, 1 Reiskocher]    # optional
quelle: "Oma Erna"                   # optional; auch "Name, https://..." oder nur eine URL
zutaten:
  - gruppe: Teig                     # optional; ohne Gruppen: ein Eintrag ohne "gruppe"
    zutaten:
      - { name: Mehl, menge: 200, einheit: g }
      - { name: Ei, menge: 1 }
      - { name: "Butter, weich", menge: 0.5, einheit: EL }
      - { name: Salz nach Geschmack }
offen:                               # optional, nur wenn etwas ungeklärt bleibt
  - Wann kommt die Butter hinein?
---

1. Erster Schritt.
2. Zweiter Schritt.
```

- Platzhalter: Fehlt eine Angabe trotz Nachfrage, `"?"` eintragen (mit Anführungszeichen), möglich bei `menge`, `portionen`, `zeitMinuten`, `schwierigkeit`, Zutatennamen und als Schritt (`2. ?`). Fragen, die nicht in ein Feld passen, kommen in `offen`. Beides zeigt die Seite als "Noch unvollständig" mit Link zum Bearbeiten.
- Nennt jemand eine fehlende Angabe ("beim Curry waren es 300 g Reis"), das `"?"` ersetzen oder den `offen`-Eintrag entfernen und wie oben bauen und veröffentlichen.
- Zwischenüberschriften und Tipps im Text als `###`.
- `menge` ist eine Zahl mit Punkt (`0.5`). Namen mit Komma in Anführungszeichen setzen.
- Einheiten einheitlich: `g`, `kg`, `ml`, `l`, `EL`, `TL`, `Prise`, `Pck.`, `Bund`, `Zehe`, `Dose`. Stückzahlen ohne Einheit.
- Spannen wie "2–3 Zehen": den kleineren Wert als `menge`, die Spanne in den Namen, z. B. `"Knoblauch (2–3 Zehen)"`.
- Keine Zutatenmengen in den Schritten nennen: Der Portionenrechner ändert nur die Zutatenliste. "Die Hälfte der Milch" ist in Ordnung.
