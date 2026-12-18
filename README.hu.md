<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> A német README a mérvadó. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Gázköltségeid egy pillantással, közvetlenül a Home Assistantban.**

Kövesd a fogyasztást és a keretet, és becsüld meg a havi és naptári éves költségeket.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Tartalom

- [Funkciók](#funktionen)
- [Telepítés](#installation)
- [Irányítópult](#dashboard)
- [Költségszámítás](#kostenberechnung)
- [Nyelvek és pénznemek](#sprachen-und-währungen)
- [Hibaelhárítás](#fehlerbehebung)
- [Frissítések és támogatás](#aktualisierungen-und-support)
- [Licenc](#lizenz)

<a name="funktionen"></a>

## Funkciók

| Költségrészletek | Funkciók |
| --- | --- |
| Mai gázköltségek | Mai költség, havi összegek és legfeljebb tizenkét havi előzmények. |
| Havi gázkeret | Havi részlet vagy saját keret maradvánnyal és színes jelzővel. |
| Alapdíj | Napi, havi vagy éves alapdíj és az Energia irányítópulton rögzített költségek. |
| Költség-előrejelzés | Havi és éves előrejelzés várható maradvánnyal vagy túllépéssel. |
| Elszámolási időszak | Becsült elszámolási költség · Becsült visszatérítés / Becsült pótlólagos fizetés · Javasolt havi részlet |
| Irányítópult | Grafikus szerkesztő, világos és sötét téma, mobilnézet. |
| Nyelvek és pénznemek | 42 nyelvi kód és független pénznemválasztás. |

<a name="installation"></a>

## Telepítés

### Követelmények

Állítsd be a gázfogyasztást és -költségeket az Energia irányítópulton. Nincs szükség további segédentitásokra vagy az Eszközök és szolgáltatások beállítására.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Marketplace használatával

Nyisd meg a Beállítások → Marketplace menüt, keresd meg a Gaskosten Managert, telepítsd és frissítsd a böngészőt Ctrl+F5-tel.

### Egyéni adattár

Ha a projekt nem jelenik meg, használd a Beállítások → Marketplace → Hozzáadás hivatkozással menüt vagy a HACS egyéni adattárait. Válaszd az Irányítópult típust.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Kézi telepítés

Töltsd le a [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) fájlt és mentsd ide: `/config/www/gaskosten-manager/gaskosten-manager.js`. Indítsd újra a Home Assistantot, ha most hoztad létre a www mappát. A Beállítások → Irányítópultok → Erőforrások alatt add hozzá a `/local/gaskosten-manager/gaskosten-manager.js` elérési utat JavaScript-modulként, majd frissíts. Ne kombináld a kézi és Marketplace-telepítést.

<a name="dashboard"></a>

## Irányítópult

Szerkeszd az irányítópultot, add hozzá a Gaskosten Managert és mentsd. Állítsd be a havi részletet vagy keretet, alapdíjat, időszakot és pénznemet. A jelző 80% alatt zöld, 80%-tól narancssárga, túllépéskor piros.

### Előnézet

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Előnézet" width="420"></p>

### Gaskosten Manager

A havi előrejelzés a lezárt napok (legalább három teljes nap) átlagos fogyasztási költségét megszorozza a hónap napjainak számával, és hozzáadja az alapdíjat. Az éves a rögzített korábbi hónapokat összegzi, a fennmaradókat pedig az átlag és a megfelelő alapdíjak alapján becsüli. Az éves keret tizenkét havi keret. A hiányzó adatok nem helyettesíthetők kitalált értékekkel; időjárás, fűtési szezon és tarifák módosíthatják a költségeket.

Opcionálisan állítsd be az elszámolás kezdődátumát a szerkesztőben (`billing_start`, `YYYY-MM-DD` formátum). Az időszak tizenkét havonta ismétlődik; február 29. nem szökőévben február 28. lesz. Az elszámolási előrejelzés a költség-előrejelzés alatt jelenik meg. A részletfizetési mód mutatja a becsült visszatérítést vagy pótlólagos fizetést és a javasolt havi részletet (a becsült költség tizenketted része, felfelé kerekítve a legkisebb pénzegységre). A keretmód csak a becsült költségeket mutatja. Dátum nélkül a nézet változatlan.

Nincs előrejelzés: legalább három lezárt nap és teljes költségstatisztika szükséges az időszak kezdetétől. Lineáris becslés a lezárt napokból; az alapdíj időarányos. A részletfizetési mód tizenkét jelenlegi havi részlettel számol, nem tényleges befizetésekkel.

<details>
<summary>Választható YAML-példák</summary>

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

Alapdíj időszaka: `day`, `month` vagy `year`. Kerettípus: `payment` vagy `budget`. Üres pénznem a Home Assistant pénznemét használja. A `kostensensor` egyéni költségstatisztikát jelölhet ki. A meglévő konfigurációk kompatibilisek.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Költségszámítás

| Költségrészletek | EUR |
| --- | ---: |
| Havi előleg | 120,00 EUR |
| Havi alapdíj | 12,50 EUR |
| Fogyasztási keret | 107,50 EUR |
| Fogyasztási költség | 30,00 EUR |
| Teljes havi költség | **42,50 EUR** |
| Maradt | **77,50 EUR** |
| Keret felhasználása | 27,91 % |

Teljes költség = rögzített fogyasztási költség + alapdíj; az alapdíjat ne számold kétszer. Fogyasztási keret = havi keret mínusz alapdíj. A napi alapdíjat a naptári napokkal szorozzuk, az évest tizenkettővel osztjuk. Az m³-es mérő és kWh-alapú tarifa fűtőérték és átváltási tényező szerinti átszámítást igényelhet. A statisztikák körülbelül ötpercenként frissülnek, késés lehetséges.

<a name="sprachen-und-währungen"></a>

## Nyelvek és pénznemek

A kártya és szerkesztő a Home Assistant nyelvét használja (42 kód, mind a 24 hivatalos EU-nyelv). Tartaléknyelv az angol. A pénznemnek egyeznie kell az adatokkal; nincs átváltás. Nem minden fordítást ellenőriztek anyanyelvi beszélők.

<details>
<summary>42 · Nyelvek és pénznemek</summary>

belarusz (`be`), bolgár (`bg`), bosnyák (`bs`), katalán (`ca`), cseh (`cs`), walesi (`cy`), dán (`da`), német (`de`), görög (`el`), angol (`en`), spanyol (`es`), észt (`et`), baszk (`eu`), finn (`fi`), francia (`fr`), ír (`ga`), gallego (`gl`), horvát (`hr`), magyar (`hu`), izlandi (`is`), olasz (`it`), luxemburgi (`lb`), litván (`lt`), lett (`lv`), macedón (`mk`), máltai (`mt`), norvég (bokmål) (`nb`), holland (`nl`), norvég (nynorsk) (`nn`), norvég (`no`), lengyel (`pl`), portugál (`pt`), román (`ro`), orosz (`ru`), szlovák (`sk`), szlovén (`sl`), albán (`sq`), szerb (`sr`), szerb (Latin) (`sr-latn`), svéd (`sv`), török (`tr`), ukrán (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Hibaelhárítás

- Hiányzó funkció: ellenőrizd a verziót és frissíts.
- Nincs költség: ellenőrizd a gázt az Energia nézetben.
- Nincs havi előrejelzés: ellenőrizz három teljes napot.
- Nincs éves előrejelzés: ellenőrizd a korábbi hónapokat.
- Hibás összeg: ellenőrizd a pénznemet, tarifát, egységet és alapdíjat.

<a name="aktualisierungen-und-support"></a>

## Frissítések és támogatás

A frissítések a Beállítások → Frissítések menüben találhatók. Kézi telepítésnél cseréld a JavaScript-fájlt.

- [Frissítések és támogatás](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licenc

Független közösségi projekt MIT-licenccel, extra kártyakönyvtár és felhőszolgáltatás nélkül; nem hivatalos Home Assistant-termék.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
