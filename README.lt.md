<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Vokiškas README yra originalas. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Dujų išlaidos vienu žvilgsniu, tiesiogiai Home Assistant.**

Stebėkite vartojimą ir biudžetą bei įvertinkite mėnesio ir kalendorinių metų išlaidas.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Turinys

- [Funkcijos](#funktionen)
- [Diegimas](#installation)
- [Skydelis](#dashboard)
- [Išlaidų skaičiavimas](#kostenberechnung)
- [Kalbos ir valiutos](#sprachen-und-währungen)
- [Trikčių šalinimas](#fehlerbehebung)
- [Atnaujinimai ir pagalba](#aktualisierungen-und-support)
- [Licencija](#lizenz)

<a name="funktionen"></a>

## Funkcijos

| Išlaidų informacija | Funkcijos |
| --- | --- |
| Šiandienos dujų išlaidos | Dienos išlaidos, mėnesio sumos ir iki dvylikos mėnesių istorija. |
| Mėnesio dujų biudžetas | Mėnesio avansas arba savas biudžetas su likučiu ir spalviniu indikatoriumi. |
| Fiksuotas mokestis | Fiksuotas dienos, mėnesio ar metų mokestis ir įrašytos Energijos skydelio išlaidos. |
| Išlaidų prognozė | Mėnesio ir metų prognozės su biudžeto likučiu arba viršijimu. |
| Atsiskaitymo laikotarpis | Numatomos laikotarpio išlaidos · Numatoma grąžintina suma / Numatoma priemoka · Rekomenduojama mėnesio įmoka |
| Skydelis | Grafinis redaktorius, šviesi ir tamsi tema, mobilus vaizdas. |
| Kalbos ir valiutos | 42 kalbų kodai ir nepriklausomas valiutos pasirinkimas. |

<a name="installation"></a>

## Diegimas

### Reikalavimai

Sukonfigūruokite dujų vartojimą ir išlaidas Energijos skydelyje. Papildomų pagalbininkų ar nustatymų skiltyje Įrenginiai ir paslaugos nereikia.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Per Marketplace

Atverkite Nustatymai → Marketplace, raskite Gaskosten Manager, įdiekite ir atnaujinkite naršyklę Ctrl+F5.

### Pasirinktinė saugykla

Jei projekto nėra, naudokite Nustatymai → Marketplace → Pridėti per nuorodą arba pasirinktines HACS saugyklas. Pasirinkite Skydelis.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Rankinis diegimas

Atsisiųskite [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) ir išsaugokite `/config/www/gaskosten-manager/gaskosten-manager.js`. Jei www katalogas sukurtas ką tik, paleiskite Home Assistant iš naujo. Nustatymai → Skydeliai → Ištekliai pridėkite `/local/gaskosten-manager/gaskosten-manager.js` kaip JavaScript modulį ir atnaujinkite. Nejunkite rankinio ir Marketplace diegimo.

<a name="dashboard"></a>

## Skydelis

Redaguokite skydelį, pridėkite Gaskosten Manager ir išsaugokite. Nustatykite mėnesio avansą arba biudžetą, fiksuotą mokestį, laikotarpį ir valiutą. Indikatorius žalias iki 80 %, oranžinis nuo 80 %, raudonas viršijus biudžetą.

### Peržiūra

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Peržiūra" width="420"></p>

### Gaskosten Manager

Mėnesio prognozė daugina užbaigtų dienų (bent trijų pilnų dienų) vidutines vartojimo išlaidas iš mėnesio dienų skaičiaus ir prideda fiksuotą mokestį. Metų prognozė sumuoja įrašytus ankstesnius mėnesius ir įvertina likusius pagal tą vidurkį ir atitinkamus mokesčius. Metų biudžetas yra dvylika mėnesio biudžetų. Trūkstami duomenys neišgalvojami; orai, šildymo sezonas ir tarifai gali keisti išlaidas.

Pasirinktinai redaktoriuje nustatykite atsiskaitymo pradžios datą (`billing_start`, formatas `YYYY-MM-DD`). Laikotarpis kartojasi kas dvylika mėnesių; vasario 29 d. nekeliamaisiais metais tampa vasario 28 d. Atsiskaitymo prognozė rodoma išlaidų prognozėje. Įmokų režimu rodoma numatoma grąžintina suma arba priemoka ir rekomenduojama mėnesio įmoka (dvyliktoji numatomų išlaidų dalis, suapvalinta į didesnę pusę iki mažiausio valiutos vieneto). Biudžeto režimu rodomos tik numatomos išlaidos. Be datos rodinys nesikeičia.

Prognozės nėra: reikia bent trijų pasibaigusių dienų ir išsamios išlaidų statistikos nuo laikotarpio pradžios. Tiesinis įvertis pagal pasibaigusias dienas; fiksuotas mokestis proporcingas laikui. Įmokų režimas numato dvylika dabartinių mėnesio įmokų, ne faktinius mokėjimus.

<details>
<summary>Neprivalomi YAML pavyzdžiai</summary>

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

Fiksuoto mokesčio laikotarpis: `day`, `month` arba `year`. Biudžeto tipas: `payment` arba `budget`. Tuščia valiuta naudoja Home Assistant valiutą. `kostensensor` leidžia nurodyti pasirinktą išlaidų statistiką. Esama konfigūracija suderinama.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Išlaidų skaičiavimas

| Išlaidų informacija | EUR |
| --- | ---: |
| Mėnesio avansas | 120,00 € |
| Fiksuotas mėnesio mokestis | 12,50 € |
| Vartojimo biudžetas | 107,50 € |
| Vartojimo išlaidos | 30,00 € |
| Bendros mėnesio išlaidos | **42,50 €** |
| Liko | **77,50 €** |
| Biudžeto panaudojimas | 27,91 % |

Bendros išlaidos = įrašytos vartojimo išlaidos + fiksuotas mokestis; neskaičiuokite jo du kartus. Vartojimo biudžetas = mėnesio biudžetas minus mokestis. Dienos mokestis dauginamas iš kalendorinių dienų, metų dalijamas iš dvylikos. Skaitikliui m³ ir tarifui kWh gali reikėti perskaičiavimo pagal šilumingumą ir koeficientą. Statistika atnaujinama maždaug kas penkias minutes ir gali vėluoti.

<a name="sprachen-und-währungen"></a>

## Kalbos ir valiutos

Kortelė ir redaktorius naudoja Home Assistant kalbą (42 kodai, įskaitant visas 24 oficialias ES kalbas). Atsarginė kalba anglų. Valiuta turi atitikti duomenis; valiutos konvertavimo nėra. Ne visus vertimus tikrino gimtakalbiai.

<details>
<summary>42 · Kalbos ir valiutos</summary>

baltarusių (`be`), bulgarų (`bg`), bosnių (`bs`), katalonų (`ca`), čekų (`cs`), valų (`cy`), danų (`da`), vokiečių (`de`), graikų (`el`), anglų (`en`), ispanų (`es`), estų (`et`), baskų (`eu`), suomių (`fi`), prancūzų (`fr`), airių (`ga`), galisų (`gl`), kroatų (`hr`), vengrų (`hu`), islandų (`is`), italų (`it`), liuksemburgiečių (`lb`), lietuvių (`lt`), latvių (`lv`), makedonų (`mk`), maltiečių (`mt`), norvegų bukmolas (`nb`), olandų (`nl`), naujoji norvegų (`nn`), norvegų (`no`), lenkų (`pl`), portugalų (`pt`), rumunų (`ro`), rusų (`ru`), slovakų (`sk`), slovėnų (`sl`), albanų (`sq`), serbų (`sr`), serbų (lotynų) (`sr-latn`), švedų (`sv`), turkų (`tr`), ukrainiečių (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Trikčių šalinimas

- Trūksta funkcijos: patikrinkite versiją ir atnaujinkite naršyklę.
- Nėra išlaidų: patikrinkite dujas Energijos skydelyje.
- Nėra mėnesio prognozės: patikrinkite tris pilnas dienas.
- Nėra metų prognozės: patikrinkite ankstesnius mėnesius.
- Neteisingos išlaidos: patikrinkite valiutą, tarifą, vienetą ir mokestį.

<a name="aktualisierungen-und-support"></a>

## Atnaujinimai ir pagalba

Atnaujinimai yra Nustatymai → Atnaujinimai. Rankinio diegimo atveju pakeiskite JavaScript failą.

- [Atnaujinimai ir pagalba](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licencija

Nepriklausomas bendruomenės projektas pagal MIT licenciją, be papildomų kortelių bibliotekų ar debesijos paslaugų; ne oficialus Home Assistant produktas.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
