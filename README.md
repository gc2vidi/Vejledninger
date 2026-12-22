[![Deploy](https://github.com/gc2vidi/Vejledninger/actions/workflows/deploy.yml/badge.svg)](https://github.com/gc2vidi/Vejledninger/actions/workflows/deploy.yml)
[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)

# GC2/Vidi - Vejledninger

Ved hver push til main, vil dokumentationen blive bygget og deployet til github pages.

Siden er tilgængelig her: [Vejledninger](https://gc2vidi.github.io/Vejledninger/)
repo: https://github.com/gc2vidi/Vejledninger

## Udvikling

For at installere og køre projektet lokalt, skal du have node.js installeret.

```
npm install
```

Herefter kan du starte en lokal udviklingsserver med:

```
npm run dev
```

For at tjekke om projektet kan buygges korrekt, kan du køre:

```
npm run check
```

## Ref-komponenten

Projektet bruger en specialudviklet `Ref` komponent til at lave krydshenvisninger mellem sider i vejledningerne. Dette sikrer, at alle links er valide og opdateres automatisk, hvis overskrifter ændres.

### Sådan fungerer det

1. **Automatisk ID generering**: Alle overskrifter (h1-h6) i MDX filer får automatisk genereret et unikt ID baseret på overskriftens tekst og filens placering
2. **Global heading map**: Et build script (`scripts/buildHeadingMap.js`) scanner alle MDX filer og opbygger et globalt kort over alle overskrifter
3. **Validering**: Ved build tjekkes alle `Ref` komponenter for at sikre, at de refererer til eksisterende overskrifter

### Brug af Ref komponenten

```mdx
// Basis usage - bruger overskriftens tekst som link tekst
<Ref id="vidi-hvad-er-vidi" />

// Med custom tekst
<Ref id="vidi-hvad-er-vidi" text="Se Vidi introduktion" />

// Inline i en sætning
Dette forklares nærmere i <Ref id="gc2-installation" />.
```

### ID format

ID'er genereres automatisk i formatet: `{område}-{overskrift-slug}`

Eksempler:
- `vidi-hvad-er-vidi` (fra overskrift "Hvad er Vidi" i vidi sektion)
- `gc2-installation` (fra overskrift "Installation" i gc2 sektion)

### Fejlhåndtering

- **Build fejl**: Hvis en `Ref` refererer til et ikke-eksisterende ID, vil build'et fejle med detaljeret fejlinformation
- **Runtime**: Ugylde ID'er vises som "Bad ID" i rød tekst under udvikling
- **CI/CD**: GitHub Actions vil stoppe deployment hvis der findes ugyldige referencer

### Tilgængelige heading ID'er

For at se alle tilgængelige ID'er, kør:

```
npm run build-headings
```

Dette viser også eventuelle fejl og en liste over alle gyldige ID'er.

## MenuPath-komponenten

Vis menustier som blå bokse med pile imellem – samme idé som Sphinx’ `:menuselection:`.  
Eksempel: **Vis → Paneler → Browser**.

### Brug (MDX)

**Array-syntaks (anbefalet)**
```mdx
<MenuPath items={['Indstillinger', 'Avanceret', 'Netværk']} />
```
**Ét punkt (ingen pil)**
```mdx
<MenuPath items="Browser" />
```

## Key-komponenten

Vis tastaturgenveje som stilede knapper med `+` imellem – samme idé som Sphinx’ `:kbd:`.
Eksempel: **Ctrl** + **Shift** + **G**.

### Brug (MDX)

**Array-syntaks (anbefalet)**
```mdx
<Key items={['Ctrl', 'Shift', 'G']} />
```
**Ét punkt (ingen pil)**
```mdx
<Key items="Enter" />
```

## UiIcon-komponenten

Viser et rigtigt ikon fra GC2's eller Vidis brugerflade i samme blå boks som `MenuPath`. Ikonerne hentes fra de samme biblioteker, som programmerne selv bruger:

| `set` | Bibliotek | Bruges i |
|---|---|---|
| `mui` | Material Icons (`@material-design-icons/svg`) | GC2-kontrolcenteret |
| `bi` | Bootstrap Icons (`bootstrap-icons`) | Vidi og GC2's loginside |
| `draw` | Leaflet.draw-sprite (`public/icons/leaflet-draw-spritesheet.svg`) | Vidis tegne- og måleværktøj |

`name` er filnavnet uden `.svg` i bibliotekets mappe (`node_modules/@material-design-icons/svg/filled` eller `node_modules/bootstrap-icons/icons`). For `draw` er `name` en af: `polyline`, `polygon`, `rectangle`, `circle`, `marker`, `edit`, `remove`.

### Brug (MDX)

```mdx
Klik på blyanten <UiIcon set="mui" name="edit" title="Ret" />
Klik på <UiIcon set="mui" name="launch" label="Vidi" /> for at åbne kortet
<UiIcon set="bi" name="trash" title="Slet" />
```

`label` tilføjer tekst efter ikonet. `title` vises som tooltip og læses af skærmlæsere.

## Licens

Dette projekt er licenseret under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).

Du må frit dele og bearbejde materialet, så længe du giver passende kreditering til **GC2/Vidi User Group**.
