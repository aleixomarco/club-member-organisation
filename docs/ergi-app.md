# ERGI-App: zweite App aus demselben Code

Stand 21.12.2026.

## Was entschieden wurde

Aus diesem Repository entstehen **zwei Apps**:

| | Club Member Organisation | ERGI-App |
|---|---|---|
| Vereine | viele | genau einer (ERG Iserlohn) |
| Vereinsauswahl | ja | nein |
| `NEXT_PUBLIC_EINZELVEREIN` | nicht gesetzt | `e7ccf0d5-2835-445d-b94e-af7127165fe1` |

**Die Mehrvereinsfaehigkeit wurde nicht ausgebaut, sondern ausgeblendet.**
`club_id` steckt an rund 1700 Stellen der Migrationen, 227 RLS-Regeln
entscheiden anhand der Vereinszugehoerigkeit, wer welche Zeile sieht. Wer das
herausoperiert, schreibt die Zugriffssicherheit neu - und spart dafuer ein paar
Kilobyte. Von aussen ist kein Unterschied zu sehen: In der ERGI-App gibt es
keinen Weg zu einem anderen Verein.

## Was der Schalter tut

`lib/einzelverein.ts` liest `NEXT_PUBLIC_EINZELVEREIN`. Ist eine gueltige UUID
gesetzt, aendert sich in `app/page.tsx`:

- Der Verein steht schon **vor** der Anmeldung fest. Der Anmeldebildschirm zeigt
  sofort Wappen, Name und Farben des Vereins.
- Nach der Anmeldung geht es direkt hinein. Wer noch kein Mitglied ist, landet
  beim Beitritt - nicht in einer Vereinssuche mit genau einem Treffer.
- Die Knoepfe "Verein wechseln" (Anmeldung und App-Kopf) verschwinden.
- Die drei Vereinsbildschirme (`meineVereine`, `club`, `newclub`) werden in
  `sichtbarerAuthScreen` abgefangen. Das geschieht an einer Stelle statt an den
  gut einem Dutzend `setAuthScreen`-Aufrufen: Eine uebersehene haette die App
  auf einem Bildschirm abgestellt, den es in dieser Fassung nicht gibt.

Eine ungueltige UUID wird ignoriert (Mehrvereins-Betrieb) und meldet sich in der
Konsole. Ein Tippfehler in der Vercel-Oberflaeche soll keine App erzeugen, die
einen Verein sucht, den es nicht gibt.

Geprueft am 17.12.2026 im laufenden Betrieb: Anmeldebildschirm mit festem
Verein, kein Wechsler, Anmeldung fuehrt direkt in den Verein.

## Der Verein in PROD

`e7ccf0d5-2835-445d-b94e-af7127165fe1`, angelegt am 03.09.2026, 30
Mitgliedschaften. Wappen, Farben (`#C8102E` / `#14151A`), Kuerzel ERGI und
Sportart Rollhockey sind hinterlegt - das Erscheinungsbild der App kommt also
aus der Datenbank und ist bereits richtig.

`founded_year` stand zunaechst auf 2026, das Vereinswappen nennt aber 1965.
Am 19.12.2026 in PROD korrigiert: jetzt 1965. Die App zeigt das Jahr auf dem
Anmeldebildschirm ("seit 1965"), ein falscher Wert faellt dort jedem Mitglied
sofort auf.

## App-Symbol und Startbildschirm

Das Vereinswappen liegt als `markenzeichen/ergi/wappen.png` (500x504, mit
transparentem Rand). Daraus baut `scripts/app-symbole-bauen.mjs ergi` den
vollstaendigen nativen Satz nach `markenzeichen/ergi/`: iOS-Symbol 1024x1024,
Android-Symbole in fuenf Dichten (quadratisch, rund und als Vordergrund des
adaptiven Symbols), Startbildschirme fuer iOS und elf Android-Ordner, dazu
zwei Web-Symbole.

Hintergrund ist der Cremeton `#F6F3EC` wie bei CMO, der Startbildschirm
`#F7F4F5` - genau die Farbe aus `capacitor.config.ts`. Das Wappen ist rot auf
schwarz; auf dunklem Grund verschwaende die schwarze Mitte, auf rotem Grund
die Schildform.

**Warum ein eigener Ordner statt direkt in ios/ und android/:** dort liegt nur
EIN Satz. Wer ihn ueberschreibt, nimmt der jeweils anderen App ihr Gesicht.
Deshalb wird erst unmittelbar vor einem Build umgeschaltet:

    scripts/app-symbole-setzen.sh ergi    # vor dem ERGI-Build
    npx cap sync
    scripts/app-symbole-setzen.sh cmo     # danach wieder zurueck

Der zweite Aufruf ist Pflicht. Bleibt er aus, traegt die naechste
CMO-Veroeffentlichung das ERGI-Wappen.

`setzen.sh cmo` holt den CMO-Satz per `git checkout` zurueck, statt ihn aus
einem zweiten Ordner zu kopieren. Grund: Er ist bereits eingecheckt. Eine
Kopie waere 17 MB derselben Bilder - allein die drei iOS-Startbildschirme sind
je 5,6 MB - und wuerde still veralten, sobald das CMO-Symbol einmal geaendert
wird. Aus Git kommt immer genau der eingecheckte Stand.

Damit dieses `git checkout` nichts mitreisst, haelt `setzen.sh ergi` an, wenn
unter `ios/` oder `android/` schon ungesicherte Aenderungen liegen. Wer sicher
ist, dass es nur ein alter Symbolsatz ist, haengt `--trotzdem` an.

Geprueft am 21.12.2026: Umschalten auf ergi aendert genau 30 Dateien unter
`ios/` und `android/` (keine neuen, keine geloeschten), Zurueckschalten auf
cmo stellt sie bitgenau wieder her - `git status` meldet danach nichts. Beide
Skripte pruefen das selbst und brechen ab, wenn die Zahl nicht stimmt.

Das iOS-Symbol ist bewusst ohne Alphakanal: Apple weist Symbole mit
Transparenz beim Hochladen zurueck (ITMS-90717).

**Einschraenkung:** Das Wappen ist nur 500 Pixel breit und wird fuer das
1024er-iOS-Symbol hochgerechnet. Auf dem Geraet faellt das nicht auf, im
App-Store-Eintrag bei genauem Hinsehen eventuell schon. Falls es als SVG oder
in groesser vorliegt, einfach `markenzeichen/ergi/wappen.png` ersetzen und
`node scripts/app-symbole-bauen.mjs ergi` erneut laufen lassen.

## Was noch fehlt

- [ ] Eigenes Vercel-Projekt mit gesetztem `NEXT_PUBLIC_EINZELVEREIN`
- [ ] Eigene `appId` in `capacitor.config.ts` (die jetzige gehoert CMO) und
      eigene `server.url` auf die neue Vercel-Adresse
- [ ] `public/` trennen: `manifest.json`, `icon-192.png` und `icon-512.png`
      gelten fuer beide Apps gemeinsam, weil beide aus demselben Ordner
      veroeffentlicht werden. `scripts/app-symbole-setzen.sh` fasst sie
      deshalb bewusst NICHT an - sonst truege die naechste
      CMO-Veroeffentlichung unbemerkt das ERGI-Symbol. Richtige Loesung:
      `manifest.json` zur Laufzeit erzeugen (Next.js-Route) und Name, Farben
      und Symbol aus `lib/einzelverein.ts` ableiten. Die fertigen
      ERGI-Web-Symbole liegen schon unter `markenzeichen/ergi/web/`.
- [ ] Eigener Store-Eintrag, eigene Texte, eigene Screenshots
