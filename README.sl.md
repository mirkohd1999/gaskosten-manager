<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Nemški README je referenčna različica. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Stroški plina na prvi pogled, neposredno v Home Assistantu.**

Spremljajte porabo in proračun ter ocenite stroške meseca in koledarskega leta.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Vsebina

- [Funkcije](#funktionen)
- [Namestitev](#installation)
- [Nadzorna plošča](#dashboard)
- [Izračun stroškov](#kostenberechnung)
- [Jeziki in valute](#sprachen-und-währungen)
- [Odpravljanje težav](#fehlerbehebung)
- [Posodobitve in podpora](#aktualisierungen-und-support)
- [Licenca](#lizenz)

<a name="funktionen"></a>

## Funkcije

| Podrobnosti stroškov | Funkcije |
| --- | --- |
| Današnji stroški plina | Dnevni stroški, mesečni seštevki in do dvanajst mesecev zgodovine. |
| Mesečni proračun za plin | Mesečna akontacija ali lasten proračun s preostankom in barvnim kazalnikom. |
| Fiksna pristojbina | Dnevna, mesečna ali letna fiksna pristojbina ter zabeleženi stroški iz Energije. |
| Napoved stroškov | Mesečna in letna napoved s preostankom ali prekoračitvijo. |
| Obračunsko obdobje | Ocenjeni stroški obračuna · Ocenjeno vračilo / Ocenjeno doplačilo · Priporočeni mesečni obrok |
| Nadzorna plošča | Grafični urejevalnik, svetla in temna tema ter mobilni prikaz. |
| Jeziki in valute | 42 jezikovnih kod in neodvisna izbira valute. |

<a name="installation"></a>

## Namestitev

### Zahteve

Nastavite porabo in stroške plina na nadzorni plošči Energija. Dodatni pomočniki ali nastavitve v Naprave in storitve niso potrebni.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Prek Marketplace

Odprite Nastavitve → Marketplace, poiščite Gaskosten Manager, namestite in osvežite brskalnik s Ctrl+F5.

### Prilagojeno skladišče

Če projekta ni, uporabite Nastavitve → Marketplace → Dodaj prek povezave ali prilagojena skladišča HACS. Izberite Nadzorna plošča.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Ročna namestitev

Prenesite [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) in shranite v `/config/www/gaskosten-manager/gaskosten-manager.js`. Znova zaženite Home Assistant, če je www pravkar ustvarjen. V Nastavitve → Nadzorne plošče → Viri dodajte `/local/gaskosten-manager/gaskosten-manager.js` kot modul JavaScript in osvežite. Ne kombinirajte ročne in Marketplace namestitve.

<a name="dashboard"></a>

## Nadzorna plošča

Uredite nadzorno ploščo, dodajte Gaskosten Manager in shranite. Nastavite akontacijo ali mesečni proračun, fiksno pristojbino, obdobje in valuto. Kazalnik je zelen pod 80 %, oranžen od 80 % in rdeč ob prekoračitvi.

### Predogled

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Predogled" width="420"></p>

### Gaskosten Manager

Mesečna napoved pomnoži povprečni strošek porabe zaključenih dni (najmanj tri polne dni) s številom dni meseca in prišteje fiksno pristojbino. Letna sešteje zabeležene prejšnje mesece in oceni preostale s tem povprečjem in ustreznimi pristojbinami. Letni proračun je dvanajst mesečnih proračunov. Manjkajoči podatki se ne izmišljajo; vreme, ogrevalna sezona in tarife lahko spremenijo stroške.

Po želji v urejevalniku nastavite datum začetka obračuna (`billing_start`, oblika `YYYY-MM-DD`). Obdobje se ponavlja vsakih dvanajst mesecev; 29. februar v neprestopnem letu postane 28. februar. Napoved obračuna se prikaže v napovedi stroškov. Način obrokov prikaže ocenjeno vračilo ali doplačilo in priporočeni mesečni obrok (dvanajstina ocenjenih stroškov, zaokrožena navzgor na najmanjšo denarno enoto). Način proračuna prikaže le ocenjene stroške. Brez datuma se prikaz ne spremeni.

Napoved ni na voljo: potrebni so vsaj trije zaključeni dnevi in popolna statistika stroškov od začetka obdobja. Linearna ocena iz zaključenih dni; sorazmerni fiksni stroški. Način obrokov predvideva dvanajst trenutnih mesečnih obrokov, ne dejanskih plačil.

<details>
<summary>Neobvezni primeri YAML</summary>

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

Obdobje pristojbine: `day`, `month` ali `year`. Vrsta proračuna: `payment` ali `budget`. Prazna valuta uporabi valuto Home Assistant. `kostensensor` omogoča lastno statistiko stroškov. Obstoječe konfiguracije ostajajo združljive.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Izračun stroškov

| Podrobnosti stroškov | EUR |
| --- | ---: |
| Mesečna akontacija | 120,00 € |
| Fiksna mesečna pristojbina | 12,50 € |
| Proračun porabe | 107,50 € |
| Strošek porabe | 30,00 € |
| Skupni mesečni stroški | **42,50 €** |
| Preostane | **77,50 €** |
| Poraba proračuna | 27,91 % |

Skupni strošek je zabeleženi strošek porabe plus fiksna pristojbina; ne štejte je dvakrat. Proračun porabe = mesečni proračun minus pristojbina. Dnevna pristojbina se pomnoži s koledarskimi dnevi, letna se deli z dvanajst. Merilnik v m³ in tarifa na kWh lahko zahtevata pretvorbo s kurilno vrednostjo in faktorjem. Statistika se osveži približno vsakih pet minut in lahko zamuja.

<a name="sprachen-und-währungen"></a>

## Jeziki in valute

Kartica in urejevalnik sledita jeziku Home Assistant (42 kod, vključno z vsemi 24 uradnimi jeziki EU). Nadomestni jezik je angleščina. Valuta mora ustrezati statistiki; brez pretvorbe. Vseh prevodov niso pregledali naravni govorci.

<details>
<summary>42 · Jeziki in valute</summary>

beloruščina (`be`), bolgarščina (`bg`), bosanščina (`bs`), katalonščina (`ca`), češčina (`cs`), valižanščina (`cy`), danščina (`da`), nemščina (`de`), grščina (`el`), angleščina (`en`), španščina (`es`), estonščina (`et`), baskovščina (`eu`), finščina (`fi`), francoščina (`fr`), irščina (`ga`), galicijščina (`gl`), hrvaščina (`hr`), madžarščina (`hu`), islandščina (`is`), italijanščina (`it`), luksemburščina (`lb`), litovščina (`lt`), latvijščina (`lv`), makedonščina (`mk`), malteščina (`mt`), knjižna norveščina (`nb`), nizozemščina (`nl`), novonorveščina (`nn`), norveščina (`no`), poljščina (`pl`), portugalščina (`pt`), romunščina (`ro`), ruščina (`ru`), slovaščina (`sk`), slovenščina (`sl`), albanščina (`sq`), srbščina (`sr`), srbščina (latinica) (`sr-latn`), švedščina (`sv`), turščina (`tr`), ukrajinščina (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Odpravljanje težav

- Manjka funkcija: preverite različico in osvežite brskalnik.
- Ni stroškov: preverite plin v Energiji.
- Ni mesečne napovedi: preverite tri polne dni.
- Ni letne napovedi: preverite prejšnje mesece.
- Napačen strošek: preverite valuto, tarifo, enoto in pristojbino.

<a name="aktualisierungen-und-support"></a>

## Posodobitve in podpora

Posodobitve najdete v Nastavitve → Posodobitve. Pri ročni namestitvi zamenjajte datoteko JavaScript.

- [Posodobitve in podpora](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licenca

Neodvisen skupnostni projekt pod licenco MIT brez dodatnih knjižnic kartic ali oblačnih storitev; ni uraden izdelek Home Assistant.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
