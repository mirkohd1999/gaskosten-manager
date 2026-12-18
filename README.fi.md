<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Saksankielinen README on alkuperäinen. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Kaasukulut yhdellä silmäyksellä suoraan Home Assistantissa.**

Seuraa kulutusta ja budjettia sekä arvioi kuukauden ja kalenterivuoden kustannukset.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Sisältö

- [Ominaisuudet](#funktionen)
- [Asennus](#installation)
- [Kojelauta](#dashboard)
- [Kustannuslaskenta](#kostenberechnung)
- [Kielet ja valuutat](#sprachen-und-währungen)
- [Vianmääritys](#fehlerbehebung)
- [Päivitykset ja tuki](#aktualisierungen-und-support)
- [Lisenssi](#lizenz)

<a name="funktionen"></a>

## Ominaisuudet

| Kuluerittely | Ominaisuudet |
| --- | --- |
| Tämän päivän kaasukulut | Päivän kulut, kuukausisummat ja enintään 12 kuukauden historia. |
| Kuukausittainen kaasubudjetti | Kuukausierä tai oma budjetti, jäljellä oleva summa ja väri-ilmaisin. |
| Kiinteä maksu | Kiinteä päivä-, kuukausi- tai vuosimaksu ja Energiasta tallennetut kustannukset. |
| Kustannusennuste | Kuukausi- ja vuosiennuste sekä jäljellä oleva budjetti tai ylitys. |
| Laskutuskausi | Arvioidut laskutuskauden kulut · Arvioitu palautus / Arvioitu lisämaksu · Suositeltu kuukausierä |
| Kojelauta | Graafinen editori, vaalea ja tumma teema, mobiilinäkymä. |
| Kielet ja valuutat | 42 kielikoodia ja erillinen valuutta. |

<a name="installation"></a>

## Asennus

### Vaatimukset

Määritä kaasunkulutus ja kaasukulut Energia-näkymässä. Lisäapureita tai asetuksia Laitteet ja palvelut -osiossa ei tarvita.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Marketplacen kautta

Avaa Asetukset → Marketplace, etsi Gaskosten Manager, asenna ja päivitä selain näppäimillä Ctrl+F5.

### Mukautettu tietovarasto

Jos projekti ei näy, käytä Asetukset → Marketplace → Lisää linkillä tai HACS:n mukautettuja tietovarastoja. Valitse Kojelauta.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Manuaalinen asennus

Lataa [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) ja tallenna polkuun `/config/www/gaskosten-manager/gaskosten-manager.js`. Käynnistä Home Assistant uudelleen, jos www on juuri luotu. Lisää `/local/gaskosten-manager/gaskosten-manager.js` JavaScript-moduulina kohdassa Asetukset → Kojelaudat → Resurssit ja päivitä selain. Älä yhdistä manuaalista ja Marketplace-asennusta.

<a name="dashboard"></a>

## Kojelauta

Muokkaa kojelautaa, lisää Gaskosten Manager ja tallenna. Aseta kuukausierä tai budjetti, kiinteä maksu, jakso ja valuutta. Ilmaisin on vihreä alle 80 %, oranssi 80 %:sta alkaen ja punainen budjetin ylittyessä.

### Esikatselu

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Esikatselu" width="420"></p>

### Gaskosten Manager

Kuukausiennuste kertoo päättyneiden päivien (vähintään kolme kokonaista päivää) keskimääräisen kulutusmaksun kuukauden päivien määrällä ja lisää kiinteän maksun. Vuosiennuste laskee toteutuneet edelliset kuukaudet yhteen ja arvioi loput samalla keskiarvolla ja kiinteillä maksuilla. Vuosibudjetti on 12 kuukausibudjettia. Puuttuvia tietoja ei keksitä; sää, lämmityskausi ja hinnat vaikuttavat kuluihin.

Aseta halutessasi laskutuskauden aloituspäivä editorissa (`billing_start`, muoto `YYYY-MM-DD`). Kausi toistuu 12 kuukauden välein; karkauspäivä muuttuu muina vuosina 28. helmikuuksi. Laskutusennuste näkyy kustannusennusteessa. Maksutila näyttää arvioidun palautuksen tai lisämaksun sekä suositellun kuukausierän (kahdestoistaosa arvioiduista kuluista, pyöristettynä ylöspäin pienimpään valuuttayksikköön). Budjettitila näyttää vain arvioidut kulut. Ilman päivämäärää näkymä pysyy ennallaan.

Ennustetta ei ole: tarvitaan vähintään kolme päättynyttä päivää ja kattavat kustannustilastot kauden alusta. Lineaarinen arvio päättyneistä päivistä; perusmaksu suhteutetaan aikaan. Maksutilassa oletetaan kaksitoista nykyistä kuukausierää, ei toteutuneita maksuja.

<details>
<summary>Valinnaiset YAML-esimerkit</summary>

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

Kiinteän maksun jakso: `day`, `month` tai `year`. Budjettityyppi: `payment` tai `budget`. Tyhjä valuutta käyttää Home Assistantin valuuttaa. `kostensensor` voi osoittaa oman kustannustilaston. Vanhat asetukset toimivat edelleen.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Kustannuslaskenta

| Kuluerittely | EUR |
| --- | ---: |
| Kuukausierä | 120,00 € |
| Kiinteä kuukausimaksu | 12,50 € |
| Kulutusbudjetti | 107,50 € |
| Kulutuskustannukset | 30,00 € |
| Kuukauden kokonaiskulut | **42,50 €** |
| Jäljellä | **77,50 €** |
| Budjetin käyttö | 27,91 % |

Kokonaiskulu on tallennettu kulutusmaksu plus kiinteä maksu; älä laske maksua kahdesti. Kulutusbudjetti on kuukausibudjetti miinus kiinteä maksu. Päivämaksu kerrotaan kalenteripäivillä, vuosimaksu jaetaan kahdellatoista. m³-mittari ja kWh-hinta voivat edellyttää muunnosta lämpöarvolla ja muuntokertoimella. Tilastot päivittyvät noin viiden minuutin välein ja voivat viipyä.

<a name="sprachen-und-währungen"></a>

## Kielet ja valuutat

Kortti ja editori seuraavat Home Assistantin kieltä (42 koodia, kaikki 24 EU:n virallista kieltä). Varakieli on englanti. Valuutan on vastattava tallennettuja kuluja; ei valuuttamuunnosta. Kaikkia käännöksiä ei ole tarkistettu äidinkielisillä puhujilla.

<details>
<summary>42 · Kielet ja valuutat</summary>

valkovenäjä (`be`), bulgaria (`bg`), bosnia (`bs`), katalaani (`ca`), tšekki (`cs`), kymri (`cy`), tanska (`da`), saksa (`de`), kreikka (`el`), englanti (`en`), espanja (`es`), viro (`et`), baski (`eu`), suomi (`fi`), ranska (`fr`), iiri (`ga`), galicia (`gl`), kroatia (`hr`), unkari (`hu`), islanti (`is`), italia (`it`), luxemburg (`lb`), liettua (`lt`), latvia (`lv`), makedonia (`mk`), malta (`mt`), norjan bokmål (`nb`), hollanti (`nl`), norjan nynorsk (`nn`), norja (`no`), puola (`pl`), portugali (`pt`), romania (`ro`), venäjä (`ru`), slovakki (`sk`), sloveeni (`sl`), albania (`sq`), serbia (`sr`), serbia (latinalainen) (`sr-latn`), ruotsi (`sv`), turkki (`tr`), ukraina (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Vianmääritys

- Ominaisuus puuttuu: tarkista versio ja päivitä selain.
- Kuluja ei näy: tarkista kaasu Energia-näkymässä.
- Ei kuukausiennustetta: tarkista kolme kokonaista päivää.
- Ei vuosiennustetta: tarkista aiemmat kuukaudet.
- Virheellinen kulu: tarkista valuutta, hinta, yksikkö ja kiinteä maksu.

<a name="aktualisierungen-und-support"></a>

## Päivitykset ja tuki

Päivitykset löytyvät Asetukset → Päivitykset. Manuaalisessa asennuksessa korvaa JavaScript-tiedosto.

- [Päivitykset ja tuki](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Lisenssi

Itsenäinen MIT-lisensoitu yhteisöprojekti ilman ylimääräisiä korttikirjastoja tai pilvipalveluja; ei Home Assistantin virallinen tuote.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
