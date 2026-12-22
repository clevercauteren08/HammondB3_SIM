# B3 Organ

Een virtueel Hammond B3-orgel in de browser of als Windows-desktopapp. Speel met het schermtoetsenbord, het computertoetsenbord of een MIDI-instrument.

## Functies

- Drawbars voor pedaal, boven- en ondermanuaal
- Percussie, vibrato/chorus en Leslie-instellingen
- Key click, overdrive, reverb en volumeregeling
- MIDI-invoer met kanaal- en splitrouting
- Voorinstellingen en instelbare split- en transponeerpunten

## Vereisten

- Node.js en npm
- Windows voor het maken van de distributiebestanden
- Een MIDI-instrument is optioneel

## Starten

Installeer de ontwikkelafhankelijkheden en start de app:

```sh
npm install
npm start
```

## Windows-build maken

```sh
npm run dist
```

De NSIS-installer en draagbare versie verschijnen in de map `dist`. Het toepassingspictogram komt uit `icon.ico`.

## Bediening

- Speel noten met de toetsen op het scherm of met het computertoetsenbord.
- Gebruik `Z` en `X` om het octaaf van het computertoetsenbord te verlagen of te verhogen.
- Sluit een MIDI-instrument aan en kies het als MIDI-ingang.
- Draai aan de effectknoppen met de muis; dubbelklik om een standaardwaarde te herstellen.

© 2026 CV08
