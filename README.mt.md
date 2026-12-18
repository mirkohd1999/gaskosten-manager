<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Ir-README bil-Ġermaniż huwa l-verżjoni ta’ referenza. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**L-ispejjeż tal-gass tiegħek f’daqqa t’għajn, direttament f’Home Assistant.**

Segwi l-konsum u l-baġit u stima l-ispejjeż tax-xahar u tas-sena kalendarja.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Werrej

- [Funzjonijiet](#funktionen)
- [Installazzjoni](#installation)
- [Dashboard](#dashboard)
- [Kalkolu tal-ispejjeż](#kostenberechnung)
- [Lingwi u muniti](#sprachen-und-währungen)
- [Soluzzjoni tal-problemi](#fehlerbehebung)
- [Aġġornamenti u appoġġ](#aktualisierungen-und-support)
- [Liċenzja](#lizenz)

<a name="funktionen"></a>

## Funzjonijiet

| Dettalji tal-ispejjeż | Funzjonijiet |
| --- | --- |
| Spejjeż tal-gass illum | Spejjeż ta’ kuljum, totali mensili u storja sa tnax-il xahar. |
| Baġit mensili tal-gass | Ħlas mensili jew baġit personalizzat b’bilanċ u indikatur bil-kulur. |
| Tariffa fissa | Tariffa fissa ta’ kuljum, mensili jew annwali u spejjeż irreġistrati fid-dashboard tal-Enerġija. |
| Tbassir tal-ispejjeż | Tbassir mensili u annwali bil-bilanċ jew qbiż tal-baġit. |
| Perjodu tal-kont | Spiża stmata tal-perjodu · Rifużjoni stmata / Ħlas addizzjonali stmat · Ħlas fix-xahar rakkomandat |
| Dashboard | Editur grafiku, temi ċari u skuri u wiri fuq il-mowbajl. |
| Lingwi u muniti | 42 kodiċi tal-lingwa u għażla indipendenti tal-munita. |

<a name="installation"></a>

## Installazzjoni

### Rekwiżiti

Ikkonfigura l-konsum u l-ispejjeż tal-gass fid-dashboard tal-Enerġija. M’hemmx bżonn ta’ għodod awżiljarji addizzjonali jew konfigurazzjoni f’Apparat u servizzi.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Permezz ta’ Marketplace

Iftaħ Settings → Marketplace, fittex Gaskosten Manager, installah u aġġorna l-browser bi Ctrl+F5.

### Repożitorju personalizzat

Jekk il-proġett ma jidhirx, uża Settings → Marketplace → Żid b’link jew repożitorji personalizzati HACS. Agħżel Dashboard.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Installazzjoni manwali

Niżżel [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) u ssejvjah f’`/config/www/gaskosten-manager/gaskosten-manager.js`. Erġa’ ibda Home Assistant jekk għadek kif ħloqt www. F’Settings → Dashboards → Resources żid `/local/gaskosten-manager/gaskosten-manager.js` bħala modulu JavaScript u aġġorna. Tħallatx installazzjoni manwali ma’ Marketplace.

<a name="dashboard"></a>

## Dashboard

Editja dashboard, żid Gaskosten Manager u ssejvja. Issettja l-ħlas jew il-baġit mensili, it-tariffa fissa, il-perjodu u l-munita. L-indikatur ikun aħdar taħt it-80%, oranġjo minn 80% u aħmar jekk jinqabeż il-baġit.

### Previżjoni viżiva

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Previżjoni viżiva" width="420"></p>

### Gaskosten Manager

It-tbassir mensili jimmultiplika l-medja tal-ispejjeż tal-konsum tal-ġranet kompluti (mill-inqas tlett ijiem sħaħ) bl-għadd ta’ jiem fix-xahar u jżid it-tariffa fissa. It-tbassir annwali jgħodd ix-xhur preċedenti rreġistrati u jistma dawk li fadal b’dik il-medja u t-tariffi applikabbli. Il-baġit annwali huwa tnax-il baġit mensili. Data nieqsa ma tiġix ivvintata; it-temp, l-istaġun tat-tisħin u t-tariffi jistgħu jbiddlu l-ispejjeż.

B’mod fakultattiv issettja d-data tal-bidu tal-perjodu tal-kont fl-editur (`billing_start`, format `YYYY-MM-DD`). Il-perjodu jirrepeti ruħu kull tnax-il xahar; id-29 ta’ Frar isir it-28 fi snin mhux biżestili. It-tbassir tal-kont jidher taħt it-tbassir tal-ispejjeż. Il-modalità tal-ħlas turi rifużjoni jew ħlas addizzjonali stmat u l-ħlas mensili rakkomandat (parti minn tnax-il parti tal-ispiża stmata, imqarrba ’l fuq għall-iżgħar unità tal-munita). Il-modalità tal-baġit turi biss l-ispejjeż stmati. Mingħajr data l-wiri ma jinbidilx.

Tbassir mhux disponibbli: huma meħtieġa mill-inqas tlett ijiem kompluti u statistika sħiħa tal-ispejjeż mill-bidu tal-perjodu. Stima lineari mill-jiem kompluti; tariffa fissa proporzjonali għaż-żmien. Il-modalità tal-ħlas tassumi tnax-il ħlas fix-xahar attwali, mhux ħlasijiet reali.

<details>
<summary>Eżempji YAML fakultattivi</summary>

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

Perjodu tat-tariffa fissa: `day`, `month` jew `year`. Tip ta’ baġit: `payment` jew `budget`. Munita vojta tuża l-munita ta’ Home Assistant. `kostensensor` jista’ jindika statistika personalizzata tal-ispejjeż. Il-konfigurazzjonijiet eżistenti jibqgħu kompatibbli.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Kalkolu tal-ispejjeż

| Dettalji tal-ispejjeż | EUR |
| --- | ---: |
| Ħlas bil-quddiem fix-xahar | €120.00 |
| Tariffa fissa fix-xahar | €12.50 |
| Baġit tal-konsum | €107.50 |
| Spiża tal-konsum | €30.00 |
| Spejjeż totali fix-xahar | **€42.50** |
| Fadal | **€77.50** |
| Użu tal-baġit | 27.91 % |

L-ispiża totali hija l-ispiża tal-konsum irreġistrata flimkien mat-tariffa fissa; tgħoddhiex darbtejn. Il-baġit tal-konsum huwa l-baġit mensili nieqes it-tariffa. Tariffa ta’ kuljum tiġi mmultiplikata bil-jiem kalendarji, waħda annwali maqsuma bi tnax. Miter f’m³ u tariffa għal kWh jistgħu jeħtieġu konverżjoni bil-valur kalorifiku u fattur ta’ konverżjoni. L-istatistika tiġi aġġornata madwar kull ħames minuti u tista’ tittardja.

<a name="sprachen-und-währungen"></a>

## Lingwi u muniti

Il-karta u l-editur isegwu l-lingwa ta’ Home Assistant (42 kodiċi, inklużi l-24 lingwa uffiċjali tal-UE). L-Ingliż jintuża bħala alternattiva. Il-munita trid taqbel mad-data; m’hemmx konverżjoni tal-munita. Mhux it-traduzzjonijiet kollha ġew riveduti minn kelliema nattivi.

<details>
<summary>42 · Lingwi u muniti</summary>

Belarusian (`be`), Bulgarian (`bg`), Bosnian (`bs`), Catalan (`ca`), Czech (`cs`), Welsh (`cy`), Danish (`da`), German (`de`), Greek (`el`), English (`en`), Spanish (`es`), Estonian (`et`), Basque (`eu`), Finnish (`fi`), French (`fr`), Irish (`ga`), Galician (`gl`), Croatian (`hr`), Hungarian (`hu`), Icelandic (`is`), Italian (`it`), Luxembourgish (`lb`), Lithuanian (`lt`), Latvian (`lv`), Macedonian (`mk`), Maltese (`mt`), Norwegian Bokmål (`nb`), Dutch (`nl`), Norwegian Nynorsk (`nn`), Norwegian (`no`), Polish (`pl`), Portuguese (`pt`), Romanian (`ro`), Russian (`ru`), Slovak (`sk`), Slovenian (`sl`), Albanian (`sq`), Serbian (`sr`), Serbian (Latin) (`sr-latn`), Swedish (`sv`), Turkish (`tr`), Ukrainian (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Soluzzjoni tal-problemi

- Funzjoni nieqsa: iċċekkja l-verżjoni u aġġorna l-browser.
- Ebda spejjeż: iċċekkja l-gass fl-Enerġija.
- Ebda tbassir mensili: iċċekkja tlett ijiem sħaħ.
- Ebda tbassir annwali: iċċekkja x-xhur preċedenti.
- Spiża ħażina: iċċekkja l-munita, it-tariffa, l-unità u t-tariffa fissa.

<a name="aktualisierungen-und-support"></a>

## Aġġornamenti u appoġġ

L-aġġornamenti jinsabu f’Settings → Updates. F’installazzjoni manwali ibdel il-fajl JavaScript.

- [Aġġornamenti u appoġġ](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Liċenzja

Proġett komunitarju indipendenti taħt il-liċenzja MIT, mingħajr libreriji addizzjonali tal-karti jew servizzi cloud, mhux prodott uffiċjali ta’ Home Assistant.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
