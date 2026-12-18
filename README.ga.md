<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Is é an README Gearmáinise an leagan tagartha. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Do chostais gháis ar aon amharc, díreach in Home Assistant.**

Coinnigh súil ar thomhaltas agus ar bhuiséad agus déan meastachán ar chostais na míosa agus na bliana féilire.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Clár ábhair

- [Gnéithe](#funktionen)
- [Suiteáil](#installation)
- [Deais](#dashboard)
- [Ríomh costas](#kostenberechnung)
- [Teangacha agus airgeadraí](#sprachen-und-währungen)
- [Fabhtcheartú](#fehlerbehebung)
- [Nuashonruithe agus tacaíocht](#aktualisierungen-und-support)
- [Ceadúnas](#lizenz)

<a name="funktionen"></a>

## Gnéithe

| Sonraí costais | Gnéithe |
| --- | --- |
| Costais gháis inniu | Costais laethúla, iomláin mhíosúla agus stair suas le dhá mhí dhéag. |
| Buiséad míosúil gáis | Íocaíocht mhíosúil nó buiséad saincheaptha le fuílleach agus táscaire daite. |
| Táille sheasta | Táille sheasta laethúil, mhíosúil nó bhliantúil agus costais taifeadta ón deais Fuinnimh. |
| Réamhaisnéis costais | Réamhaisnéis mhíosúil agus bhliantúil le fuílleach nó sárú buiséid. |
| Tréimhse bhilleála | Costais mheasta na tréimhse · Aisíocaíocht mheasta / Íocaíocht bhreise mheasta · Íocaíocht mhíosúil mholta |
| Deais | Eagarthóir grafach, téamaí geala agus dorcha, leagan soghluaiste. |
| Teangacha agus airgeadraí | 42 cód teanga agus rogha airgeadra neamhspleách. |

<a name="installation"></a>

## Suiteáil

### Riachtanais

Cumraigh tomhaltas agus costais gháis sa deais Fuinnimh. Ní theastaíonn cúntóirí breise ná socrú faoi Ghléasanna agus seirbhísí.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Trí Marketplace

Oscail Socruithe → Marketplace, cuardaigh Gaskosten Manager, suiteáil é agus athnuaigh an brabhsálaí le Ctrl+F5.

### Stór saincheaptha

Mura bhfuil an tionscadal le feiceáil, úsáid Socruithe → Marketplace → Cuir leis trí nasc nó stórtha saincheaptha HACS. Roghnaigh Deais.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Suiteáil láimhe

Íoslódáil [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) agus sábháil in `/config/www/gaskosten-manager/gaskosten-manager.js` é. Atosaigh Home Assistant má cruthaíodh www anois. Faoi Socruithe → Deaiseanna → Acmhainní cuir `/local/gaskosten-manager/gaskosten-manager.js` leis mar mhodúl JavaScript agus athnuaigh. Ná measc suiteáil láimhe agus Marketplace.

<a name="dashboard"></a>

## Deais

Cuir deais in eagar, cuir Gaskosten Manager leis agus sábháil. Socraigh an íocaíocht nó an buiséad míosúil, an táille sheasta, an tréimhse agus an t-airgeadra. Glas faoi 80%, oráiste ó 80% agus dearg má sháraítear an buiséad.

### Réamhamharc

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Réamhamharc" width="420"></p>

### Gaskosten Manager

Úsáideann an réamhaisnéis mhíosúil meánchostas tomhaltais na laethanta críochnaithe (trí lá iomlána ar a laghad), iolraithe faoi laethanta na míosa, agus cuirtear an táille sheasta leis. Suimíonn an réamhaisnéis bhliantúil costais na míonna roimhe sin agus meastar na míonna eile leis an meán sin agus na táillí cuí. Is ionann an buiséad bliantúil agus dhá bhuiséad mhíosúla dhéag. Ní chumtar sonraí atá in easnamh; féadfaidh an aimsir, an séasúr téimh agus taraifí na costais a athrú.

Is féidir dáta tosaithe na tréimhse billeála a roghnú san eagarthóir (`billing_start`, formáid `YYYY-MM-DD`). Athdhéantar an tréimhse gach dhá mhí dhéag; déantar 28 Feabhra de 29 Feabhra i mbliain nach bliain bhisigh í. Taispeántar réamhaisnéis na tréimhse sa réamhaisnéis costais. Sa mhód íocaíochta taispeántar aisíocaíocht nó íocaíocht bhreise mheasta agus íocaíocht mhíosúil mholta (an dóú cuid déag de na costais mheasta, slánaithe suas go dtí an t-aonad airgeadra is lú). Sa mhód buiséid taispeántar na costais mheasta amháin. Gan dáta, ní athraíonn an taispeáint.

Níl réamhaisnéis ar fáil: teastaíonn trí lá críochnaithe ar a laghad agus staitisticí costais iomlána ó thús na tréimhse. Meastachán líneach ó laethanta críochnaithe; táille sheasta i gcomhréir leis an am. Glactar le dhá íocaíocht mhíosúla déag reatha sa mhód íocaíochta, ní le híocaíochtaí iarbhír.

<details>
<summary>Samplaí roghnacha YAML</summary>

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

Tréimhse na táille: `day`, `month` nó `year`. Cineál buiséid: `payment` nó `budget`. Úsáidtear airgeadra Home Assistant má fhágtar folamh é. Is féidir `kostensensor` a úsáid do staitistic chostais saincheaptha. Tá cumraíochtaí reatha comhoiriúnach.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Ríomh costas

| Sonraí costais | EUR |
| --- | ---: |
| Réamhíocaíocht mhíosúil | €120.00 |
| Táille sheasta mhíosúil | €12.50 |
| Buiséad tomhaltais | €107.50 |
| Costas tomhaltais | €30.00 |
| Costais mhíosúla iomlána | **€42.50** |
| fágtha | **€77.50** |
| Úsáid an bhuiséid | 27.91 % |

Is é an costas iomlán costas taifeadta an tomhaltais móide an táille sheasta; ná comhair faoi dhó í. Buiséad tomhaltais = buiséad míosúil lúide an táille. Iolraítear táille laethúil faoi laethanta féilire, roinntear táille bhliantúil ar dhá cheann déag. D’fhéadfadh gá a bheith le tiontú ó m³ go kWh trí luach calrach agus fachtóir tiontaithe. Nuashonraítear staitisticí thart ar gach cúig nóiméad agus d'fhéadfadh moill a bheith orthu.

<a name="sprachen-und-währungen"></a>

## Teangacha agus airgeadraí

Leanann an cárta agus eagarthóir teanga Home Assistant (42 cód, gach ceann de 24 theanga oifigiúla an AE san áireamh). Béarla mar theanga chúltaca. Caithfidh an t-airgeadra a bheith ag teacht leis na sonraí; níl aon tiontú airgeadra ann. Ní dhearna cainteoirí dúchais athbhreithniú ar gach aistriúchán.

<details>
<summary>42 · Teangacha agus airgeadraí</summary>

Belarusian (`be`), Bulgarian (`bg`), Bosnian (`bs`), Catalan (`ca`), Czech (`cs`), Welsh (`cy`), Danish (`da`), German (`de`), Greek (`el`), English (`en`), Spanish (`es`), Estonian (`et`), Basque (`eu`), Finnish (`fi`), French (`fr`), Irish (`ga`), Galician (`gl`), Croatian (`hr`), Hungarian (`hu`), Icelandic (`is`), Italian (`it`), Luxembourgish (`lb`), Lithuanian (`lt`), Latvian (`lv`), Macedonian (`mk`), Maltese (`mt`), Norwegian Bokmål (`nb`), Dutch (`nl`), Norwegian Nynorsk (`nn`), Norwegian (`no`), Polish (`pl`), Portuguese (`pt`), Romanian (`ro`), Russian (`ru`), Slovak (`sk`), Slovenian (`sl`), Albanian (`sq`), Serbian (`sr`), Serbian (Latin) (`sr-latn`), Swedish (`sv`), Turkish (`tr`), Ukrainian (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Fabhtcheartú

- Gné ar iarraidh: seiceáil an leagan agus athnuaigh an brabhsálaí.
- Costais ar iarraidh: seiceáil gás in Fuinneamh.
- Gan réamhaisnéis mhíosúil: seiceáil trí lá iomlána.
- Gan réamhaisnéis bhliantúil: seiceáil na míonna roimhe sin.
- Costas mícheart: seiceáil airgeadra, taraif, aonad agus táille.

<a name="aktualisierungen-und-support"></a>

## Nuashonruithe agus tacaíocht

Tá nuashonruithe faoi Socruithe → Nuashonruithe. Le suiteáil láimhe, cuir an comhad JavaScript nua in ionad an tseanchomhaid.

- [Nuashonruithe agus tacaíocht](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Ceadúnas

Tionscadal pobail neamhspleách faoi cheadúnas MIT, gan leabharlanna cártaí breise ná seirbhísí néil, nach táirge oifigiúil Home Assistant é.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
