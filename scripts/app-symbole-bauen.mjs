/* App-Symbole (Icon, Startbildschirm) aus einem Markenzeichen bauen.
 *
 * WARUM DIESES SKRIPT
 *
 * Aus diesem einen Projektordner entstehen zwei Apps: CMO fuer beliebige
 * Vereine und ERGI nur fuer ERG Iserlohn (siehe docs/ergi-app.md und
 * lib/einzelverein.ts). Die Weboberflaeche trennt der Schalter
 * NEXT_PUBLIC_EINZELVEREIN - die nativen Huellen unter ios/ und android/
 * koennen das nicht: dort liegt genau EIN Satz Symbole, und wer ihn
 * ueberschreibt, nimmt der anderen App ihr Gesicht.
 *
 * Deshalb liegen die fertigen Saetze getrennt unter markenzeichen/<marke>/ und
 * werden erst unmittelbar vor einem nativen Build hineinkopiert
 * (scripts/app-symbole-setzen.sh). Dieses Skript erzeugt sie; es fasst ios/
 * und android/ selbst nicht an.
 *
 * WARUM NICHT @capacitor/assets
 *
 * Das offizielle Werkzeug kennt nur einen Satz pro Projekt und schreibt
 * sofort in ios/ und android/. Genau das Verhalten ist hier das Problem.
 *
 * WARUM DIE GROESSEN FEST IM SKRIPT STEHEN
 *
 * Sie sind aus dem bestehenden CMO-Satz ausgelesen, den Capacitor erzeugt
 * hat. Weichen sie ab, zeigt Android stattdessen das graue Standardsymbol -
 * ein Fehler, der erst auf dem Geraet auffaellt.
 *
 * AUFRUF
 *   node scripts/app-symbole-bauen.mjs ergi
 *
 * Erwartet markenzeichen/<marke>/wappen.png (quadratisch oder fast
 * quadratisch, mit transparentem Rand).
 */

import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const MARKEN = {
  ergi: {
    /* Helle Flaeche: Das Wappen ist rot auf schwarz. Auf einem dunklen
       Hintergrund verschmilzt die schwarze Mitte, auf einem roten kaempft die
       rote Schildform dagegen. Derselbe Cremeton wie bei CMO. */
    grundfarbe: "#F6F3EC",
    /* Startbildschirm: exakt die Farbe aus capacitor.config.ts
       (SplashScreen.backgroundColor). Weicht sie ab, blitzt beim Start kurz
       ein Farbwechsel auf. */
    startfarbe: "#F7F4F5",
  },
};

/* Anteil der Kantenlaenge, den das Wappen einnimmt.
   vordergrund ist der kleinste Wert: Android schneidet aus dem adaptiven
   Symbol je nach Hersteller einen Kreis, ein Quadrat oder ein Kleeblatt aus
   und zoomt beim Antippen zusaetzlich hinein. Sicher ist nur die mittlere
   Flaeche von etwa 66 Prozent - 56 laesst Luft. */
const ANTEIL = {
  ios: 0.8,
  vordergrund: 0.56,
  quadrat: 0.8,
  rund: 0.7,
  start: 0.3,
};

const ANDROID_DICHTEN = [
  ["mdpi", 48, 108],
  ["hdpi", 72, 162],
  ["xhdpi", 96, 216],
  ["xxhdpi", 144, 324],
  ["xxxhdpi", 192, 432],
];

const ANDROID_START = [
  ["drawable", 480, 320],
  ["drawable-land-mdpi", 480, 320],
  ["drawable-land-hdpi", 800, 480],
  ["drawable-land-xhdpi", 1280, 720],
  ["drawable-land-xxhdpi", 1600, 960],
  ["drawable-land-xxxhdpi", 1920, 1280],
  ["drawable-port-mdpi", 320, 480],
  ["drawable-port-hdpi", 480, 800],
  ["drawable-port-xhdpi", 720, 1280],
  ["drawable-port-xxhdpi", 960, 1600],
  ["drawable-port-xxxhdpi", 1280, 1920],
];

const marke = process.argv[2];
if (!marke || !MARKEN[marke]) {
  console.error(
    `Aufruf: node scripts/app-symbole-bauen.mjs <${Object.keys(MARKEN).join("|")}>`,
  );
  process.exit(1);
}
const { grundfarbe, startfarbe } = MARKEN[marke];
const wurzel = path.join("markenzeichen", marke);
const quelle = path.join(wurzel, "wappen.png");
if (!existsSync(quelle)) {
  console.error(`Fehlt: ${quelle}`);
  process.exit(1);
}

/* Das Wappen auf eine Flaeche setzen. Es wird in ein Quadrat der Kantenlaenge
   kante*anteil eingepasst (fit: "inside" haelt das Seitenverhaeltnis) und
   mittig gesetzt. */
async function aufFlaeche({ breite, hoehe, anteil, farbe, alpha = false }) {
  const kante = Math.min(breite, hoehe);
  const ziel = Math.round(kante * anteil);
  const wappen = await sharp(quelle)
    .resize(ziel, ziel, { fit: "inside", withoutEnlargement: false })
    .toBuffer();
  return sharp({
    create: {
      width: breite,
      height: hoehe,
      channels: 4,
      background: alpha ? { r: 0, g: 0, b: 0, alpha: 0 } : farbe,
    },
  })
    .composite([{ input: wappen, gravity: "centre" }])
    .png();
}

/* Kreisrund zuschneiden: Ein SVG-Kreis als Maske, dest-in laesst nur stehen,
   was unter der Maske liegt. */
async function rund(breite, farbe) {
  const flaeche = await (
    await aufFlaeche({ breite, hoehe: breite, anteil: ANTEIL.rund, farbe })
  ).toBuffer();
  const r = breite / 2;
  const maske = Buffer.from(
    `<svg width="${breite}" height="${breite}"><circle cx="${r}" cy="${r}" r="${r}" fill="#fff"/></svg>`,
  );
  return sharp(flaeche)
    .composite([{ input: maske, blend: "dest-in" }])
    .png();
}

async function schreibe(bild, ...teile) {
  const ziel = path.join(wurzel, ...teile);
  await mkdir(path.dirname(ziel), { recursive: true });
  await writeFile(ziel, await bild.toBuffer());
  console.log("  " + ziel);
}

console.log(`Markenzeichen: ${quelle}`);

/* iOS: genau eine Datei, 1024x1024. Apple lehnt Symbole mit Transparenz ab
   (ITMS-90717), deshalb flatten auf die Grundfarbe - und randlos, weil iOS die
   Ecken selbst rundet. */
console.log("iOS:");
await schreibe(
  (
    await aufFlaeche({
      breite: 1024,
      hoehe: 1024,
      anteil: ANTEIL.ios,
      farbe: grundfarbe,
    })
  )
    .flatten({ background: grundfarbe })
    .removeAlpha(),
  "ios",
  "AppIcon-512@2x.png",
);

console.log("Android Symbole:");
for (const [dichte, klein, gross] of ANDROID_DICHTEN) {
  const ordner = `mipmap-${dichte}`;
  await schreibe(
    (
      await aufFlaeche({
        breite: klein,
        hoehe: klein,
        anteil: ANTEIL.quadrat,
        farbe: grundfarbe,
      })
    )
      .flatten({ background: grundfarbe })
      .removeAlpha(),
    "android",
    ordner,
    "ic_launcher.png",
  );
  await schreibe(await rund(klein, grundfarbe), "android", ordner, "ic_launcher_round.png");
  /* Der Vordergrund des adaptiven Symbols bleibt transparent: Die Flaeche
     dahinter kommt aus ic_launcher_background.xml. */
  await schreibe(
    await aufFlaeche({
      breite: gross,
      hoehe: gross,
      anteil: ANTEIL.vordergrund,
      alpha: true,
    }),
    "android",
    ordner,
    "ic_launcher_foreground.png",
  );
}

console.log("Startbildschirm:");
for (const groesse of [2732]) {
  const bild = await aufFlaeche({
    breite: groesse,
    hoehe: groesse,
    anteil: ANTEIL.start,
    farbe: startfarbe,
  });
  const puffer = await bild.toBuffer();
  /* iOS erwartet drei Dateien mit gleichem Inhalt (1x/2x/3x), siehe
     Splash.imageset/Contents.json. */
  for (const name of [
    "splash-2732x2732.png",
    "splash-2732x2732-1.png",
    "splash-2732x2732-2.png",
  ]) {
    await schreibe(sharp(puffer), "ios", "splash", name);
  }
}
for (const [ordner, breite, hoehe] of ANDROID_START) {
  await schreibe(
    await aufFlaeche({ breite, hoehe, anteil: ANTEIL.start, farbe: startfarbe }),
    "android",
    ordner,
    "splash.png",
  );
}

/* Web/PWA: manifest.json verweist auf icon-192 und icon-512. Die ERGI-Seite
   laeuft spaeter als eigenes Vercel-Projekt aus demselben Ordner, public/
   ist also geteilt - diese beiden Dateien liegen hier bereit, werden aber
   NICHT automatisch gesetzt. Siehe die offenen Punkte in docs/ergi-app.md. */
console.log("Web:");
for (const groesse of [192, 512]) {
  await schreibe(
    (
      await aufFlaeche({
        breite: groesse,
        hoehe: groesse,
        anteil: ANTEIL.quadrat,
        farbe: grundfarbe,
      })
    )
      .flatten({ background: grundfarbe })
      .removeAlpha(),
    "web",
    `icon-${groesse}.png`,
  );
}

console.log("Fertig.");
