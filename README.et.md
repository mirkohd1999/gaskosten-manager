<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Saksakeelne README on lähtetekst. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Gaasikulud ühe pilguga, otse Home Assistantis.**

Jälgi tarbimist ja eelarvet ning hinda kuu ja kalendriaasta kulusid.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Sisukord

- [Funktsioonid](#funktionen)
- [Paigaldamine](#installation)
- [Töölaud](#dashboard)
- [Kulude arvutamine](#kostenberechnung)
- [Keeled ja valuutad](#sprachen-und-währungen)
- [Tõrkeotsing](#fehlerbehebung)
- [Värskendused ja tugi](#aktualisierungen-und-support)
- [Litsents](#lizenz)

<a name="funktionen"></a>

## Funktsioonid

| Kulude üksikasjad | Funktsioonid |
| --- | --- |
| Tänased gaasikulud | Päevakulud, kuusummad ja kuni kaheteistkümne kuu ajalugu. |
| Igakuine gaasieelarve | Igakuine ettemakse või oma eelarve koos jäägi ja värvindikaatoriga. |
| Püsitasu | Päevane, kuine või aastane püsitasu ning Energia töölaual salvestatud kulud. |
| Kuluprognoos | Kuu- ja aastaprognoos koos eelarvejäägi või ületamisega. |
| Arveldusperiood | Arveldusperioodi hinnanguline kulu · Hinnanguline tagasimakse / Hinnanguline juurdemakse · Soovituslik kuumakse |
| Töölaud | Graafiline redaktor, hele ja tume teema, mobiilivaade. |
| Keeled ja valuutad | 42 keelekoodi ja sõltumatu valuutavalik. |

<a name="installation"></a>

## Paigaldamine

### Nõuded

Seadista gaasitarbimine ja -kulud Energia töölaual. Täiendavaid abilisi või seadistust jaotises Seadmed ja teenused pole vaja.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Marketplace’i kaudu

Ava Seaded → Marketplace, otsi Gaskosten Manager, paigalda ja värskenda brauserit Ctrl+F5.

### Kohandatud hoidla

Kui projekti ei kuvata, kasuta Seaded → Marketplace → Lisa lingi kaudu või HACS-i kohandatud hoidlaid. Vali Töölaud.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Käsitsi paigaldamine

Laadi alla [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) ja salvesta asukohta `/config/www/gaskosten-manager/gaskosten-manager.js`. Kui www kaust loodi äsja, taaskäivita Home Assistant. Lisa Seaded → Töölauad → Ressursid all `/local/gaskosten-manager/gaskosten-manager.js` JavaScripti moodulina ja värskenda brauserit. Ära kombineeri käsitsi ja Marketplace’i paigaldust.

<a name="dashboard"></a>

## Töölaud

Muuda töölauda, lisa Gaskosten Manager ja salvesta. Määra kuumakse või eelarve, püsitasu, periood ja valuuta. Indikaator on roheline alla 80%, oranž alates 80%, punane eelarve ületamisel.

### Eelvaade

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Eelvaade" width="420"></p>

### Gaskosten Manager

Kuuprognoos korrutab lõppenud päevade (vähemalt kolme täispäeva) keskmise tarbimiskulu kuu päevade arvuga ning lisab püsitasu. Aastaprognoos summeerib salvestatud eelmised kuud ja hindab ülejäänuid sama keskmise ning vastavate püsitasudega. Aastaeelarve on kaksteist kuueelarvet. Puuduvaid andmeid ei mõelda välja; ilm, kütteperiood ja tariifid mõjutavad kulusid.

Soovi korral määra redaktoris arveldusperioodi alguskuupäev (`billing_start`, vorming `YYYY-MM-DD`). Periood kordub iga kaheteistkümne kuu järel; 29. veebruar muutub mitteliigaastal 28. veebruariks. Arveldusprognoos kuvatakse kuluprognoosi all. Maksete režiimis näidatakse hinnangulist tagasi- või juurdemakset ja soovituslikku kuumakset (üks kaheteistkümnendik hinnangulisest kulust, ümardatud üles väikseima valuutaühikuni). Eelarverežiimis kuvatakse ainult hinnangulised kulud. Kuupäevata vaade ei muutu.

Prognoos puudub: vaja on vähemalt kolme lõppenud päeva ja täielikku kulustatistikat perioodi algusest. Lineaarne hinnang lõppenud päevade põhjal; püsitasu proportsionaalne. Maksete režiim eeldab kahtteist praegust kuumakset, mitte tegelikke makseid.

<details>
<summary>Valikulised YAML-näited</summary>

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

Püsitasu periood: `day`, `month` või `year`. Eelarvetüüp: `payment` või `budget`. Tühi valuuta kasutab Home Assistanti valuutat. `kostensensor` võimaldab oma kulustatistikat. Olemasolevad seadistused jäävad ühilduvaks.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Kulude arvutamine

| Kulude üksikasjad | EUR |
| --- | ---: |
| Igakuine ettemakse | 120,00 € |
| Igakuine püsitasu | 12,50 € |
| Tarbimise eelarve | 107,50 € |
| Tarbimiskulu | 30,00 € |
| Kuu kogukulud | **42,50 €** |
| Alles | **77,50 €** |
| Eelarve kasutus | 27,91 % |

Kogukulu = salvestatud tarbimiskulu + püsitasu; ära arvesta püsitasu kaks korda. Tarbimiseelarve = kuueelarve miinus püsitasu. Päevatasu korrutatakse kalendripäevadega, aastatasu jagatakse kaheteistkümnega. m³ mõõturi ja kWh tariifi puhul võib vaja minna kütteväärtuse ja teisendusteguri abil ümberarvutust. Statistika uueneb umbes iga viie minuti järel ja võib hilineda.

<a name="sprachen-und-währungen"></a>

## Keeled ja valuutad

Kaart ja redaktor järgivad Home Assistanti keelt (42 koodi, sh kõik 24 ELi ametlikku keelt). Varukeel on inglise keel. Valuuta peab vastama kulustatistikale; valuutateisendust pole. Kõiki tõlkeid pole emakeelsed kõnelejad üle vaadanud.

<details>
<summary>42 · Keeled ja valuutad</summary>

valgevene (`be`), bulgaaria (`bg`), bosnia (`bs`), katalaani (`ca`), tšehhi (`cs`), kõmri (`cy`), taani (`da`), saksa (`de`), kreeka (`el`), inglise (`en`), hispaania (`es`), eesti (`et`), baski (`eu`), soome (`fi`), prantsuse (`fr`), iiri (`ga`), galeegi (`gl`), horvaadi (`hr`), ungari (`hu`), islandi (`is`), itaalia (`it`), letseburgi (`lb`), leedu (`lt`), läti (`lv`), makedoonia (`mk`), malta (`mt`), norra bokmål (`nb`), hollandi (`nl`), uusnorra (`nn`), norra (`no`), poola (`pl`), portugali (`pt`), rumeenia (`ro`), vene (`ru`), slovaki (`sk`), sloveeni (`sl`), albaania (`sq`), serbia (`sr`), serbia (ladina) (`sr-latn`), rootsi (`sv`), türgi (`tr`), ukraina (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Tõrkeotsing

- Funktsioon puudub: kontrolli versiooni ja värskenda brauserit.
- Kulusid pole: kontrolli gaasi Energia töölaual.
- Kuuprognoosi pole: kontrolli kolme täispäeva.
- Aastaprognoosi pole: kontrolli eelmisi kuid.
- Vale kulu: kontrolli valuutat, tariifi, ühikut ja püsitasu.

<a name="aktualisierungen-und-support"></a>

## Värskendused ja tugi

Värskendused on jaotises Seaded → Värskendused. Käsitsi paigalduse korral asenda JavaScripti fail.

- [Värskendused ja tugi](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Litsents

Sõltumatu MIT-litsentsiga kogukonnaprojekt ilma lisateekide või pilveteenusteta; ei ole Home Assistanti ametlik toode.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
