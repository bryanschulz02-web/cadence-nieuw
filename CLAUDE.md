Volg STIJLGIDS.md voor het uiterlijk. Begin bij wat deze app moet kunnen en waar hij gebruikt wordt, en kies daar onderdelen bij.
Houd je aan "Vast". Wijk van "Richtlijn" af als de gebruiker daar beter van wordt, en schrijf op waarom.
Pas style.css en charts.js niet aan; zet alles van deze app in app.css.
Bij een bestaande app: alle functies, opgeslagen gegevens en sneltoetsen blijven werken. Maak vooraf een lijst en loop die na.

Deze app:
- index.html bevat alle code; app.css is de enige eigen stijl. FUNCTIELIJST.md is de controlelijst.
- Dit is een testversie: opslag `cadence.nieuw.v1` en cache `cadence-nieuw-6`. De echte app gebruikt `hybride.state.v1`; daar mag de testversie alleen uit lezen.
- Na goedkeuring: zet KEY en BRON in index.html terug naar `hybride.state.v1`, en haal "nieuw" uit de titel, manifest.json en sw.js. Laat sw.js alleen eigen kopieën opruimen, want alle apps delen één webadres.
- fonts/ bevat gelicentieerde fonts. De eigenaar heeft op 25 december 2026 gekozen om deze app mét fonts online te zetten. Neem ze niet over in andere projecten zonder dat na te vragen.
- De koppelcode voor Cadence Gezondheid staat in `cadence.nieuw.v1.gezondheid` en nooit in S, export of deel-link. Het formaat hoort bij `koppeling/worker.js` in cadence-gezondheid.
- sw.js opent uit de kopie en werkt op de achtergrond bij. Nieuwe bestanden met code horen in de lijst CODE in sw.js, anders komen wijzigingen niet door.
- De 3D-oefeningen komen uit de eigen kopie van talktofit-3d-exercises (`OEF_BASIS` in index.html). De map `speler` is daaruit vertaald van TypeScript, met three.js 0.188. `speler/LICENTIES.txt` moet erbij blijven. sw.js bewaart niets uit `speler` of van de 3D-bestanden.
- Verandert `oefeningen.json`, verhoog dan `?v=` in index.html én sw.js.
