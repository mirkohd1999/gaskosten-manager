<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Njemački README je referentna verzija. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Troškovi plina na jednom mjestu, izravno u Home Assistantu.**

Pratite potrošnju i proračun te procijenite troškove za mjesec i kalendarsku godinu.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Sadržaj

- [Funkcije](#funktionen)
- [Instalacija](#installation)
- [Nadzorna ploča](#dashboard)
- [Izračun troškova](#kostenberechnung)
- [Jezici i valute](#sprachen-und-währungen)
- [Rješavanje problema](#fehlerbehebung)
- [Ažuriranja i podrška](#aktualisierungen-und-support)
- [Licenca](#lizenz)

<a name="funktionen"></a>

## Funkcije

| Detalji troškova | Funkcije |
| --- | --- |
| Današnji troškovi plina | Dnevni troškovi, mjesečni zbrojevi i povijest do dvanaest mjeseci. |
| Mjesečni proračun za plin | Mjesečna akontacija ili vlastiti proračun s preostalim iznosom i pokazateljem u boji. |
| Fiksna naknada | Fiksna dnevna, mjesečna ili godišnja naknada i zabilježeni troškovi iz Energije. |
| Prognoza troškova | Mjesečna i godišnja prognoza s preostalim proračunom ili prekoračenjem. |
| Obračunsko razdoblje | Procijenjeni troškovi obračuna · Procijenjeni povrat / Procijenjena nadoplata · Preporučeni mjesečni predujam |
| Nadzorna ploča | Grafički uređivač, svijetla i tamna tema, mobilni prikaz. |
| Jezici i valute | 42 jezična koda i neovisan odabir valute. |

<a name="installation"></a>

## Instalacija

### Preduvjeti

Postavite potrošnju i troškove plina na nadzornoj ploči Energija. Nisu potrebni dodatni pomoćnici ni postavke pod Uređaji i usluge.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Putem Marketplacea

Otvorite Postavke → Marketplace, pronađite Gaskosten Manager, instalirajte i osvježite preglednik s Ctrl+F5.

### Prilagođeni repozitorij

Ako projekt nije prikazan, koristite Postavke → Marketplace → Dodaj putem poveznice ili prilagođene HACS repozitorije. Odaberite Nadzorna ploča.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Ručna instalacija

Preuzmite [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) i spremite u `/config/www/gaskosten-manager/gaskosten-manager.js`. Ponovno pokrenite Home Assistant ako je www tek stvoren. U Postavke → Nadzorne ploče → Resursi dodajte `/local/gaskosten-manager/gaskosten-manager.js` kao JavaScript modul i osvježite. Ne kombinirajte ručnu instalaciju i Marketplace.

<a name="dashboard"></a>

## Nadzorna ploča

Uredite nadzornu ploču, dodajte Gaskosten Manager i spremite. Postavite akontaciju ili mjesečni proračun, fiksnu naknadu, razdoblje i valutu. Pokazatelj je zelen ispod 80%, narančast od 80% i crven pri prekoračenju.

### Pregled

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Pregled" width="420"></p>

### Gaskosten Manager

Mjesečna prognoza koristi prosječan trošak potrošnje završenih dana (najmanje tri puna dana), pomnožen s danima mjeseca, uz fiksnu naknadu. Godišnja zbraja evidentirane prethodne mjesece i procjenjuje preostale tim prosjekom i naknadama. Godišnji proračun je dvanaest mjesečnih proračuna. Podaci koji nedostaju ne izmišljaju se; vrijeme, sezona grijanja i tarife mogu promijeniti troškove.

Po želji postavite datum početka obračuna u uređivaču (`billing_start`, format `YYYY-MM-DD`). Razdoblje se ponavlja svakih dvanaest mjeseci; 29. veljače postaje 28. veljače u neprijestupnoj godini. Prognoza obračuna nalazi se pod prognozom troškova. Način predujma prikazuje procijenjeni povrat ili nadoplatu i preporučeni mjesečni predujam (dvanaestinu procijenjenog troška, zaokruženu naviše na najmanju novčanu jedinicu). Proračunski način prikazuje samo procijenjene troškove. Bez datuma prikaz se ne mijenja.

Prognoza nije dostupna: potrebna su najmanje tri završena dana i potpuna statistika troškova od početka razdoblja. Linearna procjena iz završenih dana; fiksna naknada razmjerna vremenu. Način predujma pretpostavlja dvanaest trenutačnih mjesečnih predujmova, ne stvarne uplate.

<details>
<summary>Neobavezni YAML primjeri</summary>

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

Razdoblje naknade: `day`, `month` ili `year`. Vrsta proračuna: `payment` ili `budget`. Prazna valuta preuzima valutu Home Assistanta. `kostensensor` može odabrati vlastitu statistiku troškova. Postojeće postavke ostaju kompatibilne.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Izračun troškova

| Detalji troškova | EUR |
| --- | ---: |
| Mjesečni predujam | 120,00 € |
| Fiksna mjesečna naknada | 12,50 € |
| Proračun potrošnje | 107,50 € |
| Trošak potrošnje | 30,00 € |
| Ukupni mjesečni troškovi | **42,50 €** |
| Preostalo | **77,50 €** |
| Iskorištenost proračuna | 27,91 % |

Ukupni trošak je evidentirani trošak potrošnje plus fiksna naknada; ne računajte naknadu dvaput. Proračun potrošnje = mjesečni proračun minus naknada. Dnevna se naknada množi kalendarskim danima, godišnja dijeli s dvanaest. Brojilo u m³ i tarifa po kWh mogu zahtijevati pretvorbu pomoću ogrjevne vrijednosti i faktora. Statistika se osvježava otprilike svakih pet minuta i može kasniti.

<a name="sprachen-und-währungen"></a>

## Jezici i valute

Kartica i uređivač slijede jezik Home Assistanta (42 koda uključujući 24 službena jezika EU-a). Rezervni jezik je engleski. Valuta mora odgovarati statistici; nema konverzije. Nisu svi prijevodi lektorirani od izvornih govornika.

<details>
<summary>42 · Jezici i valute</summary>

bjeloruski (`be`), bugarski (`bg`), bosanski (`bs`), katalonski (`ca`), češki (`cs`), velški (`cy`), danski (`da`), njemački (`de`), grčki (`el`), engleski (`en`), španjolski (`es`), estonski (`et`), baskijski (`eu`), finski (`fi`), francuski (`fr`), irski (`ga`), galicijski (`gl`), hrvatski (`hr`), mađarski (`hu`), islandski (`is`), talijanski (`it`), luksemburški (`lb`), litavski (`lt`), latvijski (`lv`), makedonski (`mk`), malteški (`mt`), norveški bokmål (`nb`), nizozemski (`nl`), norveški nynorsk (`nn`), norveški (`no`), poljski (`pl`), portugalski (`pt`), rumunjski (`ro`), ruski (`ru`), slovački (`sk`), slovenski (`sl`), albanski (`sq`), srpski (`sr`), srpski (latinica) (`sr-latn`), švedski (`sv`), turski (`tr`), ukrajinski (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Rješavanje problema

- Nedostaje funkcija: provjerite verziju i osvježite preglednik.
- Nema troškova: provjerite plin u Energiji.
- Nema mjesečne prognoze: provjerite tri puna dana.
- Nema godišnje prognoze: provjerite prethodne mjesece.
- Pogrešan trošak: provjerite valutu, tarifu, jedinicu i naknadu.

<a name="aktualisierungen-und-support"></a>

## Ažuriranja i podrška

Ažuriranja su u Postavke → Ažuriranja. Pri ručnoj instalaciji zamijenite JavaScript datoteku.

- [Ažuriranja i podrška](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licenca

Neovisan projekt zajednice pod MIT licencom, bez dodatnih biblioteka kartica ili usluga u oblaku, nije službeni proizvod Home Assistanta.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
