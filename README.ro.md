<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> README în germană este referința. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Costurile gazului dintr-o privire, direct în Home Assistant.**

Urmărește consumul și bugetul și estimează costurile lunii și anului calendaristic.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Cuprins

- [Funcții](#funktionen)
- [Instalare](#installation)
- [Tablou de bord](#dashboard)
- [Calculul costurilor](#kostenberechnung)
- [Limbi și monede](#sprachen-und-währungen)
- [Depanare](#fehlerbehebung)
- [Actualizări și asistență](#aktualisierungen-und-support)
- [Licență](#lizenz)

<a name="funktionen"></a>

## Funcții

| Detalii costuri | Funcții |
| --- | --- |
| Costurile gazului astăzi | Costurile zilei, totaluri lunare și istoric de până la douăsprezece luni. |
| Buget lunar pentru gaz | Avans lunar sau buget propriu cu sold și indicator colorat. |
| Taxă fixă | Taxă fixă zilnică, lunară sau anuală și costuri înregistrate în tabloul Energie. |
| Prognoză a costurilor | Prognoze lunare și anuale, sold estimat sau depășire. |
| Perioadă de facturare | Cost estimat al perioadei · Rambursare estimată / Plată suplimentară estimată · Rată lunară recomandată |
| Tablou de bord | Editor grafic, teme luminoase și întunecate, afișare mobilă. |
| Limbi și monede | 42 de coduri de limbă și alegerea independentă a monedei. |

<a name="installation"></a>

## Instalare

### Cerințe

Configurează consumul și costurile gazului în tabloul Energie. Nu sunt necesari asistenți suplimentari sau configurare în Dispozitive și servicii.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Prin Marketplace

Deschide Setări → Marketplace, caută Gaskosten Manager, instalează și reîmprospătează browserul cu Ctrl+F5.

### Depozit personalizat

Dacă proiectul nu apare, folosește Setări → Marketplace → Adaugă prin link sau depozitele personalizate HACS. Selectează Tablou de bord.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Instalare manuală

Descarcă [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) și salvează în `/config/www/gaskosten-manager/gaskosten-manager.js`. Repornește Home Assistant dacă ai creat acum www. În Setări → Tablouri de bord → Resurse adaugă `/local/gaskosten-manager/gaskosten-manager.js` ca modul JavaScript și reîmprospătează. Nu combina instalarea manuală cu Marketplace.

<a name="dashboard"></a>

## Tablou de bord

Editează un tablou, adaugă Gaskosten Manager și salvează. Setează avansul sau bugetul lunar, taxa fixă, perioada și moneda. Indicatorul este verde sub 80%, portocaliu de la 80% și roșu la depășirea bugetului.

### Previzualizare

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Previzualizare" width="420"></p>

### Gaskosten Manager

Prognoza lunară înmulțește costul mediu de consum al zilelor încheiate (cel puțin trei zile complete) cu numărul de zile din lună și adaugă taxa fixă. Cea anuală însumează lunile anterioare înregistrate și estimează lunile rămase cu această medie și taxele corespunzătoare. Bugetul anual este de douăsprezece ori bugetul lunar. Datele lipsă nu sunt inventate; vremea, sezonul de încălzire și tarifele pot modifica cheltuielile.

Opțional setează data de început a facturării în editor (`billing_start`, format `YYYY-MM-DD`). Perioada se repetă la fiecare douăsprezece luni; 29 februarie devine 28 februarie în anii nebisecți. Prognoza de facturare apare în prognoza costurilor. Modul ratelor afișează rambursarea sau plata suplimentară estimată și rata lunară recomandată (o doisprezecime din costul estimat, rotunjită în sus la cea mai mică unitate monetară). Modul buget afișează numai costurile estimate. Fără dată, afișarea nu se schimbă.

Prognoză indisponibilă: sunt necesare cel puțin trei zile încheiate și statistici complete ale costurilor de la începutul perioadei. Estimare liniară din zilele încheiate; tarif fix proporțional. Modul ratelor presupune douăsprezece rate lunare actuale, nu plăți efective.

<details>
<summary>Exemple YAML opționale</summary>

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

Perioada taxei fixe: `day`, `month` sau `year`. Tipul bugetului: `payment` sau `budget`. Moneda necompletată folosește moneda Home Assistant. `kostensensor` poate indica o statistică de cost personalizată. Configurațiile existente rămân compatibile.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Calculul costurilor

| Detalii costuri | EUR |
| --- | ---: |
| Avans lunar | 120,00 EUR |
| Taxă fixă lunară | 12,50 EUR |
| Buget de consum | 107,50 EUR |
| Costul consumului | 30,00 EUR |
| Costuri lunare totale | **42,50 EUR** |
| Au rămas | **77,50 EUR** |
| Utilizarea bugetului | 27,91 % |

Costul total este costul consumului înregistrat plus taxa fixă; nu o calcula de două ori. Bugetul de consum este bugetul lunar minus taxa fixă. Taxa zilnică se înmulțește cu zilele calendaristice, cea anuală se împarte la douăsprezece. Un contor în m³ și un tarif per kWh pot necesita conversie pe baza puterii calorifice și a unui factor. Statisticile se actualizează aproximativ la cinci minute și pot avea întârzieri.

<a name="sprachen-und-währungen"></a>

## Limbi și monede

Cardul și editorul urmează limba Home Assistant (42 de coduri, inclusiv toate cele 24 de limbi oficiale UE). Engleza este limba de rezervă. Moneda trebuie să corespundă datelor; nu are loc conversia valutară. Nu toate traducerile au fost revizuite de vorbitori nativi.

<details>
<summary>42 · Limbi și monede</summary>

belarusă (`be`), bulgară (`bg`), bosniacă (`bs`), catalană (`ca`), cehă (`cs`), galeză (`cy`), daneză (`da`), germană (`de`), greacă (`el`), engleză (`en`), spaniolă (`es`), estonă (`et`), bască (`eu`), finlandeză (`fi`), franceză (`fr`), irlandeză (`ga`), galiciană (`gl`), croată (`hr`), maghiară (`hu`), islandeză (`is`), italiană (`it`), luxemburgheză (`lb`), lituaniană (`lt`), letonă (`lv`), macedoneană (`mk`), malteză (`mt`), norvegiană bokmål (`nb`), neerlandeză (`nl`), norvegiană nynorsk (`nn`), norvegiană (`no`), poloneză (`pl`), portugheză (`pt`), română (`ro`), rusă (`ru`), slovacă (`sk`), slovenă (`sl`), albaneză (`sq`), sârbă (`sr`), sârbă (latină) (`sr-latn`), suedeză (`sv`), turcă (`tr`), ucraineană (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Depanare

- Funcție lipsă: verifică versiunea și reîmprospătează browserul.
- Fără costuri: verifică gazul în Energie.
- Fără prognoză lunară: verifică trei zile complete.
- Fără prognoză anuală: verifică lunile precedente.
- Cost incorect: verifică moneda, tariful, unitatea și taxa fixă.

<a name="aktualisierungen-und-support"></a>

## Actualizări și asistență

Actualizările sunt în Setări → Actualizări. Pentru instalarea manuală înlocuiește fișierul JavaScript.

- [Actualizări și asistență](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licență

Proiect comunitar independent sub licență MIT, fără biblioteci de carduri suplimentare sau servicii cloud; nu este produs oficial Home Assistant.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
