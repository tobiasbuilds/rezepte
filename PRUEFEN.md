# Änderungen prüfen

Eine Änderung ist erst fertig, wenn sie **auf der echten Seite** geprüft ist: https://tobiasbuilds.github.io/rezepte/
Ein grüner Build oder die lokale Vorschau reichen dafür nicht.

## 1. Vor dem Push

`npm run build`, bei Änderungen am Portionenrechner auch `npm test`. Bei Fehlern nicht pushen.

## 2. Deploy abwarten

Der Lauf muss zum eigenen Commit gehören und `completed success` melden:

```sh
gh api "repos/tobiasbuilds/rezepte/actions/runs?head_sha=$(git rev-parse HEAD)" \
  --jq '.workflow_runs[] | "\(.status) \(.conclusion) \(.html_url)"'
```

Ist er fehlgeschlagen: Log lesen, Ursache beheben, neu pushen und wieder hier anfangen.

## 3. Direkt auf die Seite gehen

Jede geänderte Seite im Browser öffnen, in Handygröße, und einen Screenshot ansehen. `?v=<Commit>` umgeht den Cache von GitHub Pages.

```sh
cat > /tmp/pruefe.cjs <<'JS'
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.on('pageerror', (e) => console.log('JS-FEHLER', e.message));
  page.on('response', (r) => r.status() >= 400 && console.log('FEHLER', r.status(), r.url()));
  const antwort = await page.goto(process.argv[2]);
  console.log(antwort.status(), await page.title());
  console.log(await page.innerText('main'));
  await page.screenshot({ path: '/tmp/pruefe.png', fullPage: true });
  await browser.close();
})();
JS
node /tmp/pruefe.cjs "https://tobiasbuilds.github.io/rezepte/rezept/curry/?v=$(git rev-parse --short HEAD)"
```

## 4. Was geprüft wird

Immer: Die Änderung ist sichtbar, die Seite meldet 200 und keine Fehler, der Screenshot sieht ordentlich aus.

| Änderung | Zusätzlich auf der Seite prüfen |
|---|---|
| Neues Rezept | Steht auf der Startseite, lässt sich über Suche und Kategorie finden und von dort öffnen. Zutaten, Mengen und Schritte stimmen mit der Vorlage überein. |
| Angabe nachgetragen | Der neue Wert steht da, das `?` oder die offene Frage ist weg. "Noch unvollständig" verschwindet, wenn nichts mehr offen ist. |
| Rezept gelöscht oder umbenannt | Weg von der Startseite, die alte Adresse zeigt die 404-Seite. |
| Portionenrechner | Plus, Minus und direkte Eingabe. Mengen mit Komma, Zutaten ohne Menge und `?` bleiben unverändert. |
| Suche und Filter | Treffer, kein Treffer, Zurücksetzen und "Zurück" vom Rezept. |
| Gestaltung | Startseite und ein langes Rezept: Handy, Desktop und Druckansicht (die Seite ist immer dunkel, es gibt keinen hellen Modus). |

## 5. Ergebnis melden

Kurz sagen, was auf der echten Seite geprüft wurde, und den Link zur geänderten Seite schicken.
Stimmt etwas nicht, beheben und ab Schritt 1 wiederholen.
Ist die Seite nicht erreichbar (z. B. weil das Netzwerk der Sitzung `tobiasbuilds.github.io` blockiert), das offen sagen und die Freigabe beantragen. Nie als geprüft melden, was nur lokal lief.
