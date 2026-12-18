<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> De Duitse README is leidend. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Je gaskosten in één oogopslag, rechtstreeks in Home Assistant.**

Volg verbruik en budget en schat de kosten voor de maand en het kalenderjaar.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Inhoud

- [Functies](#funktionen)
- [Installatie](#installation)
- [Dashboard](#dashboard)
- [Kostenberekening](#kostenberechnung)
- [Talen en valuta’s](#sprachen-und-währungen)
- [Probleemoplossing](#fehlerbehebung)
- [Updates en ondersteuning](#aktualisierungen-und-support)
- [Licentie](#lizenz)

<a name="funktionen"></a>

## Functies

| Kostendetails | Functies |
| --- | --- |
| Gaskosten vandaag | Dagkosten, maandtotalen en maximaal twaalf maanden historie. |
| Maandelijks gasbudget | Maandelijks voorschot of eigen budget met restbedrag en kleurindicator. |
| Vaste kosten | Vaste kosten per dag, maand of jaar en geregistreerde kosten uit Energie. |
| Kostenprognose | Maand- en jaarprognose met resterend budget of overschrijding. |
| Afrekenperiode | Geschatte afrekenkosten · Geschatte terugbetaling / Geschatte bijbetaling · Aanbevolen maandbedrag |
| Dashboard | Grafische editor, lichte en donkere thema’s en mobiel ontwerp. |
| Talen en valuta’s | 42 taalcodes en onafhankelijke valuta. |

<a name="installation"></a>

## Installatie

### Vereisten

Configureer gasverbruik en gaskosten in het Energie-dashboard. Geen extra helpers of configuratie in Apparaten en diensten nodig.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Via Marketplace

Open Instellingen → Marketplace, zoek Gaskosten Manager, installeer en vernieuw de browser met Ctrl+F5.

### Aangepaste repository

Als het project niet verschijnt, kies Instellingen → Marketplace → Via link toevoegen of aangepaste HACS-repositories. Selecteer Dashboard.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Handmatige installatie

Download [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) en sla het op in `/config/www/gaskosten-manager/gaskosten-manager.js`. Herstart Home Assistant als www nieuw is. Voeg in Instellingen → Dashboards → Bronnen `/local/gaskosten-manager/gaskosten-manager.js` als JavaScript-module toe en vernieuw. Combineer geen handmatige en Marketplace-installatie.

<a name="dashboard"></a>

## Dashboard

Bewerk een dashboard, voeg Gaskosten Manager toe en sla op. Stel voorschot of maandbudget, vaste kosten, periode en valuta in. De indicator is groen onder 80%, oranje vanaf 80% en rood bij overschrijding.

### Voorbeeld

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Voorbeeld" width="420"></p>

### Gaskosten Manager

De maandprognose gebruikt de gemiddelde verbruikskosten van voltooide dagen (minstens drie volledige dagen), maal het aantal dagen in de maand, plus de vaste kosten. De jaarprognose telt geregistreerde eerdere maanden op en schat de resterende maanden met dit gemiddelde en hun vaste kosten. Het jaarbudget is twaalf maandbudgetten. Ontbrekende gegevens worden niet verzonnen; weer, stookseizoen en tarieven kunnen kosten veranderen.

Optioneel: stel de begindatum van de afrekenperiode in de editor in (`billing_start`, formaat `YYYY-MM-DD`). De periode wordt elke twaalf maanden herhaald; 29 februari wordt 28 februari in niet-schrikkeljaren. De afrekenprognose staat onder Kostenprognose. In de voorschotmodus toont deze de geschatte terug- of bijbetaling en het aanbevolen maandbedrag (een twaalfde van de geraamde kosten, naar boven afgerond op de kleinste valuta-eenheid). In budgetmodus worden alleen de geraamde kosten getoond. Zonder datum verandert de weergave niet.

Geen prognose: minimaal drie voltooide dagen en volledige kostenstatistieken vanaf het begin van de afrekenperiode zijn vereist. Lineaire schatting op basis van voltooide dagen; vaste kosten naar rato. De voorschotmodus gaat uit van twaalf huidige maandbedragen, niet van werkelijke betalingen.

<details>
<summary>Optionele YAML-voorbeelden</summary>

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

Periode vaste kosten: `day`, `month` of `year`. Budgettype: `payment` of `budget`. Een lege valuta gebruikt Home Assistant. `kostensensor` kan een aangepaste kostenstatistiek aanwijzen. Bestaande configuraties blijven compatibel.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Kostenberekening

| Kostendetails | EUR |
| --- | ---: |
| Maandelijks voorschot | € 120,00 |
| Vaste maandkosten | € 12,50 |
| Verbruiksbudget | € 107,50 |
| Verbruikskosten | € 30,00 |
| Totale maandkosten | **€ 42,50** |
| over | **€ 77,50** |
| Budgetgebruik | 27,91 % |

Totaal = geregistreerde verbruikskosten plus vaste kosten; tel deze niet dubbel. Verbruiksbudget = maandbudget min vaste kosten. Dagelijkse vaste kosten maal kalenderdagen, jaarlijkse gedeeld door twaalf. Een volumemeter in m³ en tarief per kWh kunnen omrekening via calorische waarde en correctiefactor vereisen. Statistieken worden circa elke vijf minuten bijgewerkt en kunnen vertraagd zijn.

<a name="sprachen-und-währungen"></a>

## Talen en valuta’s

Kaart en editor volgen de taal van Home Assistant (42 codes, inclusief 24 officiële EU-talen). Engels als terugval. Valuta moet overeenkomen met de opgeslagen kosten; geen omrekening. Niet alle vertalingen zijn door moedertaalsprekers nagekeken.

<details>
<summary>42 · Talen en valuta’s</summary>

Belarussisch (`be`), Bulgaars (`bg`), Bosnisch (`bs`), Catalaans (`ca`), Tsjechisch (`cs`), Welsh (`cy`), Deens (`da`), Duits (`de`), Grieks (`el`), Engels (`en`), Spaans (`es`), Estisch (`et`), Baskisch (`eu`), Fins (`fi`), Frans (`fr`), Iers (`ga`), Galicisch (`gl`), Kroatisch (`hr`), Hongaars (`hu`), IJslands (`is`), Italiaans (`it`), Luxemburgs (`lb`), Litouws (`lt`), Lets (`lv`), Macedonisch (`mk`), Maltees (`mt`), Noors - Bokmål (`nb`), Nederlands (`nl`), Noors - Nynorsk (`nn`), Noors (`no`), Pools (`pl`), Portugees (`pt`), Roemeens (`ro`), Russisch (`ru`), Slowaaks (`sk`), Sloveens (`sl`), Albanees (`sq`), Servisch (`sr`), Servisch (Latijns) (`sr-latn`), Zweeds (`sv`), Turks (`tr`), Oekraïens (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Probleemoplossing

- Functie ontbreekt: controleer versie en vernieuw browser.
- Geen kosten: controleer gas in Energie.
- Geen maandprognose: controleer drie volledige dagen.
- Geen jaarprognose: controleer eerdere maanden.
- Onjuiste kosten: controleer valuta, tarief, eenheid en vaste kosten.

<a name="aktualisierungen-und-support"></a>

## Updates en ondersteuning

Updates staan bij Instellingen → Updates. Vervang bij handmatige installatie het JavaScript-bestand.

- [Updates en ondersteuning](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licentie

Onafhankelijk communityproject onder MIT-licentie, zonder extra kaartbibliotheken of clouddiensten, niet verbonden aan Home Assistant.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
