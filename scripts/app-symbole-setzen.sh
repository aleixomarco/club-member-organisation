#!/bin/zsh
# App-Symbole einer Marke in die nativen Huellen kopieren.
#
# WARUM DIESES SKRIPT
#
# Aus diesem Ordner entstehen zwei Apps (CMO und ERGI, siehe docs/ergi-app.md).
# Unter ios/ und android/ liegt aber nur EIN Satz Symbole. Wer die ERGI-App
# baut, muss ihn vorher austauschen - und danach zurueckstellen, sonst traegt
# die naechste CMO-Veroeffentlichung das falsche Wappen. Genau dieser zweite
# Schritt wird von Hand vergessen; deshalb steht er hier in einem Befehl.
#
# AUFRUF
#   scripts/app-symbole-setzen.sh ergi    # vor einem ERGI-Build
#   scripts/app-symbole-setzen.sh cmo     # danach wieder zurueck
#
# WARUM "cmo" AUS GIT KOMMT UND NICHT AUS EINEM ORDNER
#
# Der CMO-Satz ist eingecheckt - er liegt bereits unter ios/ und android/.
# Eine zweite Kopie unter markenzeichen/cmo/ waere 17 MB derselben Bilder
# (die drei iOS-Startbildschirme sind je 5,6 MB) und wuerde still veralten,
# sobald das CMO-Symbol einmal geaendert wird. "git checkout" stellt dagegen
# immer genau den eingecheckten Stand her, bitgenau und ohne Pflege.
#
# NICHT ANGEFASST wird public/ (icon-192.png, icon-512.png, manifest.json).
# Die Weboberflaeche beider Apps kommt aus demselben Ordner; wuerde dieses
# Skript dort schreiben, truege die naechste CMO-Veroeffentlichung das falsche
# Symbol - ohne dass es jemandem auffiele. Das ist ein offener Punkt in
# docs/ergi-app.md und braucht eine andere Loesung (manifest.json zur Laufzeit
# erzeugen).

set -e
cd "$(dirname "$0")/.."

# Genau die Pfade, die dieses Skript anfasst - nichts sonst wird
# zurueckgesetzt.
PFADE=(
  "ios/App/App/Assets.xcassets/AppIcon.appiconset"
  "ios/App/App/Assets.xcassets/Splash.imageset"
  "android/app/src/main/res"
)

marke="$1"
if [ -z "$marke" ]; then
  echo "Aufruf: scripts/app-symbole-setzen.sh <marke>"
  echo "  cmo   - eingecheckten Stand wiederherstellen"
  for d in markenzeichen/*/; do
    [ -f "${d}ios/AppIcon-512@2x.png" ] && echo "  $(basename "$d")  - Satz aus $d"
  done
  exit 1
fi

if [ "$marke" = "cmo" ]; then
  echo "Stelle den eingecheckten Symbolsatz wieder her (CMO)."
  git checkout -- "${PFADE[@]}"
  geaendert=$(git status --short "${PFADE[@]}" | wc -l | tr -d ' ')
  echo "Kontrolle: $geaendert geaenderte Dateien unter ios/ und android/."
  echo "Erwartet: 0"
  [ "$geaendert" -eq 0 ] || exit 1
  echo
  echo "Danach: npx cap sync"
  exit 0
fi

quelle="markenzeichen/$marke"
if [ ! -f "$quelle/ios/AppIcon-512@2x.png" ]; then
  echo "Kein fertiger Satz unter $quelle"
  echo "Erst bauen: node scripts/app-symbole-bauen.mjs $marke"
  exit 1
fi

# Schon etwas offen? Dann wuerde ein spaeteres "setzen.sh cmo" diese Aenderung
# mitloeschen. Lieber hier anhalten als dort still verlieren.
offen=$(git status --short "${PFADE[@]}" | wc -l | tr -d ' ')
if [ "$offen" -gt 0 ] && [ "$2" != "--trotzdem" ]; then
  echo "Unter ios/ und android/ liegen bereits $offen ungesicherte Aenderungen:"
  git status --short "${PFADE[@]}" | sed 's/^/  /'
  echo
  echo "Ein spaeteres 'setzen.sh cmo' wuerde sie verwerfen."
  echo "Erst einchecken - oder, wenn es nur ein alter Satz ist:"
  echo "  scripts/app-symbole-setzen.sh $marke --trotzdem"
  exit 1
fi

echo "Setze Symbole: $marke"

# iOS
cp "$quelle/ios/AppIcon-512@2x.png" ios/App/App/Assets.xcassets/AppIcon.appiconset/
cp "$quelle"/ios/splash/splash-2732x2732*.png ios/App/App/Assets.xcassets/Splash.imageset/

# Android: Symbole und Startbildschirme, jeder Ordner genau wie im Satz
for ordner in "$quelle"/android/*/; do
  name=$(basename "$ordner")
  ziel="android/app/src/main/res/$name"
  if [ ! -d "$ziel" ]; then
    echo "  Uebersprungen (Ordner fehlt im Projekt): $name"
    continue
  fi
  cp "$ordner"*.png "$ziel/"
done

# Kontrolle: Es duerfen nur bestehende Dateien geaendert worden sein. Eine neue
# Datei (??) bedeutet einen Namen, den die App gar nicht laedt; eine geloeschte
# (D) ein fehlendes Symbol - beides faellt sonst erst auf dem Geraet auf.
fremd=$(git status --short "${PFADE[@]}" | grep -cv '^ M' || true)
geaendert=$(git status --short "${PFADE[@]}" | wc -l | tr -d ' ')
echo "Kontrolle: $geaendert geaenderte Dateien, davon $fremd neu oder geloescht."
echo "Erwartet: 30 geaendert, 0 neu oder geloescht."
[ "$fremd" -eq 0 ] || exit 1

echo
echo "Danach: npx cap sync"
echo "Und nach dem Build zurueck: scripts/app-symbole-setzen.sh cmo"
