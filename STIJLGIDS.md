# Stijlgids

Donker, dun en rustig: het belangrijkste staat centraal, weinig tekst, veel ruimte.

Deze map geeft een app zijn **uiterlijk**. Wat de app **doet**, bepaalt de app zelf. Botst een regel met wat de gebruiker nodig heeft, dan wint de gebruiker (zie "Hoeveel vrijheid").

## Bestanden

| Bestand | Wat het is |
|---|---|
| `style.css` | Fonts, kleuren en alle onderdelen |
| `charts.js` | De zes grafieken, zonder andere bibliotheken |
| `fonts/` | Proxima Nova en DINPro; moet naast `style.css` staan |
| `OPDRACHTEN.md` | Kant-en-klare teksten om deze stijl in een chat te gebruiken |
| `onderdelen.html` | Alle nieuwere onderdelen bij elkaar |
| `fietsen.html` | Voorbeeld van een live scherm: groot, leesbaar, met knoppen |
| `index.html`, `sleep.html`, `recovery.html`, `strain.html` | De eerste voorbeelden, voor een telefoon |

## Hoeveel vrijheid

### 1. Vast: hieraan herken je de stijl
- Donkere achtergrond met het verloop bovenaan, kaarten zonder schaduw.
- Proxima Nova voor tekst, DINPro Bold voor cijfers (`.number`), eenheid klein en grijs erachter.
- Labels klein, vet en in hoofdletters (`.label`).
- Kleur betekent altijd iets. Alles zonder betekenis is wit, grijs of donker.
- Dunne lijnen, ronde hoeken van 10 px, iconen als lijn.
- Status nooit met alleen kleur: er staat altijd een woord, pijl of vorm bij.
- Je kunt altijd terug: elk scherm onder een ander scherm heeft een blijvend zichtbare knop met het woord "Terug" (`.back`). Op pc werkt Escape ook.

### 2. Richtlijn: afwijken mag, met een reden
- Eén grote ring of meter per scherm. Een overzicht mag er drie naast elkaar hebben.
- Hooguit twee korte zinnen bij een score.
- 10 px tussen kaarten op telefoon, 16 tot 20 px op pc.
- De maten van tekst en cijfers. Een live scherm mag cijfers van 150 px hebben, een tabel kleinere.
- Schrijf een afwijking in één regel op, bovenin de `app.css` van dat project.

### 3. Vrij: dit kiest elke app zelf
- Indeling, aantal schermen, menu (onderaan, zwevend, bovenaan of als zijmenu) en volgorde.
- Welke onderdelen je gebruikt. Je hoeft er geen enkele te gebruiken omdat hij bestaat.
- De betekenis van de datakleuren: koppel `--data-1` tot en met `--data-4`, `--good`, `--caution`, `--low` en `--zone-1` tot en met `--zone-6` aan wat bij het onderwerp past.
- Grenzen en zones. Neem nooit de percentages van Recovery over voor iets anders.
- Nieuwe onderdelen, als er echt niets past (zie hieronder).

### Zo pas je het per app aan
Laat `style.css` en `charts.js` heel. Zet alles van één app in een eigen `app.css`, die je erna laadt:

```css
/* app.css van Cadence Bike. Afwijking: cijfers tot 150 px, want je leest ze vanaf de fiets. */
:root { --data-1: var(--action); --good: var(--zone-4); }
```

### Een nieuw onderdeel maken
1. Kijk of een bestaand onderdeel met andere inhoud volstaat.
2. Zo niet: bouw het uit `.card`, `.label`, `.number`, `.muted` en de variabelen.
3. Nieuwe kleur? Alleen als de app iets toont waar geen kleur voor is. Geef hem een naam naar de betekenis (`--rain`, niet `--blue-2`) en houd 4,5 op 1 contrast aan voor tekst.
4. Kun je het in een tweede app gebruiken? Zet het dan hier in de map, met een regel in de tabel.

## Eerst kijken, dan ontwerpen

Beantwoord dit voordat je een scherm maakt:
1. **Wat komt iemand hier doen?** Kijken, vergelijken, plannen, invullen of iets live volgen.
2. **Waar en hoe?** Telefoon in de hand, groot pc-scherm, of een scherm op anderhalve meter terwijl je beweegt.
3. **Wat moet in twee seconden duidelijk zijn?** Dat wordt het grootste op het scherm.
4. **Wat kan misgaan?** Geen data, geen verbinding, oude data, een verkeerde invoer. Ontwerp die toestanden mee.

| Situatie | Wat past |
|---|---|
| Even kijken op telefoon | `.dials`, `.tiles`, korte lijst, `.tabs.floating` |
| Verdiepen op pc | `.page.wide` met `.grid`: boven de stand, eronder het verloop, rijen even hoog |
| Live volgen op afstand | `.cockpit`, `.readout`, `Charts.gauge`, weinig tekst, grote knoppen |
| Plannen | `.week`, `Charts.blocks` |
| Instellen en invullen | `.row` met `.field`, `.segment`, `.button` |
| Meer dan vier schermen | `.tabs.sidebar` |

Rek een telefoonindeling nooit op tot pc-formaat. Maak daar een eigen indeling voor.

## Een bestaande app omzetten

De app krijgt een nieuw uiterlijk. **Alles wat hij kan, blijft hij kunnen.**

1. **Maak eerst een lijst** van elk scherm, elke knop, elk veld, elke sneltoets, elke melding en elke koppeling. Dat is de controlelijst.
2. **Raak de werking niet aan:** geen wijzigingen in berekeningen, opslag, bestandsformaten, Bluetooth of API's. Behoud `id`'s, `name`'s, `data-`attributen en de namen in `localStorage`, want daar hangt code en bewaarde data aan.
3. **Vertaal per onderdeel** naar deze stijl. Is er geen onderdeel voor een functie? Maak er een; laat de functie niet weg.
4. **Verstop niets stilletjes.** Verhuist een knop, meld dat dan.
5. **Loop de lijst na** op telefoon en pc, ook met lege data, zonder verbinding en met oude opgeslagen gegevens.
6. Werk in een kopie of aparte branch, zodat je terug kunt.

### Voorbeeld: Cadence Bike

| Nu in de app | In deze stijl |
|---|---|
| Zijmenu met zes schermen, trainer en hartslag verbinden | `.tabs.sidebar`, onderaan `.status` met `data-state` |
| Vermogensmeter met je doel bovenaan | `Charts.gauge` met zones "Te licht", "Op doel" en "Te zwaar" |
| Kaart die geel wordt op je doel | `.on-target`, met het woord "Op doel" |
| Hartslagring met zone | `.ring`, kleur uit `--zone-1` tot en met `--zone-5` |
| Blok nog, totaal nog, hartslag | `.readout`, zo groot als de tegel toelaat |
| Aftellen, +1 min en +5 min | `.readout` met `.button` |
| Grafiek van de workout tijdens de rit | `Charts.blocks` met `now` |
| Start, blok overslaan, rit stoppen | `.controls` met `.button.go`, `.quiet` en `.stop` |
| Workouts kiezen en bouwen | `.grid` met `.card` en een kleine `Charts.blocks`; de bouwer houdt zijn eigen bediening |
| Weekplanning | `.week` |
| Ritten | lijst van `.pill`, daarnaast het detail |
| Meldingen en vensters | `.notice`, `dialog.card` |

De sneltoetsen, het geluid, het wakker houden van het scherm en het bijsturen op hartslag vallen onder de werking: die blijven zoals ze zijn.

### Voorbeeld: Cadence

| Nu in de app | In deze stijl |
|---|---|
| Vandaag, met de eerstvolgende sessie | Eén grote kaart bovenaan, kracht en cardio met een eigen datakleur |
| Voortgang van de week | `.dials` met hooguit drie ringen, bijvoorbeeld kracht, cardio en totaal |
| Dagen van de week, sessie verplaatsen | `.week` op pc, `.stepper` met een lijst op telefoon |
| Oefeningen met sets, herhalingen en gewicht | `.card.list` met `.row`, cijfers in `.number`, invullen met `.field` en plus- en minknoppen |
| Set afvinken | Rij die `--good` krijgt, met een vinkje erbij |
| Progressie per oefening | `Charts.trend`, volume per week met `Charts.bars` |
| Periode en fases | `.progress` of `Charts.blocks`, met `now` op deze week |
| Thema en lettergrootte | `.segment` |
| Importeren, exporteren, agenda, delen | `.controls` met `.button`, bevestigen in `dialog.card` |

In de sportschool gebruik je de app met één hand en vaak bezweet: knoppen van minstens 48 px, grote cijfers, en loggen blijft net zo weinig tikken als nu.

## Licht thema

De stijl is van zichzelf donker. Heeft een app al een licht thema, dan blijft dat bestaan. Geef in `app.css` alleen de neutrale variabelen een lichte waarde (`--bg-top`, `--bg`, `--card`, `--line`, `--track`, `--text`, `--muted`) en maak datakleuren donkerder waar tekst anders onder 4,5 op 1 contrast zakt. Vaste witte lijnen in `.chart` moeten dan donker worden.

## Kleuren

| Variabele | Gebruik |
|---|---|
| `--text`, `--muted`, `--line`, `--track` | Tekst, grijze tekst, scheidingslijn, lege ring |
| `--good`, `--caution`, `--low`, `--alarm` | Goed, let op, aan de lage kant, fout. Per app te koppelen |
| `--data-1` tot en met `--data-4` | Datareeksen zonder oordeel. Per app te koppelen |
| `--zone-1` tot en met `--zone-6` | Trainingszones, van rustig naar maximaal |
| `--action` | Keuzes, belangrijke tijden en de startknop |
| `--sleep`, `--strain`, `--recovery` | Slaap, belasting en herstel in gezondheidsapps |
| `--recovery-high`, `--recovery-mid`, `--recovery-low` | Alleen voor een score van 0 tot 100: vanaf 67, vanaf 34 en daaronder |
| `--trend-1` tot en met `--trend-5` | Trendlijn, van hoog (blauw) naar laag (geel) |
| `--awake`, `--rem`, `--light`, `--deep` | Slaapfases |

## Onderdelen

| Onderdeel | Klasse | Voorbeeld in |
|---|---|---|
| Paginaopbouw telefoon | `.page`, `.layout`, `.summary`, `.stack` | `index.html` |
| Raster voor pc | `.page.wide`, `.grid` (`--columns`), `.span-2`, `.span-all` | `onderdelen.html` |
| Menu | `.tabs`, actief met `aria-current="page"` | `index.html` |
| Zwevend menu | `.tabs.floating` met `--count`, losse knop `.solo` | `onderdelen.html` |
| Zijmenu | `body.with-sidebar`, `.tabs.sidebar` | `fietsen.html` |
| Bovenbalk, terug en dag kiezen | `.topbar`, `.back`, `.tap`, `.stepper` | `onderdelen.html` |
| Ring | `.ring` met `--value` (0 tot 100) en `--color`, doel met `.tick` | `strain.html` |
| Ringen naast elkaar | `.dials`, `.dial` | `onderdelen.html` |
| Tegel met status | `.tiles`, `.tile`, `.badge`, `.good`, `.caution` | `onderdelen.html` |
| Kaart en lijst | `.card`, `.card-head`, `.card.list` met `.row` | `recovery.html` |
| Meetrij met vergelijking | `.metric`, `.arrow` | `onderdelen.html` |
| Drie zones | `.zones` | `onderdelen.html` |
| Normaal bereik | `.range` met `--from`, `--to`, `--at` | `onderdelen.html` |
| Voortgang naar doel | `.progress` | `onderdelen.html` |
| Gekleurde regel | `.pill` | `onderdelen.html` |
| Live scherm | `.cockpit`, `.readout`, `.on-target`, `.off-target` | `fietsen.html` |
| Koppelstatus | `.status` met `data-state` | `fietsen.html` |
| Knoppen en keuzes | `.button` (`.primary`, `.go`, `.quiet`, `.stop`), `.controls`, `.segment`, `.choices`, `.field` | `fietsen.html`, `onderdelen.html` |
| Week, melding, venster | `.week`, `.notice`, `dialog.card` | `onderdelen.html` |
| Legenda | `.legend` | `sleep.html` |

## Grafieken

Teken pas als het element op de pagina staat (in React: in `useEffect`, met `ref.current`). Roep een functie opnieuw aan om te verversen.

| Functie | Voor |
|---|---|
| `Charts.trend` | Een lijn over dagen |
| `Charts.stages` | Fases op volgorde door de nacht |
| `Charts.strain` | Opbouw door de dag met doelband |
| `Charts.gauge` | Eén waarde met goede en minder goede zones. Alleen gebruiken als die zones echt bestaan |
| `Charts.bars` | Staven, of zwevende balken met `from` |
| `Charts.blocks` | Een workout in blokken, met `now` tijdens de rit |

```js
Charts.trend("#week", { label: "Beschrijving voor schermlezers", values: [54, 31, 78], labels: ["ma", "di", "wo"], min: 0, max: 100, guides: [100, 67, 33, 0] });
Charts.stages("#nacht", { label: "Beschrijving", segments: [["awake", 12], ["light", 34], ["deep", 38]] }); // minuten
Charts.strain("#dag", { label: "Beschrijving", done: [[6.3, 0], [14.2, 6.2]], plan: [[14.2, 6.2], [22, 13.6]], target: [12.5, 14.5], start: 6.3, end: 22, labels: ["6:00", "Nu", "22:00"] });
Charts.gauge("#vermogen", { label: "Vermogen", value: 205, unit: "W", min: 100, max: 300, note: "Doel 200 W",
  zones: [{ to: 190, name: "Te licht", color: "var(--low)" }, { to: 210, name: "Op doel", color: "var(--good)" }, { to: Infinity, name: "Te zwaar", color: "var(--caution)" }] });
Charts.bars("#dagen", { label: "Beschrijving", guides: [100, 50, 0], items: [{ name: "ma", to: 72, value: "72" }] });
Charts.blocks("#workout", { label: "Beschrijving", now: 720, items: [{ seconds: 600, from: 50, to: 70, color: "var(--zone-1)" }, { seconds: 300, from: 95, color: "var(--zone-4)" }] });
```

## In een ander project zetten

Kopieer `style.css`, `charts.js`, `fonts/` en dit bestand.

```html
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="app.css"> <!-- alleen van deze app -->
<script src="charts.js"></script>
```

React, Vue of vergelijkbaar: `import "./style.css"; import "./charts.js";` in het startbestand, daarna `window.Charts`.

## App op het iPhone-beginscherm

iOS legt een waas over de bovenkant, tenzij allebei klopt:
1. `<meta name="apple-mobile-web-app-status-bar-style" content="black">`, dus niet `black-translucent`.
2. Bovenaan staat een vaste balk over de volle breedte met één effen kleur (`.topbar`), zonder verloop of vervaging.

## Voor Claude

Zet dit in de `CLAUDE.md` van je project:

```text
Volg STIJLGIDS.md voor het uiterlijk. Begin bij wat deze app moet kunnen en waar hij gebruikt wordt, en kies daar onderdelen bij.
Houd je aan "Vast". Wijk van "Richtlijn" af als de gebruiker daar beter van wordt, en schrijf op waarom.
Pas style.css en charts.js niet aan; zet alles van deze app in app.css.
Bij een bestaande app: alle functies, opgeslagen gegevens en sneltoetsen blijven werken. Maak vooraf een lijst en loop die na.
```

## Fonts

Proxima Nova en DINPro zijn commerciële fonts. `.gitignore` houdt de map `fonts/` buiten Git.
Zet de app niet op een openbaar adres zonder weblicentie: anders kan iedereen de fontbestanden downloaden.
Zonder de fontmap valt de app terug op Helvetica of Arial.
