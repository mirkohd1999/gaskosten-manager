<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Den tyske README er den gældende version. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Dine gasudgifter på ét sted, direkte i Home Assistant.**

Følg forbrug og budget, og anslå omkostninger for måneden og kalenderåret.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Indhold

- [Funktioner](#funktionen)
- [Installation](#installation)
- [Dashboard](#dashboard)
- [Omkostningsberegning](#kostenberechnung)
- [Sprog og valutaer](#sprachen-und-währungen)
- [Fejlfinding](#fehlerbehebung)
- [Opdateringer og support](#aktualisierungen-und-support)
- [Licens](#lizenz)

<a name="funktionen"></a>

## Funktioner

| Omkostningsdetaljer | Funktioner |
| --- | --- |
| Gasudgifter i dag | Dagens omkostninger, månedstotaler og op til tolv måneders historik. |
| Månedligt gasbudget | Månedlig aconto eller eget budget med restbeløb og farveindikator. |
| Fast afgift | Fast afgift pr. dag, måned eller år og registrerede omkostninger fra Energi. |
| Omkostningsprognose | Måneds- og årsprognoser med resterende budget eller overskridelse. |
| Afregningsperiode | Anslåede afregningsomkostninger · Anslået tilbagebetaling / Anslået efterbetaling · Anbefalet månedligt acontobeløb |
| Dashboard | Grafisk editor, lyst og mørkt tema og mobilvisning. |
| Sprog og valutaer | 42 sprogkoder og selvstændigt valutavalg. |

<a name="installation"></a>

## Installation

### Krav

Konfigurer gasforbrug og gasomkostninger i Energi-dashboardet. Ingen ekstra hjælpere eller opsætning under Enheder og tjenester er nødvendige.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Via Marketplace

Åbn Indstillinger → Marketplace, søg efter Gaskosten Manager, installer og opdater browseren med Ctrl+F5.

### Brugertilpasset repository

Hvis projektet ikke vises, brug Indstillinger → Marketplace → Tilføj via link eller brugerdefinerede HACS-repositories. Vælg Dashboard.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Manuel installation

Hent [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) og gem den i `/config/www/gaskosten-manager/gaskosten-manager.js`. Genstart Home Assistant hvis www netop er oprettet. Tilføj `/local/gaskosten-manager/gaskosten-manager.js` som JavaScript-modul under Indstillinger → Dashboards → Ressourcer, og opdater. Kombiner ikke manuel installation og Marketplace.

<a name="dashboard"></a>

## Dashboard

Rediger et dashboard, tilføj Gaskosten Manager og gem. Indstil aconto eller månedsbudget, fast afgift, periode og valuta. Indikatoren er grøn under 80 %, orange fra 80 % og rød ved overskridelse.

### Forhåndsvisning

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Forhåndsvisning" width="420"></p>

### Gaskosten Manager

Månedsprognosen bruger gennemsnittet af forbrugsomkostninger for afsluttede dage (mindst tre hele dage), ganget med månedens dage, plus fast afgift. Årsprognosen summerer registrerede forudgående måneder og estimerer de resterende med samme gennemsnit og afgifter. Årsbudgettet er tolv månedsbudgetter. Manglende data erstattes ikke; vejr, fyringssæson og tariffer kan ændre udgifterne.

Angiv eventuelt startdatoen for afregning i editoren (`billing_start`, format `YYYY-MM-DD`). Perioden gentages hver tolvte måned; 29. februar bliver 28. februar i ikke-skudår. Afregningsprognosen findes under omkostningsprognosen. Acontotilstanden viser anslået tilbage- eller efterbetaling samt anbefalet månedlig betaling (en tolvtedel af de anslåede omkostninger, afrundet op til mindste valutaenhed). Budgettilstanden viser kun de anslåede omkostninger. Uden dato ændres visningen ikke.

Ingen prognose: mindst tre afsluttede dage og komplette omkostningsdata fra periodens begyndelse er nødvendige. Lineært skøn fra afsluttede dage; fast gebyr forholdsmæssigt. Acontotilstanden antager tolv aktuelle månedlige acontobeløb, ikke faktiske betalinger.

<details>
<summary>Valgfrie YAML-eksempler</summary>

```yaml
type: custom:gaskosten-manager
abschlag: 120
grundpreis: 12.50
grundpreis_zeitraum: month
budget_typ: payment
currency: EUR
show_forecast: true
# billing_start: "2026-07-14"
```

Periode for fast afgift: `day`, `month` eller `year`. Budgettype: `payment` eller `budget`. Tom valuta bruger Home Assistants valuta. `kostensensor` angiver en brugerdefineret omkostningsstatistik. Eksisterende konfigurationer virker fortsat.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Omkostningsberegning

| Omkostningsdetaljer | EUR |
| --- | ---: |
| Månedlig aconto | 120,00 € |
| Fast månedlig afgift | 12,50 € |
| Forbrugsbudget | 107,50 € |
| Forbrugsomkostninger | 30,00 € |
| Samlede månedlige omkostninger | **42,50 €** |
| tilbage | **77,50 €** |
| Budgetforbrug | 27,91 % |

Samlet pris er registrerede forbrugsomkostninger plus fast afgift; tæl ikke afgiften dobbelt. Forbrugsbudget = månedsbudget minus fast afgift. Daglig afgift ganges med kalenderdage, årlig deles med tolv. Ved måler i m³ og tarif pr. kWh kan omregning med brændværdi og faktor være nødvendig. Statistik opdateres cirka hvert femte minut og kan være forsinket.

<a name="sprachen-und-währungen"></a>

## Sprog og valutaer

Kort og editor følger Home Assistants sprog (42 koder inklusive alle 24 officielle EU-sprog). Engelsk som fallback. Valuta skal matche statistikken; ingen valutaomregning. Ikke alle oversættelser er korrekturlæst af modersmålstalere.

<details>
<summary>42 · Sprog og valutaer</summary>

belarusisk (`be`), bulgarsk (`bg`), bosnisk (`bs`), catalansk (`ca`), tjekkisk (`cs`), walisisk (`cy`), dansk (`da`), tysk (`de`), græsk (`el`), engelsk (`en`), spansk (`es`), estisk (`et`), baskisk (`eu`), finsk (`fi`), fransk (`fr`), irsk (`ga`), galicisk (`gl`), kroatisk (`hr`), ungarsk (`hu`), islandsk (`is`), italiensk (`it`), luxembourgsk (`lb`), litauisk (`lt`), lettisk (`lv`), makedonsk (`mk`), maltesisk (`mt`), bokmål (`nb`), nederlandsk (`nl`), nynorsk (`nn`), norsk (`no`), polsk (`pl`), portugisisk (`pt`), rumænsk (`ro`), russisk (`ru`), slovakisk (`sk`), slovensk (`sl`), albansk (`sq`), serbisk (`sr`), serbisk (latinsk) (`sr-latn`), svensk (`sv`), tyrkisk (`tr`), ukrainsk (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Fejlfinding

- Funktion mangler: tjek version og opdater browseren.
- Ingen omkostninger: tjek gas i Energi.
- Ingen månedsprognose: tjek tre hele dage.
- Ingen årsprognose: tjek tidligere måneder.
- Forkert pris: tjek valuta, tarif, enhed og fast afgift.

<a name="aktualisierungen-und-support"></a>

## Opdateringer og support

Opdateringer findes i Indstillinger → Opdateringer. Ved manuel installation erstattes JavaScript-filen.

- [Opdateringer og support](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licens

Uafhængigt fællesskabsprojekt under MIT-licens, uden ekstra kortbiblioteker eller cloudtjenester; ikke tilknyttet Home Assistant.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
