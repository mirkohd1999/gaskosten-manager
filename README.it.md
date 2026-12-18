<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Il README tedesco è il riferimento. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**I tuoi costi del gas a colpo d’occhio, direttamente in Home Assistant.**

Controlla i costi e il budget e stima la spesa per il mese e l’anno solare.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Indice

- [Funzionalità](#funktionen)
- [Installazione](#installation)
- [Dashboard](#dashboard)
- [Calcolo dei costi](#kostenberechnung)
- [Lingue e valute](#sprachen-und-währungen)
- [Risoluzione dei problemi](#fehlerbehebung)
- [Aggiornamenti e supporto](#aktualisierungen-und-support)
- [Licenza](#lizenz)

<a name="funktionen"></a>

## Funzionalità

| Dettaglio costi | Funzionalità |
| --- | --- |
| Costo del gas oggi | Costi giornalieri, mensili e storico fino a dodici mesi. |
| Budget mensile del gas | Rata mensile o budget personalizzato con saldo e indicatore colorato. |
| Quota fissa | Quota fissa giornaliera, mensile o annuale e costi registrati in Energia. |
| Previsione dei costi | Previsioni mensili e annuali con saldo o superamento. |
| Periodo di fatturazione | Costo stimato del periodo · Rimborso stimato / Conguaglio stimato da pagare · Rata mensile consigliata |
| Dashboard | Editor grafico, temi chiaro e scuro, layout mobile. |
| Lingue e valute | 42 codici lingua e valuta indipendente. |

<a name="installation"></a>

## Installazione

### Requisiti

Configura consumo e costi del gas nella dashboard Energia. L’estensione non richiede helper aggiuntivi o configurazione in Dispositivi e servizi.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Dal Marketplace

Apri Impostazioni → Marketplace, cerca Gaskosten Manager, installalo e aggiorna il browser con Ctrl+F5.

### Repository personalizzato

Se il progetto non compare, usa Impostazioni → Marketplace → Aggiungi tramite link o i repository personalizzati HACS. Seleziona Dashboard.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Installazione manuale

Scarica [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) e salvalo in `/config/www/gaskosten-manager/gaskosten-manager.js`. Riavvia Home Assistant se hai appena creato www. In Impostazioni → Dashboard → Risorse aggiungi `/local/gaskosten-manager/gaskosten-manager.js` come modulo JavaScript, poi aggiorna. Non usare insieme installazione manuale e Marketplace.

<a name="dashboard"></a>

## Dashboard

Modifica una dashboard, aggiungi Gaskosten Manager e salva. Imposta rata o budget mensile, quota fissa, periodo e valuta. L’indicatore è verde sotto l’80%, arancione dall’80% e rosso se il budget è superato.

### Anteprima

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Anteprima" width="420"></p>

### Gaskosten Manager

La previsione mensile usa la media dei costi di consumo dei giorni conclusi (almeno tre giorni completi), moltiplicata per i giorni del mese, più la quota fissa. La previsione annuale somma i mesi precedenti registrati e stima quelli rimanenti con tale media e le relative quote fisse. Il budget annuale è dodici volte quello mensile. Non vengono inventati dati mancanti; meteo, riscaldamento e tariffe possono incidere sui costi.

Facoltativo: imposta la data di inizio fatturazione nell’editor (`billing_start`, formato `YYYY-MM-DD`). Il periodo si rinnova ogni dodici mesi; il 29 febbraio diventa il 28 negli anni non bisestili. La previsione di fatturazione appare nelle previsioni dei costi. In modalità rata mostra il rimborso o il conguaglio stimato e la rata consigliata (un dodicesimo del costo previsto, arrotondato per eccesso all’unità monetaria minima). In modalità budget mostra solo il costo previsto. Senza data la visualizzazione non cambia.

Previsione non disponibile: servono almeno tre giorni conclusi e statistiche dei costi complete dall'inizio del periodo. Stima lineare dai giorni conclusi; quota fissa proporzionale. La modalità rate presume dodici rate mensili attuali, non i pagamenti effettivi.

<details>
<summary>Esempi YAML facoltativi</summary>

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

Periodo della quota fissa: `day`, `month` o `year`. Tipo di `budget`: `payment` o `budget`. Una valuta vuota usa quella di Home Assistant. `kostensensor` indica una statistica dei costi personalizzata. Le configurazioni esistenti sono compatibili.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Calcolo dei costi

| Dettaglio costi | EUR |
| --- | ---: |
| Rata mensile | 120,00 € |
| Quota fissa mensile | 12,50 € |
| Budget di consumo | 107,50 € |
| Costo dei consumi | 30,00 € |
| Costo mensile totale | **42,50 €** |
| Restano | **77,50 €** |
| Utilizzo del budget | 27,91 % |

Il totale è il costo di consumo registrato più la quota fissa: non contarla due volte. Il budget di consumo è il budget mensile meno la quota fissa. La quota giornaliera è moltiplicata per i giorni di calendario, quella annuale divisa per dodici. Un contatore in m³ con tariffa in kWh può richiedere conversione mediante potere calorifico e coefficiente. Le statistiche si aggiornano ogni cinque minuti circa e possono essere ritardate.

<a name="sprachen-und-währungen"></a>

## Lingue e valute

Scheda ed editor seguono la lingua di Home Assistant (42 codici, comprese le 24 lingue ufficiali UE). Inglese come ripiego. La valuta deve coincidere con quella dei dati: nessuna conversione. Le traduzioni non sono tutte revisionate da madrelingua.

<details>
<summary>42 · Lingue e valute</summary>

bielorusso (`be`), bulgaro (`bg`), bosniaco (`bs`), catalano (`ca`), ceco (`cs`), gallese (`cy`), danese (`da`), tedesco (`de`), greco (`el`), inglese (`en`), spagnolo (`es`), estone (`et`), basco (`eu`), finlandese (`fi`), francese (`fr`), irlandese (`ga`), galiziano (`gl`), croato (`hr`), ungherese (`hu`), islandese (`is`), italiano (`it`), lussemburghese (`lb`), lituano (`lt`), lettone (`lv`), macedone (`mk`), maltese (`mt`), norvegese bokmål (`nb`), olandese (`nl`), norvegese nynorsk (`nn`), norvegese (`no`), polacco (`pl`), portoghese (`pt`), rumeno (`ro`), russo (`ru`), slovacco (`sk`), sloveno (`sl`), albanese (`sq`), serbo (`sr`), serbo (latino) (`sr-latn`), svedese (`sv`), turco (`tr`), ucraino (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Risoluzione dei problemi

- Funzione mancante: controlla la versione e aggiorna il browser.
- Nessun costo: verifica il gas in Energia.
- Nessuna previsione mensile: verifica tre giorni completi.
- Nessuna previsione annuale: verifica i mesi precedenti.
- Costo errato: verifica valuta, tariffa, unità e quota fissa.

<a name="aktualisierungen-und-support"></a>

## Aggiornamenti e supporto

Gli aggiornamenti sono in Impostazioni → Aggiornamenti. Per l’installazione manuale sostituisci il file JavaScript.

- [Aggiornamenti e supporto](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licenza

Progetto indipendente della comunità con licenza MIT, senza librerie aggiuntive per le schede o servizi cloud, non affiliato a Home Assistant.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
