<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

# 🔥 Gaskosten Manager

**Your gas costs at a glance – directly in Home Assistant.**

Keep track of your gas usage and budget and estimate gas costs for the current month and calendar year.

[![Latest version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Total downloads](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Latest version downloads](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![License: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript validation](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS validation](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Language codes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Open in Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Contents

- [Features](#features)
- [Installation](#installation)
- [Dashboard](#dashboard)
- [Cost calculation](#cost-calculation)
- [Languages and currencies](#languages-and-currencies)
- [Troubleshooting](#troubleshooting)
- [Updates and support](#updates-and-support)
- [License](#license)

## Features

| Area | Features |
| --- | --- |
| Gas costs | Today's costs, monthly total costs and up to twelve months with available statistics |
| Budget | Monthly payment or custom gas budget, remaining budget and color-coded indicator |
| Gas tariff | Daily, monthly or annual fixed fee; recorded costs from the Energy dashboard |
| Forecast | Estimated monthly and annual costs, remaining budget, and optional annual billing period with refund, additional payment and suggested monthly payment |
| Dashboard | Visual card editor, light and dark themes, compact smartphone layout |
| Languages | Automatic language selection with 42 language codes and independent currency selection |

**Limitations:** Forecasts are estimates. Missing or contradictory statistics are not replaced with invented measurements.

## Installation

### Requirements

- Home Assistant with a configured [Energy dashboard](https://www.home-assistant.io/docs/energy/)
- Recorded gas costs for cost displays and forecasts
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/) or HACS for the recommended installation

Gaskosten Manager is installed as a **dashboard extension**. No additional helpers or Devices & services setup are needed.

### Marketplace

1. Open **Settings → Marketplace** or use the installation button above.
2. Search for **Gaskosten Manager**, open the result and select **Install**.
3. Refresh your browser with **Ctrl + F5** and add the card to your dashboard.

### Custom repository

If the project does not appear in the search, open **Settings → Marketplace → Add via link** and enter:

```text
https://github.com/mirkohd1999/gaskosten-manager
```

Connect your GitHub account if prompted. Select **Dashboard** if necessary, then install. HACS also supports adding this URL as a custom Dashboard repository.

### Manual installation

1. Download [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js).
2. Save it to `/config/www/gaskosten-manager/gaskosten-manager.js`. If you just created `www`, restart Home Assistant.
3. Open **Settings → Dashboards → ⋮ → Resources** and add `/local/gaskosten-manager/gaskosten-manager.js` as a **JavaScript module**. Enable advanced mode if needed.
4. Refresh the browser with **Ctrl + F5**.

Only register the JavaScript file once. Do not mix manual and Marketplace-managed installations.

## Dashboard

1. Open a dashboard and select **Edit → Add card**.
2. Choose **Gaskosten Manager**.
3. Configure and save the card.

| Card | Content |
| --- | --- |
| **Gaskosten Manager** | Gas costs, budget indicator, cost details, monthly and annual forecast and monthly overview |

### Preview

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – illustrative dashboard preview" width="420"></p>

### Gaskosten Manager

Choose the monthly payment or budget, fixed fee and its period, and currency in the card editor. The card reads gas costs from the Energy dashboard. The budget indicator is green below 80%, orange from 80% and red when the budget is exceeded.

The expandable cost forecast is enabled by default. It requires at least three completed days of complete cost data in the current month and excludes today's incomplete data. The annual forecast additionally requires recorded costs for all preceding months of the calendar year. The annual budget is twelve times the current monthly budget.

Optionally set **Billing start** in the card editor. The billing period repeats automatically every twelve months; February 29 becomes February 28 in non-leap years. The additional billing forecast appears under **Cost forecast**. Payment mode shows the estimated refund or additional payment and suggested monthly payment. Budget mode shows only projected billing costs. No start date leaves the display unchanged.

<details>
<summary>Optional YAML examples</summary>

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

Fixed fee period: `day`, `month` or `year`. Budget type: `payment` or `budget`. An empty currency uses Home Assistant's currency. Existing configurations remain compatible. Optional `billing_start` accepts a date formatted as `YYYY-MM-DD`. Optionally use `kostensensor` to select a custom cost statistic.

For manual YAML resource management:

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

For a Marketplace installation using YAML resources, use the resource entry shown by the installer instead.

</details>

## Cost calculation

| Example | Amount |
| --- | ---: |
| Monthly payment | €120.00 |
| Monthly fixed fee | €12.50 |
| Consumption budget | €107.50 |
| Usage costs so far | €30.00 |
| Total costs | **€42.50** |
| Remaining budget | **€77.50** |
| Budget usage | 27.91% |

Total costs are recorded gas usage costs plus the fixed fee. Do not include the fixed fee twice. Daily fixed fees are multiplied by the number of calendar days; annual fees are divided by twelve.

<details>
<summary>Calculation and data quality</summary>

- The consumption budget is the monthly budget minus the monthly fixed fee.
- The monthly forecast multiplies the average usage cost of all completed days by the days in the month and adds the monthly fixed fee. The difference from the payment is the estimated remaining budget or overrun.
- The annual forecast adds recorded usage costs from completed preceding months to the estimated usage costs of the current and remaining months, using the current daily average. Fixed fees are included for each calendar month; the annual budget equals twelve monthly budgets.
- The billing forecast requires at least three completed days and complete daily cost statistics since the start of the active billing period. The fixed fee is prorated. It assumes twelve payments at the current monthly amount; actual payments and previous changes are not known. The suggested payment is one twelfth of projected billing costs, rounded up to the smallest currency unit, with a minimum of zero.
- Forecasts are not gas bills. Actual costs may vary considerably depending on weather, tariffs and usage.
- Historical fixed fees use current configuration. The tariff must match the sensor unit: a volume meter (m³) with a tariff per kWh may need prior conversion using calorific value and conversion factor.
- Statistics refresh approximately every five minutes. Recorder data may be delayed.

</details>

## Languages and currencies

The card and editor follow Home Assistant's selected language. All 42 language codes, including the 24 official EU languages, are supported.

<details>
<summary>Supported languages</summary>

Albanian, Basque, Belarusian, Bosnian, Bulgarian, Catalan, Croatian, Czech, Danish, Dutch, English, Estonian, Finnish, French, Galician, German, Greek, Hungarian, Icelandic, Irish, Italian, Latvian, Lithuanian, Luxembourgish, Macedonian, Maltese, Norwegian (Bokmål and Nynorsk), Polish, Portuguese, Romanian, Russian, Serbian (Cyrillic and Latin), Slovak, Slovenian, Spanish, Swedish, Turkish, Ukrainian and Welsh. The Norwegian code `no` is also supported.

</details>

Unsupported languages fall back to English. Translations are checked for completeness but have not all been reviewed by native speakers. Currency can be selected independently of the language and must match recorded cost values; no currency conversion is performed.

## Troubleshooting

| Problem | Solution |
| --- | --- |
| New features missing | Verify the installed extension and refresh with **Ctrl + F5** |
| No gas costs | Check gas usage and cost configuration in the Energy dashboard |
| No forecast | Check complete gas cost statistics for at least three completed days this month |
| No annual forecast | Check cost statistics for preceding completed months |
| No billing forecast | Check the start date and complete daily statistics since billing began |
| Incorrect currency or amount | Check currency, gas tariff, sensor units and fixed fee |

## Updates and support

Find updates under **Settings → Updates**. For a manual installation, replace the JavaScript file yourself.

- [Latest release and downloads](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [Changelog](CHANGELOG.md)
- [Report bugs or request features](https://github.com/mirkohd1999/gaskosten-manager/issues)

## License

Developed independently by [mirkohd1999](https://github.com/mirkohd1999) with JavaScript and Home Assistant APIs. No additional card libraries or cloud services are necessary. Automated logic and localization tests support development.

This independent community project is distributed under the [MIT license](LICENSE); it is not an official Home Assistant product.
