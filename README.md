# Casa mea — Registru tip Excel

Deschide `index.html` în browser (sau publică toate fișierele pe un hosting HTTPS).

## Registru Excel

Ecranul principal este acum un tabel editabil cu coloanele identice imaginii: Data, Contor baie mare, Contor baie mică, Contor gaz, Contor curent, DIGI, Factură gaz, Factură curent, Cheltuieli bloc, Apă rece, Admin., Alte chelt. bloc – rest, Rată, Altele.

- Pentru fiecare lună apar implicit zilele 01 și 15. Poți adăuga și alte date din butonul «Adaugă dată».
- Apasă pe orice celulă și scrie un număr, `x` sau las-o goală; salvarea are loc la ieșirea din celulă (Enter/Tab/click).
- «Export tabel CSV» produce un CSV tabelar, deschizibil în Excel sau LibreOffice. Butonul global «Export CSV» produce un backup în formatul intern, potrivit pentru import în aplicație.
- Contoarele reprezintă indexuri cumulative. Pentru prezentarea lunară se folosește ultimul index introdus în luna respectivă, iar facturile numerice din rândurile lunii se însumează. `x` și celulele goale nu adaugă sume.
- Celelalte secțiuni — Prezentare, Contoare, Facturi, Istoric, Setări, mod zi/noapte și RO/EN — rămân prezente.

## Salvarea datelor

Aplicația salvează local și încearcă să sincronizeze cu https://calc.domainepublic.net/efzx9g0n1r12 folosind formatul compatibil cu versiunea anterioară. Rândurile din registrul Excel se salvează în coloana `notes` ca JSON cu prefix `LEDGER_V2:`; coloanele lunare sintetizate rămân compatibile cu rapoartele existente. Nu edita manual acest JSON în EtherCalc.

Sincronizarea directă nu a fost validată într-un browser cu permisiuni CORS pentru acest server. Dacă nu funcționează, modificările rămân în stocarea locală a browserului, iar exportul CSV permite backup. **Nu șterge datele browserului fără un export de rezervă.** Dacă foaia EtherCalc are altă schemă, aplicația nu o suprascrie.

Fișiere: `index.html`, `styles.css`, `app.js`, `icon.svg`, `manifest.webmanifest`.


## Calendar registru (actualizare)

- Prima zi este **01.11.2026**, cu valorile din captura utilizatorului.
- **15.11.2026** are valorile din aceeași captură.
- **01.12.2026** este liberă pentru completare.
- Începând cu **15.12.2026**, registrul afișează numai ziua de **15** a fiecărei luni, continuând automat în anii următori.
- Sunt păstrate meniurile, setările, istoricul, tema și traducerea RO/EN.
- Datele din stocarea locală existentă nu sunt suprascrise de valorile inițiale.

## Coloanele „Consum”

În registrul Excel apar coloane **Consum** imediat după fiecare contor (baie mare, baie mică, gaz, curent). Aceste coloane sunt doar pentru citire: diferența dintre indexul din rândul curent și ultima citire numerică anterioară a aceluiași contor, inclusiv din anul precedent. Celulele goale și `x` sunt ignorate. Dacă nu există o citire precedentă, sau dacă valoarea a scăzut (posibil contor schimbat), consumul apare ca `—`. Valorile de consum sunt incluse și în exportul CSV al registrului. În EtherCalc se salvează în continuare citirile sursă, nu valori calculate duplicate.


## Vizualizare mobilă (nou)

Pe ecrane de maximum 680px, registrul se deschide în fișe lunare extensibile, cu indexuri, consum calculat și facturi. Câmpurile se salvează prin aceeași funcție ca celulele Excel. Comutatorul „Fișe lunare / Tabel Excel” păstrează preferința pe dispozitiv. Pe desktop rămâne registrul Excel complet.

## Export Excel real (versiunea actuală)

- **Export Excel (.xlsx)** descarcă registrul anului selectat, cu exact aceeași ordine a coloanelor ca în interfață, inclusiv câte un **Consum** după fiecare contor, valorile `x` și celulele goale. Fișierul este un Excel real, cu antet colorat, filtre, coloane dimensionate și primul rând/coloana Data înghețate. Nu are nevoie de internet și nu folosește un serviciu extern pentru conversie.
- Exportul Excel se poate accesa din butonul principal, din tabel (desktop) și din Setări (inclusiv mobil). Exportă datele salvate **acum în aplicație**, inclusiv ultima celulă editată; exportul nu descarcă automat date noi de pe server.
- **CSV tabel** reproduce aceleași valori, dar fără culori, lățimi sau formatare și poate fi deschis în Excel.
- **Backup CSV (pentru reimport)** păstrează formatul intern cu JSON din `notes`, util pentru restaurarea datelor prin Import CSV. Nu trebuie confundat cu exportul Excel pentru citire.
- `xlsx-export.js` trebuie publicat în același director cu `index.html`, `app.js`, etc.
