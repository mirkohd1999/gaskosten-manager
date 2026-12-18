<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Den tyska README-filen är originalet. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Dina gaskostnader på ett ställe, direkt i Home Assistant.**

Följ förbrukning och budget och uppskatta månadens och kalenderårets kostnader.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Innehåll

- [Funktioner](#funktionen)
- [Installation](#installation)
- [Dashboard](#dashboard)
- [Kostnadsberäkning](#kostenberechnung)
- [Språk och valutor](#sprachen-und-währungen)
- [Felsökning](#fehlerbehebung)
- [Uppdateringar och support](#aktualisierungen-und-support)
- [Licens](#lizenz)

<a name="funktionen"></a>

## Funktioner

| Kostnadsdetaljer | Funktioner |
| --- | --- |
| Gaskostnader idag | Dagens kostnader, månadstotaler och historik upp till tolv månader. |
| Månadsbudget för gas | Månadsbetalning eller egen budget med återstående belopp och färgindikator. |
| Fast avgift | Fast avgift per dag, månad eller år och registrerade kostnader från Energi. |
| Kostnadsprognos | Månads- och årsprognos med återstående budget eller överskridande. |
| Avräkningsperiod | Beräknad kostnad för perioden · Beräknad återbetalning / Beräknad tilläggsbetalning · Rekommenderad månadsbetalning |
| Dashboard | Grafisk redigerare, ljusa och mörka teman, mobilvy. |
| Språk och valutor | 42 språkkoder och oberoende valutaval. |

<a name="installation"></a>

## Installation

### Krav

Konfigurera gasförbrukning och gaskostnader i energipanelen. Inga extra hjälpare eller inställningar under Enheter och tjänster behövs.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Via Marketplace

Öppna Inställningar → Marketplace, sök Gaskosten Manager, installera och uppdatera webbläsaren med Ctrl+F5.

### Anpassat förråd

Om projektet inte syns, använd Inställningar → Marketplace → Lägg till via länk eller anpassade HACS-förråd. Välj Dashboard.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Manuell installation

Hämta [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) och spara i `/config/www/gaskosten-manager/gaskosten-manager.js`. Starta om Home Assistant om www nyss skapats. Lägg till `/local/gaskosten-manager/gaskosten-manager.js` som JavaScript-modul under Inställningar → Dashboards → Resurser och uppdatera. Blanda inte manuell installation och Marketplace.

<a name="dashboard"></a>

## Dashboard

Redigera en dashboard, lägg till Gaskosten Manager och spara. Ställ in månadsbetalning eller budget, fast avgift, period och valuta. Indikatorn är grön under 80 %, orange från 80 % och röd när budgeten överskrids.

### Förhandsvisning

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Förhandsvisning" width="420"></p>

### Gaskosten Manager

Månadsprognosen använder genomsnittet av förbrukningskostnader för avslutade dagar (minst tre hela dagar), multiplicerat med månadens dagar, plus fast avgift. Årsprognosen summerar tidigare registrerade månader och uppskattar återstående med samma genomsnitt och avgifter. Årsbudgeten är tolv månadsbudgetar. Saknade data ersätts inte; väder, uppvärmningssäsong och taxor påverkar kostnaderna.

Ange valfritt startdatum för avräkning i redigeraren (`billing_start`, format `YYYY-MM-DD`). Perioden upprepas var tolfte månad; 29 februari blir 28 februari under år som inte är skottår. Avräkningsprognosen visas under kostnadsprognosen. Betalningsläget visar beräknad åter- eller tilläggsbetalning och rekommenderad månadsbetalning (en tolftedel av beräknade kostnader, avrundad uppåt till minsta valutaenhet). Budgetläget visar endast beräknade kostnader. Utan datum ändras inte vyn.

Ingen prognos: minst tre avslutade dagar och fullständig kostnadsstatistik från periodens början krävs. Linjär uppskattning från avslutade dagar; fast avgift proportionellt. Betalningsläget antar tolv aktuella månadsbetalningar, inte faktiska betalningar.

<details>
<summary>Valfria YAML-exempel</summary>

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

Period för fast avgift: `day`, `month` eller `year`. Budgettyp: `payment` eller `budget`. Tom valuta använder Home Assistants valuta. `kostensensor` kan ange egen kostnadsstatistik. Befintliga konfigurationer är kompatibla.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Kostnadsberäkning

| Kostnadsdetaljer | EUR |
| --- | ---: |
| Månadsbetalning | 120,00 € |
| Fast månadsavgift | 12,50 € |
| Förbrukningsbudget | 107,50 € |
| Förbrukningskostnad | 30,00 € |
| Totala månadskostnader | **42,50 €** |
| kvar | **77,50 €** |
| Budgetanvändning | 27,91 % |

Total kostnad är registrerad förbrukningskostnad plus fast avgift; räkna inte avgiften dubbelt. Förbrukningsbudget = månadsbudget minus fast avgift. Daglig avgift multipliceras med kalenderdagar, årlig delas med tolv. Mätare i m³ och taxa per kWh kan kräva omräkning med värmevärde och omräkningsfaktor. Statistik uppdateras ungefär var femte minut och kan vara fördröjd.

<a name="sprachen-und-währungen"></a>

## Språk och valutor

Kort och redigerare följer Home Assistants språk (42 koder inklusive alla 24 officiella EU-språk). Engelska som reservspråk. Valutan ska matcha registrerade kostnader; ingen omräkning. Alla översättningar är inte granskade av modersmålstalare.

<details>
<summary>42 · Språk och valutor</summary>

belarusiska (`be`), bulgariska (`bg`), bosniska (`bs`), katalanska (`ca`), tjeckiska (`cs`), walesiska (`cy`), danska (`da`), tyska (`de`), grekiska (`el`), engelska (`en`), spanska (`es`), estniska (`et`), baskiska (`eu`), finska (`fi`), franska (`fr`), iriska (`ga`), galiciska (`gl`), kroatiska (`hr`), ungerska (`hu`), isländska (`is`), italienska (`it`), luxemburgiska (`lb`), litauiska (`lt`), lettiska (`lv`), makedonska (`mk`), maltesiska (`mt`), norskt bokmål (`nb`), nederländska (`nl`), nynorska (`nn`), norska (`no`), polska (`pl`), portugisiska (`pt`), rumänska (`ro`), ryska (`ru`), slovakiska (`sk`), slovenska (`sl`), albanska (`sq`), serbiska (`sr`), serbiska (latinska) (`sr-latn`), svenska (`sv`), turkiska (`tr`), ukrainska (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Felsökning

- Funktion saknas: kontrollera version och uppdatera webbläsaren.
- Inga kostnader: kontrollera gas i Energi.
- Ingen månadsprognos: kontrollera tre hela dagar.
- Ingen årsprognos: kontrollera tidigare månader.
- Fel kostnad: kontrollera valuta, taxa, enhet och fast avgift.

<a name="aktualisierungen-und-support"></a>

## Uppdateringar och support

Uppdateringar finns under Inställningar → Uppdateringar. Vid manuell installation ersätt JavaScript-filen.

- [Uppdateringar och support](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licens

Oberoende gemenskapsprojekt med MIT-licens, utan extra kortbibliotek eller molntjänster, inte knutet till Home Assistant.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
