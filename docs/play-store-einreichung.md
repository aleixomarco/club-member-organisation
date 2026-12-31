# Google Play: Einreichung Schritt für Schritt

Stand 30.12.2026: Teil A komplett erledigt, das Konto ist verifiziert.
Geraete- und Testpflicht in Googles Hilfe belegt. Ab Teil B noch offen (Texte
und Bilder vom 12.12.). Zum Abarbeiten gedacht: oben anfangen, Haken setzen, nicht
springen. Die Reihenfolge ist nicht beliebig — Google gibt den App-Eintrag erst
frei, wenn das Konto verifiziert ist, und das dauert Tage, nicht Minuten.

**Die lange Hürde ist weg:** Die D-U-N-S-Nummer liegt vor und lautet
`317351259`.

Ein Hinweis zur Verlässlichkeit: Die Abläufe in der Play Console ändert Google
häufig. Die Reihenfolge und die Formularnamen hier sind nach bestem Wissen
richtig, aber verbindlich ist immer, was die Console dir anzeigt. Die Werte in
dieser Anleitung dagegen — Texte, URLs, Formularantworten — stammen aus dem
Projekt selbst und sind geprüft.

---

## Direktlinks in deine Console

Am 12.12.2026 aus der laufenden Console ausgelesen, nicht geraten. Die
Konto-ID `8483767408938758151` steckt in jeder Adresse.

| Wohin | Adresse |
|---|---|
| Startseite mit der Aufgabenliste | https://play.google.com/console/u/0/developers/8483767408938758151/home |
| **Kontodetails „Über mich"** — Händlerstatus, Kontotyp, Entwicklername | https://play.google.com/console/u/0/developers/8483767408938758151/account/developer-details?tab=aboutYou |
| Entwicklerkonto (Übersicht) | https://play.google.com/console/u/0/developers/8483767408938758151/account |
| Öffentliches Entwicklerprofil | https://play.google.com/console/u/0/developers/8483767408938758151/account/public-details |
| Android-Gerät bestätigen | https://play.google.com/console/u/0/developers/8483767408938758151/account/issues/device-verification/details |
| Telefonnummer bestätigen | https://play.google.com/console/u/0/developers/8483767408938758151/account/phone-verification-issue-details |
| Richtlinienstatus | https://play.google.com/console/u/0/developers/8483767408938758151/policy-center |
| Google-Zahlungsprofil (rechtsgültiger Name und Anschrift) | https://payments.google.com/ |
| Googles Hilfe zum Händlerstatus | https://support.google.com/googleplay/android-developer/answer/17594752 |

---

## Teil 0 — Vorher bereitlegen

- [ ] **D-U-N-S-Nummer:** `317351259`
- [x] **Der D&B-Eintrag — am 12.12.2026 in UPIK nachgeschlagen, das ist der
      Wortlaut, gegen den Google prüft:**

      | Feld | Wert bei D&B |
      |---|---|
      | Name | `Marco Aleixo` |
      | D-U-N-S | `317351259` |
      | Anschrift | `Droste-Hülshoff-Weg 78`, `58675 Hemer`, Deutschland |

      **Der Eintrag lautet auf „Marco Aleixo", nicht auf „id Branding".** Im
      Verifizierungsformular muss genau dieser Name stehen. Wer dort „id
      Branding" einträgt, weil die Domain und die E-Mail so heißen, fällt durch
      — und ein zweiter Versuch mit demselben Namen fällt wieder durch.
      Die Anschrift deckt sich mit dem Impressum.
- [ ] **Offizielles Firmendokument** als PDF. Laut Impressum ist id Branding
      ein **Einzelunternehmen** — einen Handelsregisterauszug gibt es also
      nicht. Was stattdessen passt: die **Gewerbeanmeldung** (Gewerbeschein),
      ersatzweise ein Schreiben des Finanzamts mit Name und Anschrift. Beides
      muss dieselbe Anschrift tragen wie der D&B-Eintrag.
- [ ] **Ausweis** des Kontoinhabers (für die Identitätsprüfung)
- [ ] **25 USD** einmalig, als Zahlungsmittel hinterlegbar
- [ ] **Zugang zur Domain**, die du verifizieren willst (für die Search Console)
- [ ] **Demo-Zugang für die Prüfer:** `demo@idbranding.de` — das Passwort hast
      du im Passwort-Manager. Die Zugänge haben zwei Dauerabos in PROD und
      dürfen nicht gelöscht werden.

---

## Teil A — Das Entwicklerkonto

**Am 12.12.2026 in der Play Console nachgesehen. Der Stand ist besser als
gedacht, aber anders als diese Anleitung ursprünglich annahm.**

### Was schon da ist

| | |
|---|---|
| Entwicklerkonto | existiert bereits |
| Konto-ID | `8483767408938758151` |
| Inhaber | `aleixo.marco@idbranding.de` (E-Mail bestätigt) |
| **Kontotyp** | **Persönlich** — *kein* Organisationskonto |
| Name des Entwicklers | `Marco Aleixo` |
| Rechtsgültiger Name | `MARCO RESENDE ALEIXO`, Droste-Hülshoff-Weg 78, 58675 Hemer, DE |
| Website | `http://www.idbranding.de` |
| Händlerstatus | nicht erklärt |

**Die wichtigste Folge: Für Google brauchst du die D-U-N-S-Nummer gar nicht.**
Google verlangt sie nur bei *Organisations*konten. Deines ist ein persönliches,
und bei einem Einzelunternehmen ist das auch sachlich richtig — rechtlich *bist*
du das Unternehmen. Die Nummer bleibt trotzdem nützlich: Apple verlangt sie,
sobald du dort als Organisation auftreten willst.

### A1 Entscheidung: persönlich bleiben oder Organisationskonto?

> **Entschieden am 30.12.2026: Umwandlung in ein Organisationskonto.** Der
> Ablauf steht in A4. Die Argumente unten blieben gueltig, der Ausschlag kam
> von der Testpflicht (12 Tester, 14 Tage), die nur private Konten trifft.
> Ob die Umwandlung sie wirklich abstreift, ist weiterhin **nicht belegt** —
> siehe den Kasten in A1 weiter unten.

**Die urspruengliche Empfehlung war: persönlich bleiben.** Gründe:

- Das Konto existiert, der rechtsgültige Name ist bereits hinterlegt.
- Der öffentlich gezeigte Entwicklername ist ein **eigenes, frei änderbares
  Feld** („Name des Entwicklers", bis 50 Zeichen). Die Console schreibt
  ausdrücklich dazu: „Dieser Name wird öffentlich angezeigt … Er kann sich von
  deinem Namen unterscheiden." Du kannst dort also **„id Branding"** eintragen,
  ohne Firmenkonto. Das war das einzige inhaltliche Argument für ein
  Organisationskonto, und es fällt damit weg.
- Ein Wechsel ist zwar möglich — neben „Persönlich" steht ein Knopf
  **„Kontotyp ändern"** (eine frühere Fassung dieser Anleitung behauptete das
  Gegenteil; das war falsch). Nur bringt er dir nach dem Punkt oben nichts
  mehr, kostet Prüfzeit und verlangt dann die D-U-N-S-Nummer mit dem Namen
  „Marco Aleixo" — also genau dem Namen, den du ohnehin schon hast.

**Nebenbei:** Der rechtsgültige Name (`MARCO RESENDE ALEIXO`) und die Anschrift
kommen nicht aus der Play Console, sondern aus deinem **Google-Zahlungsprofil**.
Wenn dort etwas falsch steht, änderst du es unter payments.google.com, nicht
hier.

**Das eine Gegenargument, das du kennen solltest — am 30.12.2026 in Googles
Hilfe nachgelesen** (`support.google.com/googleplay/android-developer/answer/14151465`):

> Entwickler mit **privaten Konten, die nach dem 13. November 2023 erstellt
> wurden**, müssen einen **geschlossenen Test mit mindestens 12 Testpersonen**
> durchführen, die **mindestens 14 aufeinanderfolgende Tage** daran
> teilgenommen haben. Erst danach kann man den Produktionszugriff beantragen.

Bis dahin sind **Produktion** und **Vorregistrierung** in der Console
gesperrt. Organisationskonten sind ausgenommen. Ob die Regel für dieses Konto
gilt, hängt allein am Erstellungsdatum — steht es nach dem 13.11.2023, greift
sie.

Das ist keine Formalie, sondern **zwei Wochen Kalenderzeit plus zwölf echte
Menschen**. Planbar ist es trotzdem: ERG Iserlohn hat 30 Mitgliedschaften in
der Datenbank; zwölf Tester aus dem Verein sind machbar. Wichtig ist nur, früh
anzufangen — die 14 Tage laufen erst, wenn der geschlossene Test steht, und
der setzt eine fertig eingerichtete App voraus.

Googles Hinweis dazu: Die Tester müssen ausdrücklich darauf hingewiesen
werden, dass sie 14 Tage lang dabeibleiben müssen. Wer zwischendurch
aussteigt, zählt nicht.

**Die D-U-N-S-Nummer hilft hier NICHT.** Das war am 30.12.2026 ein Irrtum und
ist wichtig genug, es festzuhalten: Die Testpflicht haengt am **Kontotyp**,
nicht daran, ob man eine D-U-N-S-Nummer besitzt. Googles Hilfeseite ist
durchgehend auf „private Konten, die nach dem 13. November 2023 erstellt
wurden" bezogen; dieses Konto ist eines („Privates Konto", in der Console
nachgesehen). Die D-U-N-S-Nummer ist nur das Mittel, mit dem Google ein
**Organisationskonto** prueft — sie wirkt erst, wenn das Konto auch eines ist.

**NACHTRAG 31.12.2026 — die Umwandlung hebt die Pflicht auf. Ausprobiert,
nicht vermutet.**

Vor der Umwandlung war die Produktionsspur gesperrt („Du hast noch keinen
Zugriff auf die Produktionsversion"). Unmittelbar nachdem der Kontotyp auf
**Organisation** stand, war sie offen: kein Schloss, „Neuen Release erstellen"
aktiv, Text „Du kannst Produktionsreleases erstellen und verwalten". **Kein
geschlossener Test, keine 12 Tester, keine 14 Tage.**

Googles Hilfeseiten sagen das nirgends — sie formulieren die Pflicht nur auf
„private Konten" und schweigen zur Umwandlung. Wer also vor derselben Frage
steht: Es funktioniert.

Die urspruengliche Einschaetzung hier lautete anders und war falsch. Sie
steht unveraendert darunter, damit die Begruendung nachvollziehbar bleibt:

> Nur die Umwandlung („Kontotyp ändern", siehe A1) koennte die Pflicht
> abstreifen, weil die Regel Organisationskonten nicht nennt. **Belegt ist das
> nicht:** Googles Seite sagt nirgends, ob eine Umwandlung eine bereits
> geltende Testpflicht rueckwirkend aufhebt. Dazu kommen Pruefzeit und der
> D&B-Eintrag, der auf „Marco Aleixo" lautet. In der Zeit, die eine Umwandlung
> samt Pruefung kostet, sind die 14 Tage laengst vorbei — deshalb: Test machen,
> nicht Konto umbauen.

Der Zeitaufwand war ausserdem viel geringer als angenommen: Search-Console-
Bestaetigung lief ueber Cloudflare automatisch, und Google bestaetigte das
Zahlungsprofil noch am selben Tag statt in „einigen Tagen". Akzeptiert wurde
die **Mitteilung der Wirtschafts-Identifikationsnummer** aus dem
ELSTER-Posteingang — der Gewerbeschein war nicht noetig.

**Letzter Schritt, der leicht uebersehen wird:** Nach Googles Bestaetigung
steht unter Kontodetails „Maßnahme erforderlich — Zahlungsprofil mit deinem
Entwicklerkonto verknuepfen" mit dem Knopf **„Profil verknuepfen"**. Erst
dieser Klick macht das Konto zur Organisation; vorher bleibt es privat.

**Der interne Test zaehlt nicht mit.** Die 14 Tage laufen ausschliesslich
ueber den **geschlossenen** Test. Wer zwei Wochen im internen Test verbringt,
faengt danach bei null an.

- [ ] Entscheidung treffen

### A2 Die Kontoaufgaben — erledigt
Die Startseite der Console nannte sie unter „Einrichtung des Entwicklerkontos
abschließen". Solange sie offen waren, ging **gar nichts** — der Knopf „App
erstellen" war gesperrt („Schließe Kontobestätigungen ab, um Apps zu
erstellen").

**Stand 30.12.2026: alle erledigt.** Die Startseite zeigt keine Aufgabenliste
und keinen Warnbalken mehr, „App erstellen" ist freigeschaltet. Teil A ist
damit abgehakt — weiter bei Teil B.

- [x] **Händlerstatus erklären.** Erledigt. Die Händlererklärung nach dem
      EU-Recht (Digital Services Act). Als Einzelunternehmen lautete die
      Antwort **ja**; Google zeigt die Geschäftsdaten daraufhin öffentlich an —
      gesetzlich so gewollt, kein Versehen.
- [x] **Identität bestätigen.** Steht nicht mehr auf der Startseite, ist also
      durch.
- [x] **Zugriff auf ein Android-Gerät bestätigt** am 30.12.2026, mit einem
      geliehenen Android-Handy. Die Schritte waren:
      1. Play-Console-App auf einem echten Android-Handy öffnen (QR-Code steht
         auf der Detailseite, sonst bei Google Play suchen). Ein Emulator
         reicht nicht. Googles Anforderung: jedes **nicht gerootete** physische
         Android-Gerät mit **Android 10 oder höher**. Ein geliehenes Handy ist
         erlaubt — und man muss es **nicht behalten**: „Möglicherweise werden
         Sie noch einmal zur Bestätigung aufgefordert, aber Sie müssen dazu
         nicht dasselbe Gerät verwenden." Die Telefonnummer des Geräts wird
         nicht erfasst. Die Bestätigung selbst dauert unter einer Minute.
      2. In der App mit `aleixo.marco@idbranding.de` anmelden — genau dieses
         Konto, kein anderes.
      3. Entwicklerkonto „Marco Aleixo" auswählen und der Anleitung auf dem
         Gerät folgen.
- [x] **Kontakttelefonnummer bestätigt** am 30.12.2026, direkt nach der
      Gerätebestätigung. Vorher war sie gesperrt.

Die Reihenfolge war: Gerät → Telefonnummer → „App erstellen" frei. Genau so
ist es eingetreten.

### A4 Umwandlung in ein Organisationskonto — Ablauf vom 30./31.12.2026

Der Knopf „Kontotyp ändern" ist zunaechst **ausgegraut**. Googles Tooltip
nennt den Grund: „Wenn du den Kontotyp ändern möchtest, musst du unten eine
Website für deine Organisation angeben und sie bestätigen."

**1. Website bestaetigen (Google Search Console).**
`idbranding.de` war in keinem Property des Kontos registriert; der vorhandene
`google-site-verification`-TXT-Eintrag gehoerte zu einem anderen Google-Konto
und half nicht. Vorgehen: search.google.com/search-console → „Website
hinzufügen" → **„Domain"** (nicht „URL-Präfix", weil die Play Console
`http://www.idbranding.de` fuehrt und eine Domain-Property alle Schreibweisen
abdeckt) → `idbranding.de`.
Ergebnis: **„Inhaberschaft automatisch bestätigt"** ueber die
Bestaetigungsmethode „Domainnamen-Anbieter" — die DNS-Zone liegt bei
Cloudflare, das mit Google verknuepft ist. Kein TXT-Eintrag noetig.
Warnung aus dem Dialog: den DNS-Eintrag nicht loeschen, sonst faellt die
Bestaetigung weg.

**2. Zahlungsprofil waehlen.** Das bestehende Profil `idbranding.de`
(Droste-Hülshoff-Weg 78, 58675 Hemer, auch fuer Google Workspace genutzt)
nehmen, **kein neues anlegen** — ein zweites Profil waere eine zweite Wahrheit
ueber dieselbe Firma. Das Profil gilt fuer alle Google-Dienste.

**3. D-U-N-S-Abgleich.** Google stellt Zahlungsprofil und D&B-Eintrag
gegenueber:

| Zahlungsprofil | D-U-N-S 317351259 |
|---|---|
| idbranding.de | **Marco Aleixo** |
| Droste-Hülshoff-Weg 78, 58675 Hemer | Droste-Hülshoff-Weg 78, 58675 Hemer |

Die Anschrift stimmt exakt, nur der Name ist Firmen- gegen Personenname. Bei
einem Einzelunternehmen ist das normal und unschaedlich.

**4. Formular zur Organisation.** Art der Organisation: **„Organisation oder
Unternehmen"** (die anderen Optionen sind Nonprofit, Behoerde,
Bildungseinrichtung). Groesse: die Stufe mit 1. Telefonnummer mit `+49`.
Diese Angaben sind laut Google **nicht oeffentlich** und ohne Wirkung auf
Funktionen.

**5. Existenznachweis hochladen.** Google akzeptiert laut Dialog:
Handelsregisterauszug, **Gewerbeschein**, Bestaetigung der
Umsatzsteuerregistrierung. Einen Handelsregisterauszug gibt es bei einem
Einzelunternehmen nicht.
Hochgeladen wurde am 31.12.2026 die **Mitteilung der
Wirtschafts-Identifikationsnummer (W-IdNr.)** des Finanzamts, gefunden im
ELSTER-Posteingang. Begruendung: Die W-IdNr. ist im Aufbau identisch mit der
USt-IdNr. (`DE` + neun Ziffern, dazu `-00001`), und wer seine USt-IdNr. vor
dem 30.11.2024 erhalten hat, dessen W-IdNr. **ist** diese Nummer.
**Das steht so nicht auf Googles Liste** — Ausgang offen. Plan B ist die
Zweitschrift des Gewerbescheins vom Gewerbeamt Hemer.

**Namensabweichung:** Der rechtsgueltige Name ist `Marco Resende Aleixo`, D&B
fuehrt `Marco Aleixo`. In Googles Rueckfrage „Sind die bestätigten
Informationen immer noch korrekt?" wurde **nicht geaendert**, sondern „Ja"
gewaehlt: Google prueft gegen D&B, und eine Aenderung nur bei Google wuerde
davon abweichen. Die Abweichung wurde stattdessen im Freitextfeld „Weitere
Informationen" (500 Zeichen) erklaert. Sollte Google deswegen ablehnen, gehoert
die Korrektur zu **Dun & Bradstreet** (UPIK), nicht zu Google.

### A3 Website
Erledigt oder nahezu: `www.idbranding.de` ist im Konto hinterlegt, und die
Domain trägt bereits einen `google-site-verification`-TXT-Eintrag (Zone liegt
bei Cloudflare). Eine gesonderte Search-Console-Verifizierung verlangt Google
beim persönlichen Konto nicht — die war nur für Organisationskonten Thema.

---

## Teil B — Den App-Eintrag ausfüllen

Alle Texte liegen fertig in `docs/store-eintrag.md`, alle
Datenschutz-Antworten in `docs/store-datenschutzangaben.md`. Hier steht, was
wohin gehört.

### B1 App anlegen
Das Formular (am 30.12.2026 angesehen) verlangt fünf Angaben, dann drei Haken.

- [ ] Name: `Club Member Organisation` — 24 von 30 erlaubten Zeichen
- [ ] **Paketname: `de.idbranding.clubmemberorganisation`**
      Nicht frei wählen. Genau dieser Wert steht schon an drei Stellen im
      Projekt und muss übereinstimmen, sonst weist Google das Bundle beim
      Hochladen ab:
      `android/app/build.gradle` (`namespace` und `applicationId`),
      `capacitor.config.ts` (`appId`) und die iOS-Bundle-ID in
      `ios/App/App.xcodeproj/project.pbxproj`.
      Daneben sitzt „Verfügbarkeit prüfen" — einmal anklicken, muss frei sein.
      **Der Paketname ist endgültig:** nach der Veröffentlichung nicht mehr
      änderbar, und selbst wenn die App gelöscht wird, gibt Google ihn nie
      wieder frei. Die ERGI-App braucht deshalb später einen eigenen, etwa
      `de.idbranding.ergi` — siehe `docs/ergi-app.md`.
- [ ] Standardsprache: **Deutsch (Deutschland)** — das Formular steht
      voreingestellt auf Englisch (USA), also umstellen
- [ ] Typ: **App**, nicht Spiel
- [ ] **Kostenlos** — und das ist eine Einbahnstraße: von kostenlos auf
      kostenpflichtig lässt Google später nicht wechseln. Kostenlos ist richtig:
      In der App wird nichts verkauft, der Verein bekommt eine Rechnung.
- [ ] Drei Haken: Programmrichtlinien, **Play App-Signatur** und
      US-Exportbestimmungen. Die Play-App-Signatur ist Pflicht für App
      Bundles — siehe C4.

### B2 Store-Eintrag
- [ ] Kurzbeschreibung (max. 80):
      `Training, Spiele, Helferdienste und Vereinschat — alles an einem Ort.`
- [ ] Vollständige Beschreibung: den Block aus `docs/store-eintrag.md`
      übernehmen (1588 Zeichen, nennt bewusst keine Preise)
- [ ] App-Symbol 512×512: `docs/store-screenshots/google-symbol-512.png`
- [ ] Titelbild 1024×500: `docs/store-screenshots/google-titelbild-1024x500.png`
- [ ] Telefon-Screenshots (mindestens 2):
      `google-1-willkommen.png`, `google-2-verein-anlegen.png`
- [ ] Kategorie: **Sport**
- [ ] Support-E-Mail und Website: `https://club-member-organisation.vercel.app/impressum`

> Mehr als zwei Screenshots sind nicht Pflicht, helfen aber. Wenn du mehr
> willst, sag Bescheid — die iOS-Aufnahmen (`ios-1-home` bis `ios-5-verwaltung`)
> zeigen mehr von der App und lassen sich für Android neu aufnehmen.

### B3 App-Inhalte: Datenschutzerklärung
- [ ] URL: `https://club-member-organisation.vercel.app/datenschutz`
      (am 12.12.2026 geprüft: erreichbar, HTTP 200)

### B4 App-Inhalte: App-Zugriff — **nicht überspringen**
Ohne Anmeldung zeigt die App nichts. Ein Prüfer, der vor der Anmeldemaske
steht, lehnt ab.
- [ ] „Alle oder Teile der App sind eingeschränkt" wählen
- [ ] Zugangsdaten hinterlegen: `demo@idbranding.de` + Passwort
- [ ] In das Anleitungsfeld schreiben, dass vor der Anmeldung ein Captcha
      (Cloudflare Turnstile) erscheint und einmal angetippt werden muss.

### B5 App-Inhalte: Anzeigen → **Ja**
- [ ] **„Diese App enthält Werbung" ankreuzen.**
      Grund: Die App hat Werbeplätze (`SponsorSlot`). Steht kein eigener
      Sponsor des Vereins drin, zeigt der Platz die Werbung des Betreibers —
      also Werbung Dritter. Das ist Werbung im Sinne der Frage. Wer hier „Nein"
      sagt, riskiert die Sperrung des Eintrags, nicht bloß eine Nachfrage.

### B6 App-Inhalte: Alterseinstufung (IARC-Fragebogen)
- [ ] Nutzergenerierte Inhalte: **Ja** — es gibt einen Chat
- [ ] Dass Nutzer miteinander kommunizieren können: **Ja**
- [ ] Melde- und Blockierfunktion vorhanden: **Ja** — „Melden" an jeder fremden
      Nachricht, „Blockieren" mit Freigabe über die Liste oben im Chat
- [ ] Gewalt, Sexualität, Drogen, Glücksspiel: durchweg **Nein**
- [ ] Die Einstufung kann wegen des Chats über USK 0 hinausgehen. Das ist in
      Ordnung — wahrheitsgemäß antworten, nicht optimieren.

### B7 App-Inhalte: Zielgruppe — **das ist deine Entscheidung**
Siehe unten „Die Entscheidung, die nur du treffen kannst".
- [ ] Altersgruppen auswählen

### B8 App-Inhalte: Datensicherheit (Data Safety)
- [ ] Die Tabelle aus `docs/store-datenschutzangaben.md`, Abschnitt
      „Google — Data Safety", Zeile für Zeile übernehmen
- [ ] „Geteilt" ist überall **Nein** (Auftragsverarbeiter zählen für Google
      nicht als Teilen)
- [ ] Verschlüsselte Übertragung: **Ja**
- [ ] Löschung anfordern möglich: **Ja** (Profil → Konto & Sicherheit)
- [ ] **Push nicht vergessen:** Nicht nur der Token, auch der *Inhalt* jeder
      Mitteilung läuft über Google — darin stehen Namen, Termintitel, Orte,
      Ergebnisse und bis zu 90 Zeichen einer Chatnachricht.

### B9 Die restlichen Erklärungen
- [ ] Nachrichten-App: **Nein**
- [ ] Gesundheits-App: **Nein**
- [ ] Behörden-App: **Nein**
- [ ] Finanzfunktionen: **Nein** — in der App wird nicht bezahlt. (Der
      Strafenkatalog hält nur fest, wer was offen hat; Geld bewegt sich
      außerhalb.) Lies den Fragewortlaut trotzdem selbst, er ändert sich.

### B10 Länder
- [ ] Länder auswählen, in denen die App verfügbar sein soll

---

## Teil C — Bundle bauen und hochladen

**Erst machen, wenn Teil A durch ist.** Ein heute gebautes Bundle ist in zwei
Wochen wieder veraltet.

### C1 Der Stand muss auf main liegen
Die native Hülle lädt die Web-App von der Produktionsadresse. Was im Store
landet, zeigt also immer den Stand von `main`.
- [ ] Arbeitsbranch nach `main` gemergt und ausgeliefert

### C2 Plugins nachziehen
```bash
npx cap sync android
```

### C3 Bundle bauen
```bash
cd android && JAVA_HOME=/opt/homebrew/opt/openjdk@21 ANDROID_HOME=/opt/homebrew/share/android-commandlinetools ./gradlew bundleRelease
```
Ergebnis: `android/app/build/outputs/bundle/release/app-release.aab`

- [ ] `versionCode` in `android/app/build.gradle` prüfen. Steht derzeit auf
      **2** und ist frei, weil noch nie etwas hochgeladen wurde. Ab dem ersten
      Upload muss er bei **jedem** weiteren Upload um mindestens 1 steigen.

### C4 Play App Signing
- [ ] Beim ersten Upload bietet Google „Play App Signing" an: **annehmen.**
      Google verwahrt dann den eigentlichen Signaturschlüssel, dein
      `~/cmo-upload-key.jks` ist nur noch der Upload-Schlüssel. Geht der
      verloren, kann Google ihn zurücksetzen. Ohne dieses Verfahren wäre die App
      bei Verlust des Schlüssels für immer eingefroren.
- [ ] Sicherungskopie von `~/cmo-upload-key.jks` samt beider Passwörter im
      Passwort-Manager — falls noch nicht vorhanden.

### C4a Interner Test — erledigt am 31.12.2026

Der interne Test lief vor dem fertigen Store-Eintrag. Das geht, und es ist der
richtige Zeitpunkt: Er prueft Signatur, Manifest und Ziel-API, ohne dass
Google etwas pruefen muss.

**Was dabei herauskam:**

- Das Bundle vom 27.09.2026 war noch aktuell. `./gradlew bundleRelease` meldete
  alle Schritte **UP-TO-DATE**, die Datei blieb bitgleich. Seit dem Commit
  `465b930 Android: versionCode 2` hat sich am nativen Projekt nichts geaendert.
- Google nahm es an: **„Strukturiert"**, Version `2 (1.1)`, Ziel-SDK 36,
  API-Level 24 oder hoeher, 4 ABIs. **7,43 MB**, geschaetzte Downloaddauer
  4 Sekunden — so klein, weil die Huelle die Oberflaeche aus dem Netz laedt.
- **Zwei Warnungen, beide unerheblich:** keine Offenlegungsdatei
  (ProGuard-Mapping) — es gibt keine, weil `minifyEnabled false` gesetzt ist;
  und keine Debug-Symbole fuer nativen Code — der stammt aus den
  Capacitor-Plugins und Firebase, nicht aus diesem Projekt.
- Internen Testern wird bis zur Pruefung ein **Platzhaltername** angezeigt:
  „de.idbranding.clubmemberorganisation (unreviewed)".

**Bauumgebung (steht nirgends sonst):** Auf diesem Rechner ist **kein Android
Studio** installiert und `java` liegt nicht im Pfad. Gebaut wird mit dem
Homebrew-JDK:

    export JAVA_HOME=/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home
    export PATH="$JAVA_HOME/bin:$PATH"
    npx cap sync android
    cd android && ./gradlew bundleRelease

Das Android-SDK liegt unter `/opt/homebrew/share/android-commandlinetools`
(eingetragen in `android/local.properties`). Ergebnis:
`android/app/build/outputs/bundle/release/app-release.aab`.

**Zwei Stolperfallen beim Web-Build (`npm run build`), Stand 31.12.2026:**

1. `pnpm-lock.yaml` im Projekt laesst Next pnpm als Paketmanager erwarten.
   pnpm ist hier nicht installiert, der Build bricht sofort ab mit
   „Failed to get registry from pnpm". Umgehung ohne Systemaenderung: ein
   `pnpm`-Skript in einem temporaeren Ordner, das `exec corepack pnpm "$@"`
   aufruft, und diesen Ordner im PATH voranstellen.
2. `node_modules/@next/swc-darwin-arm64` enthaelt nur `README.md` und
   `package.json` — die native `.node`-Datei fehlt. Next faellt auf WASM
   zurueck, und Turbopack verlangt native Bindings. Abhilfe fuer einen
   einzelnen Lauf: `npx next build --webpack`. Dauerhaft: `node_modules`
   neu installieren.

Beides betrifft nur diesen Rechner. Auf Vercel wird frisch installiert, dort
sind pnpm und die nativen Bindings vorhanden.

**Der Fund des internen Tests (31.12.2026).** Die Update-Pruefung in
`app/page.tsx` lief auf *jeder* nativen Huelle, `/api/app-version` fragt aber
ausschliesslich Apple. Auf Android verglich die App also ihre eigene Version
mit der des iPhones: installiert 1.1, bei Apple 1.2 — Vollbildsperre, und der
einzige Knopf fuehrte auf `apps.apple.com`. Jede Android-Installation waere
unbenutzbar gewesen. Behoben in `d589224`, die Pruefung laeuft jetzt nur noch
auf iOS. Nachgewiesen: `/api/web-version` in Produktion meldet `d589224`, die
App startet auf dem Testgeraet sauber.

Daraus die Lehre fuer den geschlossenen Test: **Jede Plattformweiche gehoert
auf der Plattform geprueft, die sie betrifft.** Der Fehler stand seit Monaten
im Code und faellt auf dem iPhone nie auf.

### C5 Erst in eine Testspur, nicht direkt live
- [ ] Bundle in **„Interner Test"** hochladen
- [ ] Dich selbst als Tester eintragen, App über den Testlink installieren
- [ ] Durchklicken: Anmeldung mit Captcha, Push kommt an, Termine laden,
      Zurück-Taste verhält sich richtig
- [ ] Erst danach in die Produktionsspur hochstufen

---

## EINGEREICHT am 31.12.2026

12 Aenderungen zur Ueberpruefung an Google gesendet: Store-Eintrag de-DE,
alle App-Inhalte-Deklarationen, Play-Store-Einstellungen und der
Produktionsrelease 2 (1.1) fuer 177 Laender plus „Rest der Welt".

Der Weg dorthin, falls er je wiederholt werden muss:
Store-Eintrag -> App-Inhalte (10 Deklarationen) -> Play-Store-Einstellungen
(Kategorie Sport, Kontaktdaten) -> Produktionsrelease (Bundle aus der
Bibliothek, Laender, Vorschau bestaetigen) -> Veroeffentlichungen-Uebersicht
-> einreichen.

**Antworten, die nicht offensichtlich waren:**

- IARC-Kategorie: **„Alle anderen App-Typen"**, nicht „Sozial oder
  kommunikativ" — der Hauptzweck ist Vereinsorganisation, der Chat eine
  Funktion davon. Der Fragebogen fragt die Chatfunktionen danach ohnehin ab.
- Chatmoderation: **Ja**. `darfModerieren` in app/page.tsx gilt fuer alle
  Leitungsrollen, die duerfen fremde Nachrichten loeschen.
- Werbe-ID: **Nein**. Im zusammengefuehrten Release-Manifest steht keine
  AD_ID-Berechtigung; die App hat nur INTERNET und POST_NOTIFICATIONS.
- Kontoerstellung: nur **„Nutzername und Passwort"**. Der einzige Anmeldeweg
  im Code ist `signInWithPassword`; die Double-Opt-in-Mail bestaetigt die
  Adresse, sie meldet niemanden an.
- Standort: **Nein**. Keine Geolocation im Code, `public/geo` ist eine
  PLZ-Tabelle.
- Zielalter **13+** — unter 13 wuerde das Families-Programm mit seinen
  strengen Werberegeln greifen, und die App enthaelt Werbung.
- Kontaktdaten im Store sind oeffentlich: `info@idbranding.de`, Telefonnummer
  bewusst leer gelassen.

## Teil D — Veröffentlichen

- [ ] Produktions-Release anlegen, Bundle auswählen
- [ ] Release-Notizen schreiben
- [ ] Zur Prüfung einreichen
- [ ] Prüfzeit: üblich einige Tage. Bei einem neuen Konto kann es länger dauern.

---

## Die Entscheidung, die nur du treffen kannst

**Richtet sich die App an Kinder?**

Der Sachstand: Platzhalterprofile ohne eigenes Konto gibt es, aber die
Registrierung kennt keine Altersschranke — ein Jugendlicher kann sich selbst
anmelden. Minderjährige können im Chat **lesen, aber nicht schreiben**; das
Schreiben in Mannschaftskanälen ist auf Trainer, Kapitäne, Teammanager und die
Vereinsleitung beschränkt und per Datenbankregel durchgesetzt (`write_roles`),
nicht nur in der Oberfläche.

**Meine Empfehlung: Altersgruppen ab 13 wählen, nicht darunter.** Zwei Gründe.
Erstens richtet sich die App an die Organisierenden eines Vereins, nicht an
Kinder — sie ist kein Kinderangebot, auch wenn Kinder in den Mannschaften
vorkommen. Zweitens zieht jede Gruppe unter 13 die **Families-Richtlinie** nach
sich, und die verlangt bei Werbung zertifizierte Werbenetzwerke. Die Werbeplätze
der App werden vom Betreiber selbst belegt, nicht von einem zertifizierten
Netzwerk. Mit „auch für Kinder" wäre die App damit sofort regelwidrig.

Das ist eine Betreiberentscheidung mit rechtlicher Seite, keine technische. Ich
kann sie dir nicht abnehmen.

---

## Stolperfallen, kurz

| Falle | Folge |
|---|---|
| Firmenname weicht vom D&B-Eintrag ab | Verifizierung scheitert, erneut einreichen hilft nicht |
| „Enthält Werbung" auf Nein | Eintrag kann gesperrt werden |
| Kein Prüfer-Login unter App-Zugriff | Ablehnung, weil der Prüfer nur die Anmeldemaske sieht |
| Kontotyp „Privatperson" gewählt | lässt sich nicht einfach in ein Firmenkonto wandeln |
| Kostenlos/kostenpflichtig falsch | von kostenlos auf kostenpflichtig geht später nicht |
| `versionCode` nicht erhöht | Google weist das Bundle ab |
| Upload-Schlüssel ohne Sicherungskopie | ohne Play App Signing ist die App bei Verlust tot |

---

## Noch offen, unabhängig von Google

- **Anwaltliche Prüfung** von Datenschutzerklärung und Widerrufsbelehrung. Bei
  einem Abo-Geschäft ist das keine Formalie. Falsche Angaben in den
  Store-Formularen führen regelmäßig zur nachträglichen Sperrung.
- **Barrierefreiheit (BFSG)**, Pflicht seit 28.06.2025 für
  Verbraucher-Digitaldienste — braucht echtes Screenreader-Testing.
