<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Vācu README ir oriģināls. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Gāzes izmaksas vienuviet, tieši Home Assistant.**

Sekojiet patēriņam un budžetam un novērtējiet mēneša un kalendārā gada izmaksas.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Saturs

- [Funkcijas](#funktionen)
- [Instalēšana](#installation)
- [Informācijas panelis](#dashboard)
- [Izmaksu aprēķins](#kostenberechnung)
- [Valodas un valūtas](#sprachen-und-währungen)
- [Problēmu novēršana](#fehlerbehebung)
- [Atjauninājumi un atbalsts](#aktualisierungen-und-support)
- [Licence](#lizenz)

<a name="funktionen"></a>

## Funkcijas

| Izmaksu detaļas | Funkcijas |
| --- | --- |
| Šodienas gāzes izmaksas | Dienas izmaksas, mēneša kopsummas un vēsture līdz divpadsmit mēnešiem. |
| Mēneša gāzes budžets | Mēneša avanss vai savs budžets ar atlikumu un krāsu indikatoru. |
| Fiksētā maksa | Dienas, mēneša vai gada fiksētā maksa un Enerģijas panelī reģistrētās izmaksas. |
| Izmaksu prognoze | Mēneša un gada prognoze ar budžeta atlikumu vai pārsniegumu. |
| Norēķinu periods | Paredzamās perioda izmaksas · Paredzamā atmaksa / Paredzamā piemaksa · Ieteicamais mēneša maksājums |
| Informācijas panelis | Grafisks redaktors, gaišs un tumšs motīvs, mobilais skats. |
| Valodas un valūtas | 42 valodu kodi un neatkarīga valūtas izvēle. |

<a name="installation"></a>

## Instalēšana

### Prasības

Konfigurējiet gāzes patēriņu un izmaksas Enerģijas panelī. Nav vajadzīgi papildu palīgi vai iestatījumi sadaļā Ierīces un pakalpojumi.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Izmantojot Marketplace

Atveriet Iestatījumi → Marketplace, meklējiet Gaskosten Manager, instalējiet un atsvaidziniet pārlūku ar Ctrl+F5.

### Pielāgota krātuve

Ja projekts neparādās, izmantojiet Iestatījumi → Marketplace → Pievienot ar saiti vai pielāgotās HACS krātuves. Izvēlieties Informācijas panelis.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Manuāla instalēšana

Lejupielādējiet [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) un saglabājiet `/config/www/gaskosten-manager/gaskosten-manager.js`. Restartējiet Home Assistant, ja www mape izveidota tikko. Iestatījumi → Paneļi → Resursi pievienojiet `/local/gaskosten-manager/gaskosten-manager.js` kā JavaScript moduli un atsvaidziniet. Nekombinējiet manuālo un Marketplace instalāciju.

<a name="dashboard"></a>

## Informācijas panelis

Rediģējiet paneli, pievienojiet Gaskosten Manager un saglabājiet. Iestatiet mēneša avansu vai budžetu, fiksēto maksu, periodu un valūtu. Indikators ir zaļš zem 80 %, oranžs no 80 %, sarkans, pārsniedzot budžetu.

### Priekšskatījums

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Priekšskatījums" width="420"></p>

### Gaskosten Manager

Mēneša prognoze reizina pabeigto dienu (vismaz trīs pilnu dienu) vidējās patēriņa izmaksas ar mēneša dienu skaitu un pieskaita fiksēto maksu. Gada prognoze summē reģistrētos iepriekšējos mēnešus un aprēķina atlikušos ar šo vidējo un atbilstošajām maksām. Gada budžets ir divpadsmit mēneša budžeti. Trūkstošie dati netiek izdomāti; laikapstākļi, apkures sezona un tarifi var mainīt izmaksas.

Pēc izvēles redaktorā iestatiet norēķinu sākuma datumu (`billing_start`, formāts `YYYY-MM-DD`). Periods atkārtojas ik pēc divpadsmit mēnešiem; 29. februāris negaros gados kļūst par 28. februāri. Norēķinu prognoze redzama izmaksu prognozē. Maksājumu režīmā tiek rādīta paredzamā atmaksa vai piemaksa un ieteicamais mēneša maksājums (divpadsmitā daļa no paredzamajām izmaksām, noapaļota uz augšu līdz mazākajai valūtas vienībai). Budžeta režīmā redzamas tikai paredzamās izmaksas. Bez datuma skats nemainās.

Prognoze nav pieejama: nepieciešamas vismaz trīs pabeigtas dienas un pilnīga izmaksu statistika no perioda sākuma. Lineāra aplēse no pabeigtajām dienām; fiksētā maksa proporcionāla laikam. Maksājumu režīmā pieņem divpadsmit pašreizējos mēneša maksājumus, ne faktiskos maksājumus.

<details>
<summary>Neobligāti YAML piemēri</summary>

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

Fiksētās maksas periods: `day`, `month` vai `year`. Budžeta veids: `payment` vai `budget`. Tukša valūta izmanto Home Assistant valūtu. `kostensensor` ļauj norādīt pielāgotu izmaksu statistiku. Esošās konfigurācijas paliek saderīgas.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Izmaksu aprēķins

| Izmaksu detaļas | EUR |
| --- | ---: |
| Mēneša avanss | 120,00 € |
| Fiksētā mēneša maksa | 12,50 € |
| Patēriņa budžets | 107,50 € |
| Patēriņa izmaksas | 30,00 € |
| Kopējās mēneša izmaksas | **42,50 €** |
| Atlikuši | **77,50 €** |
| Budžeta izmantojums | 27,91 % |

Kopējās izmaksas = reģistrētās patēriņa izmaksas + fiksētā maksa; neuzskaitiet to divreiz. Patēriņa budžets = mēneša budžets mīnus maksa. Dienas maksu reizina ar kalendāra dienām, gada dala ar divpadsmit. Skaitītājam m³ un tarifam par kWh var būt vajadzīgs pārrēķins ar siltumspēju un koeficientu. Statistika atjaunojas aptuveni ik pēc piecām minūtēm un var kavēties.

<a name="sprachen-und-währungen"></a>

## Valodas un valūtas

Karte un redaktors seko Home Assistant valodai (42 kodi, arī visas 24 ES oficiālās valodas). Rezerves valoda ir angļu. Valūtai jāatbilst statistikai; nav valūtas konvertēšanas. Ne visus tulkojumus pārbaudījuši dzimtās valodas lietotāji.

<details>
<summary>42 · Valodas un valūtas</summary>

baltkrievu (`be`), bulgāru (`bg`), bosniešu (`bs`), katalāņu (`ca`), čehu (`cs`), velsiešu (`cy`), dāņu (`da`), vācu (`de`), grieķu (`el`), angļu (`en`), spāņu (`es`), igauņu (`et`), basku (`eu`), somu (`fi`), franču (`fr`), īru (`ga`), galisiešu (`gl`), horvātu (`hr`), ungāru (`hu`), islandiešu (`is`), itāļu (`it`), luksemburgiešu (`lb`), lietuviešu (`lt`), latviešu (`lv`), maķedoniešu (`mk`), maltiešu (`mt`), norvēģu bukmols (`nb`), holandiešu (`nl`), jaunnorvēģu (`nn`), norvēģu (`no`), poļu (`pl`), portugāļu (`pt`), rumāņu (`ro`), krievu (`ru`), slovāku (`sk`), slovēņu (`sl`), albāņu (`sq`), serbu (`sr`), serbu (latīņu) (`sr-latn`), zviedru (`sv`), turku (`tr`), ukraiņu (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Problēmu novēršana

- Trūkst funkcijas: pārbaudiet versiju un atsvaidziniet pārlūku.
- Nav izmaksu: pārbaudiet gāzi Enerģijas panelī.
- Nav mēneša prognozes: pārbaudiet trīs pilnas dienas.
- Nav gada prognozes: pārbaudiet iepriekšējos mēnešus.
- Nepareizas izmaksas: pārbaudiet valūtu, tarifu, vienību un maksu.

<a name="aktualisierungen-und-support"></a>

## Atjauninājumi un atbalsts

Atjauninājumi atrodami Iestatījumi → Atjauninājumi. Manuālā instalācijā aizstājiet JavaScript failu.

- [Atjauninājumi un atbalsts](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licence

Neatkarīgs kopienas projekts ar MIT licenci, bez papildu karšu bibliotēkām vai mākoņpakalpojumiem; nav oficiāls Home Assistant produkts.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
