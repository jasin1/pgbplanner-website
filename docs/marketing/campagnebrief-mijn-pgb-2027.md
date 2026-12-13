# Campagnebrief "Mijn pgb in 2027"

Status: concept (13 december 2026), niveau 0. Niets is gepubliceerd of verstuurd.
Notion: V1 → Marketing → Campagnebrief Mijn pgb in 2027 (ID 2191).
Evaluatie: 21 maart 2027 (taak 2194). Seizoensbeslissing: 28 februari 2027 (taak 2266).

## 1. In het kort

| Wat | Keuze |
|---|---|
| Doel | Betalende klanten winnen en leren welke ingang blijvers oplevert |
| Aanbod | 45 dagen gratis via de campagnelink, persoonlijke hulp bij inrichten, geen korting |
| Campagnelink live | Maandag 28 december, na Drip v2 stap 1 |
| Campagnenaam (UTM) | `2026-12-mijn-pgb-2027` |
| Ingang probleem | "Past mijn zorg in mijn budget 2027?" |
| Ingang ambitie | "Begin 2027 met overzicht" |
| Hoofdkanaal | De twee WLZ-groepen op Facebook, daarnaast eigen Facebookpagina, LinkedIn-pagina, Kit-lijst en de website |
| Hoofdmaat | Per ingang: hoeveel trials blijven, niet alleen hoeveel er binnenkomen |

## 2. Wat de recente cijfers zeggen

- Artikelposts 6 t/m 13 december (taak 2252): alleen de twee WLZ-groepen brachten bezoekers en aanmeldingen. "WLZ aanvragen en PGB Budgets" gaf 3,8 aankomsten op /registreer per 100 bezoekers, "WLZ - Wet Langdurige Zorg" 2,3. De andere groepen gaven 0 of 1 bezoeker. Gevolg voor deze brief: de campagneposts gaan naar die twee groepen; de andere groepen sla ik over, tenzij Jasin anders kiest (open beslissing 6).
- De route artikel → productpagina → /registreer werkt en de UTM-waarden komen mee tot /registreer (getest 6 december). `src/lib/analytics.ts` zet de eerste UTM-waarden op alle aanmeldknoppen van de site. Daarom linken de posts naar een pagina op pgbplanner.nl, niet direct naar de app.
- De enquête staat sinds 11 december in 7 groepen. Antwoorden komen nog binnen. Voor 27 december lees ik de antwoorden op woorden die budgethouders zelf gebruiken en pas ik de posts daarop aan.
- De Vooruitblik rekent sinds 12 december het volgende jaar goed (vanaf 1 januari). De demo-video kan 2027 dus laten zien.

## 3. Boodschap per ingang

### Probleem: "Past mijn zorg in mijn budget 2027?"

- Voor wie: budgethouders die hun beschikking 2027 net hebben of verwachten, en twijfelen of hun uren en tarieven erin passen.
- Kern: je ziet in een paar minuten of je zorg van 2027 in je budget past, per zorgverlener, met werkgeverslasten erbij.
- Bewijs: de rekenhulp (taak 2260) of het rekenvoorbeeld op /pgb-administratie-software.
- Toon: rustig, rekenend, geen dreiging. Niet "je komt tekort", wel "je weet waar je staat".
- Kernzin: "Ik wilde in januari al weten of mijn zorg in mijn budget past, niet pas in oktober."
- Landingspagina: de rekenhulp zodra die live staat; anders het artikel "Beschikking 2027: past je jaar erin?".

### Ambitie: "Begin 2027 met overzicht"

- Voor wie: budgethouders die 2026 met losse lijstjes en Excel deden en het nieuwe jaar rustiger willen beginnen.
- Kern: zet je jaar één keer klaar (budget, zorgverleners, tarieven) en zie elke maand waar je staat.
- Bewijs: de demo-video van 45 seconden en de Vooruitblik voor 2027.
- Toon: uitnodigend, praktisch. Een goed voornemen dat je in een avond regelt.
- Kernzin: "Ik zet mijn pgb-jaar nu één keer klaar, dan hoef ik er in maart niet meer over na te denken."
- Landingspagina: /pgb-administratie-software.

## 4. Publicaties

| Datum | Wat | Ingang | Kanaal | Landingspagina | Wie |
|---|---|---|---|---|---|
| ma 28 dec | Campagnelink en aanbod live op de website | beide | Website (CTA's, productpagina, FAQ) | n.v.t. | Claude Code bouwt, Jasin zet live |
| di 29 dec | Mantelzorgerpost vanuit eigen ervaring | probleem | WLZ aanvragen en PGB Budgets, WLZ - Wet Langdurige Zorg | Rekenhulp (of artikel beschikking 2027) | Jasin |
| di 5 jan | Hoofdpost met demo-video | ambitie | Beide WLZ-groepen | /pgb-administratie-software | Jasin |
| wo 6 jan | Hoofdpost delen | ambitie | Facebookpagina PGB Planner, LinkedIn-pagina | /pgb-administratie-software | Jasin |
| do 7 jan | Reactivatiemail oud-trials, samen met "Reactivatie 12 eerdere trials" | ambitie | E-mail | /opnieuw-starten in de app | Jasin (niveau 3) |
| vr 8 jan | Januarimail aan de Kit-lijst, met rekenhulp en aanbod | beide, aparte links | E-mail (Kit) | Rekenhulp en /pgb-administratie-software | Jasin |
| wo 27 jan | Post rond de eerste maand van 2027 | probleem (open beslissing 4) | Beide WLZ-groepen | Rekenhulp of /pgb-administratie-software | Jasin |
| za 31 jan | Laatste dag aanbod (open beslissing 2) | | | | |
| ma 1 feb | Aanbod van de website halen, terug naar 21 dagen | | Website | | Claude Code bouwt, Jasin zet live |

Voorwaarden voor 28 december:
- Drip v2 stap 1 live (taak 2259, gepland di 22 december). Zonder stap 1 geen campagnelink: wie 45 dagen krijgt, kreeg anders pas op dag 24 de welkomstmail.
- Herkomst (UTM) opslaan bij aanmelding (taak 2261, 22 december). Zonder dit kan ik trials niet per ingang tellen.
- Werkwijze nieuwe trials begeleiden staat (taak 2262, 23 december). Het aanbod belooft persoonlijke hulp.

### Opzet mantelzorgerpost (di 29 dec, probleem)

Het verhaal komt van Jasin zelf; ik verzin geen ervaring. Opbouw:
1. Een eigen moment: de beschikking voor het nieuwe jaar binnen, en de vraag of de zorg erin past.
2. Wat ik toen deed (rekenen, lijstjes) en wat ik eruit leerde.
3. "Ik heb er een rekenhulp voor gemaakt. Gratis, zonder account." Link met UTM.
4. Eén zin over het aanbod: "Wil je het hele jaar bijhouden, dan kun je PGB Planner tot en met 31 januari 45 dagen gratis proberen. Ik help je persoonlijk met inrichten."
5. Een vraag aan de groep: "Hoe reken jij uit of je uitkomt?"

### Concept hoofdpost (di 5 jan, ambitie)

> Ik heb mijn pgb-jaar 2027 deze week klaargezet. Budget uit de beschikking erin, mijn zorgverleners met hun tarieven en uren, en klaar. Nu zie ik elke maand wat er al uitgegeven is en wat er nog over is, en in de Vooruitblik zie ik of mijn plannen voor de rest van het jaar passen.
>
> In de video zie je in 45 seconden hoe dat gaat.
>
> Wil je 2027 ook zo beginnen? Tot en met 31 januari kun je PGB Planner 45 dagen gratis proberen, zonder betaalgegevens. Ik help je persoonlijk met het inrichten, als je dat wilt.
>
> [link]

### Concept post eind januari (wo 27 jan, probleem)

> De eerste maand van 2027 zit erop. Voor mij het moment om te kijken: klopt wat ik heb uitgegeven met wat ik had gepland, en past de rest van het jaar nog?
>
> Ik reken dat in een paar minuten uit. Wil je dat ook, dan staat de rekenhulp hier: [link]
>
> Wil je het hele jaar bijhouden: tot en met zaterdag kun je PGB Planner nog 45 dagen gratis proberen.

## 5. Teksten aanbod (website)

Bestaande CTA's linken naar `https://app.pgbplanner.nl/registreer`. Van 28 december tot en met 31 januari linken ze naar de campagnelink. Hoe die link eruitziet, bepaalt Drip v2 stap 1 (open beslissing 1).

| Plek | Nu | Tijdens de campagne |
|---|---|---|
| Knop header, hero homepage, secties | Probeer 21 dagen gratis | Probeer 45 dagen gratis |
| Regel onder de knop (homepage en productpagina) | geen | Tot en met 31 januari: 45 dagen gratis, en ik help je persoonlijk met inrichten. |
| Hero productpagina, regel boven de knop | Zet je jaar 2027 nu al klaar, met je zorgverleners en het budget uit je beschikking. | Blijft staan |
| FAQ "Kan ik PGB Planner gratis uitproberen?" | 21 dagen gratis uitproberen | Tot en met 31 januari kun je PGB Planner 45 dagen gratis uitproberen. Je hoeft geen betaalgegevens in te vullen en zit nergens aan vast. Wil je hulp bij het inrichten, dan help ik je persoonlijk. Daarna betaal je €20 per maand inclusief btw. |
| FAQ "Wat kost PGB Planner?" | Na de proefperiode van 21 dagen | Na de proefperiode kost PGB Planner €20 per maand, inclusief btw. Je kunt op elk moment opzeggen. |
| Sticky blog-CTA (`src/content/cta/sticky.md`) | huidige tekst | Zelfde aanbodregel als onder de knop |

Na 31 januari gaan alle teksten terug naar 21 dagen (taak op 1 februari).

## 6. Reactivatiemail oud-trials (concept)

Afspraken: één mail, samen met "Reactivatie 12 eerdere trials" (taak 2216). Pas versturen als Drip v2 stap 1 en de urenregistratie-fixes live zijn. Via Kit, met Kits afmeldlink, alleen aan wie in Kit staat met toestemming. De duur van de herstart is nog open (open beslissing 5).

Onderwerp: Nieuw jaar, en PGB Planner is verder

> Hoi {voornaam},
>
> Je hebt PGB Planner eerder uitgeprobeerd. Sindsdien heb ik veel verbeterd, vooral aan het invoeren van uren, en de Vooruitblik rekent nu ook 2027 door.
>
> Omdat er een nieuw budgetjaar begint, kun je één keer opnieuw starten, met 45 dagen om rustig je jaar klaar te zetten. Je oude gegevens staan er nog. Wil je hulp bij het inrichten, antwoord dan op deze mail; dan help ik je persoonlijk.
>
> Opnieuw starten: [link naar /opnieuw-starten met UTM]
>
> En als je wilt: wat hield je de vorige keer tegen? Eén zin is genoeg, ik lees alles zelf.
>
> Jasin

Als Jasin voor 21 dagen kiest: "met 45 dagen" wordt "met 21 dagen".

## 7. UTM-links

Volgens `docs/marketing/utm-conventions.md`. Campagne `2026-12-mijn-pgb-2027`. `utm_content` = `<ingang>-<moment>-<plek>`, zodat ik per ingang kan optellen op het eerste woord. Groepsnamen zoals in de artikelpost van december.

Basis-URL's:
- Rekenhulp: `https://www.pgbplanner.nl/<rekenhulp-url>/` (URL volgt uit taak 2260; tot dan het artikel)
- Artikel: `https://www.pgbplanner.nl/blog/toekenningsbeschikking-pgb-2027/`
- Productpagina: `https://www.pgbplanner.nl/pgb-administratie-software/`

| Moment | Plek | utm_source | utm_medium | utm_content | Volledige link |
|---|---|---|---|---|---|
| 29 dec | WLZ aanvragen en PGB Budgets | facebook | social | probleem-kerst-wlz-aanvragen-pgb-budgets | `https://www.pgbplanner.nl/blog/toekenningsbeschikking-pgb-2027/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-mijn-pgb-2027&utm_content=probleem-kerst-wlz-aanvragen-pgb-budgets` |
| 29 dec | WLZ - Wet Langdurige Zorg | facebook | social | probleem-kerst-wlz-wet-langdurige-zorg | `https://www.pgbplanner.nl/blog/toekenningsbeschikking-pgb-2027/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-mijn-pgb-2027&utm_content=probleem-kerst-wlz-wet-langdurige-zorg` |
| 5 jan | WLZ aanvragen en PGB Budgets | facebook | social | ambitie-demo-wlz-aanvragen-pgb-budgets | `https://www.pgbplanner.nl/pgb-administratie-software/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-mijn-pgb-2027&utm_content=ambitie-demo-wlz-aanvragen-pgb-budgets` |
| 5 jan | WLZ - Wet Langdurige Zorg | facebook | social | ambitie-demo-wlz-wet-langdurige-zorg | `https://www.pgbplanner.nl/pgb-administratie-software/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-mijn-pgb-2027&utm_content=ambitie-demo-wlz-wet-langdurige-zorg` |
| 6 jan | Facebookpagina PGB Planner | facebook | social | ambitie-demo-pgb-planner-page | `https://www.pgbplanner.nl/pgb-administratie-software/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-mijn-pgb-2027&utm_content=ambitie-demo-pgb-planner-page` |
| 6 jan | LinkedIn-pagina | linkedin | social | ambitie-demo-linkedin-page | `https://www.pgbplanner.nl/pgb-administratie-software/?utm_source=linkedin&utm_medium=social&utm_campaign=2026-12-mijn-pgb-2027&utm_content=ambitie-demo-linkedin-page` |
| 7 jan | Reactivatiemail | email | email | reactivatie-oud-trials | `https://app.pgbplanner.nl/opnieuw-starten?utm_source=email&utm_medium=email&utm_campaign=2026-12-mijn-pgb-2027&utm_content=reactivatie-oud-trials` |
| 8 jan | Kit-lijst, link rekenhulp | email | email | probleem-januari-kit-lijst | Rekenhulp-URL + `?utm_source=email&utm_medium=email&utm_campaign=2026-12-mijn-pgb-2027&utm_content=probleem-januari-kit-lijst` |
| 8 jan | Kit-lijst, link productpagina | email | email | ambitie-januari-kit-lijst | `https://www.pgbplanner.nl/pgb-administratie-software/?utm_source=email&utm_medium=email&utm_campaign=2026-12-mijn-pgb-2027&utm_content=ambitie-januari-kit-lijst` |
| 27 jan | WLZ aanvragen en PGB Budgets | facebook | social | probleem-declaratie-wlz-aanvragen-pgb-budgets | Rekenhulp-URL + `?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-mijn-pgb-2027&utm_content=probleem-declaratie-wlz-aanvragen-pgb-budgets` |
| 27 jan | WLZ - Wet Langdurige Zorg | facebook | social | probleem-declaratie-wlz-wet-langdurige-zorg | Rekenhulp-URL + `?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-mijn-pgb-2027&utm_content=probleem-declaratie-wlz-wet-langdurige-zorg` |

Staat de rekenhulp op 29 december live, dan vervangt de rekenhulp-URL het artikel in de eerste twee regels. De `utm_content` blijft gelijk. Eigen testbezoeken met `utm_content=test-mijn-pgb-2027`; die tel ik niet mee. Elke link één keer openen in een incognitovenster voor plaatsing (werkwijze utm-conventions).

Website-bezoekers zonder campagnelink (Google, direct) die via de site-CTA's starten, krijgen ook 45 dagen. In de scorecard tellen ze als bron "website".

## 8. Scorecard

Bron per trial: de UTM-waarden die bij de aanmelding in Supabase staan (taak 2261). Interne accounts en testaccounts tellen niet mee. Tussenstand in de weekreview; eindstand op 21 maart.

| Maat | Definitie | Bron | Per |
|---|---|---|---|
| Aankomsten op /registreer | Bezoekers die op een aanmeldknop klikken | PostHog website | utm_content |
| Echte nieuwe trials | Nieuwe accounts van 28 dec t/m 31 jan, segment customer, geen intern of test, geen eerder account | Supabase | ingang, utm_content |
| Gereactiveerde oud-trials | Eerdere trials die via /opnieuw-starten opnieuw begonnen. Apart van nieuwe trials | Supabase | reactivatiemail of anders |
| Activatie | Binnen 7 dagen minstens één dienst, of een zorgverlener met een vast maandbedrag (definitie Drip v2) | Supabase | ingang |
| Terugkeer | Ingelogd en iets gedaan in dag 8 t/m 14, dag 15 t/m 30 en de laatste week van de proef | Supabase of PostHog app | ingang |
| Blijvers | Actief in de laatste week van de proef, of betaald | Supabase | ingang (hoofdmaat) |
| Herkomst | utm_source, utm_medium, utm_content van het account | Supabase | trial |
| Persoonlijke hulp aangeboden | Trials die de persoonlijke mail kregen (taak 2262) | Notitie per trial | ingang |
| Persoonlijke hulp gebruikt | Trials die reageerden en geholpen zijn (belletje of mail) | Notitie per trial | ingang |
| Nieuwe betalers | Eerste betaling van een campagnetrial of gereactiveerde oud-trial | Supabase (Mollie) | ingang |

Beslisregels voor 21 maart staan in taak 2194 en worden hier niet herhaald.

## 9. Open beslissingen voor Jasin

1. Wie krijgt 45 dagen? Advies: elke aanmelding via een aanmeldknop op de website tussen 28 december en 31 januari, via één vaste campagnelink die Drip v2 stap 1 bouwt. Eén regel, en het aanbod op de site klopt dan voor iedereen.
2. Tot wanneer geldt het aanbod? Advies: tot en met zaterdag 31 januari. Wie dan start, loopt tot 17 maart; dat past bij de evaluatie op 21 maart.
3. Mantelzorgerpost en lancering van de rekenhulp (taak 2263, 29 december) samen in één post per groep? Advies: ja, één post. Twee posts in dezelfde groep binnen een paar dagen werkt tegen me.
4. Post eind januari: ingang probleem of ambitie? Advies: probleem, omdat "past de rest van het jaar nog" bij dat moment hoort.
5. Oud-trials: 21 of 45 dagen bij opnieuw starten? Advies: 45 dagen, gelijk aan het campagneaanbod, zodat de mail één boodschap heeft. Dit raakt de app (/opnieuw-starten) en hoort dan bij Drip v2 stap 1.
6. Alleen de twee WLZ-groepen, of ook de andere groepen? Advies: alleen de twee WLZ-groepen plus de eigen pagina's. De andere groepen gaven in december 0 of 1 bezoeker.
7. Januarimail aan de Kit-lijst onderdeel van de campagne (8 januari)? Advies: ja, met aparte links per ingang.
