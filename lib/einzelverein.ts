/* Einzelvereins-Betrieb.
 *
 * WARUM es diesen Schalter gibt:
 * Aus demselben Code entstehen zwei Apps. "Club Member Organisation" ist die
 * Mehrvereins-App: Wer sich anmeldet, sucht sich seinen Verein, kann mehrere
 * haben und zwischen ihnen wechseln. Die zweite App gehoert genau einem Verein
 * (ERG Iserlohn) - dort waere jede Vereinsauswahl sinnlos bis irritierend: Man
 * laedt die ERGI-App herunter, um bei der ERGI zu landen, nicht um sie in einer
 * Liste zu suchen.
 *
 * WARUM nicht einfach ausbauen:
 * Die Mehrvereinsfaehigkeit steckt nicht in einer Funktion, sondern in der
 * Datenbank: club_id haengt an rund 1700 Stellen der Migrationen, und 227
 * Sicherheitsregeln (RLS) entscheiden anhand der Vereinszugehoerigkeit, wer
 * welche Zeile sieht. Wer das herausoperiert, schreibt die Zugriffssicherheit
 * neu - fuer ein paar Kilobyte. Deshalb bleibt unten alles, wie es ist, und nur
 * der Weg durch die Oberflaeche wird kuerzer.
 *
 * WIE es gesetzt wird:
 * NEXT_PUBLIC_EINZELVEREIN = UUID des Vereins. Leer oder nicht gesetzt heisst
 * Mehrvereins-Betrieb - deshalb aendert sich fuer CMO nichts, auch wenn niemand
 * die Variable kennt. Die Pruefung auf das UUID-Format ist Absicht: Ein Tippfehler
 * in der Vercel-Oberflaeche wuerde sonst eine App erzeugen, die beim Start einen
 * Verein sucht, den es nicht gibt, und mit leerem Bildschirm stehen bleibt.
 */
const roh = (process.env.NEXT_PUBLIC_EINZELVEREIN || "").trim();

const istUuid = (wert: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(wert);

export const EINZELVEREIN: string = istUuid(roh) ? roh : "";

/* Eine Konstante, kein Hook: Der Wert steht beim Bauen fest und kann sich zur
   Laufzeit nicht aendern. */
export const istEinzelverein: boolean = EINZELVEREIN !== "";

if (roh !== "" && EINZELVEREIN === "") {
  console.error(
    "NEXT_PUBLIC_EINZELVEREIN ist gesetzt, aber keine UUID - die App laeuft im Mehrvereins-Betrieb weiter.",
  );
}
