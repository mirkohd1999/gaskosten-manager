<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Немският README е референтният текст. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Разходите за газ с един поглед, директно в Home Assistant.**

Следете потреблението и бюджета и прогнозирайте разходите за месеца и календарната година.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Съдържание

- [Функции](#funktionen)
- [Инсталация](#installation)
- [Табло](#dashboard)
- [Изчисляване на разходите](#kostenberechnung)
- [Езици и валути](#sprachen-und-währungen)
- [Отстраняване на проблеми](#fehlerbehebung)
- [Актуализации и поддръжка](#aktualisierungen-und-support)
- [Лиценз](#lizenz)

<a name="funktionen"></a>

## Функции

| Разбивка на разходите | Функции |
| --- | --- |
| Днешни разходи за газ | Дневни разходи, месечни суми и история до дванадесет месеца. |
| Месечен бюджет за газ | Месечна вноска или собствен бюджет със салдо и цветен индикатор. |
| Фиксирана такса | Фиксирана такса на ден, месец или година и записани разходи от Енергия. |
| Прогноза на разходите | Месечна и годишна прогноза с остатък или превишение. |
| Отчетен период | Прогнозна стойност за периода · Прогнозно възстановяване / Прогнозно доплащане · Препоръчителна месечна вноска |
| Табло | Графичен редактор, светла и тъмна тема, мобилен изглед. |
| Езици и валути | 42 езикови кода и независим избор на валута. |

<a name="installation"></a>

## Инсталация

### Изисквания

Настройте потреблението и разходите за газ в таблото Енергия. Не са нужни допълнителни помощници или настройки в Устройства и услуги.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### През Marketplace

Отворете Настройки → Marketplace, потърсете Gaskosten Manager, инсталирайте и обновете браузъра с Ctrl+F5.

### Персонализирано хранилище

Ако проектът липсва, използвайте Настройки → Marketplace → Добавяне чрез връзка или персонализираните хранилища в HACS. Изберете Табло.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Ръчна инсталация

Изтеглете [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) и го запазете в `/config/www/gaskosten-manager/gaskosten-manager.js`. Рестартирайте Home Assistant, ако току-що сте създали www. В Настройки → Табла → Ресурси добавете `/local/gaskosten-manager/gaskosten-manager.js` като JavaScript модул и обновете. Не комбинирайте ръчна инсталация и Marketplace.

<a name="dashboard"></a>

## Табло

Редактирайте табло, добавете Gaskosten Manager и запазете. Задайте месечна вноска или бюджет, фиксирана такса, период и валута. Индикаторът е зелен под 80%, оранжев от 80% и червен при превишаване.

### Преглед

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Преглед" width="420"></p>

### Gaskosten Manager

Месечната прогноза умножава средния разход за потребление от приключилите дни (поне три пълни дни) по дните в месеца и добавя фиксираната такса. Годишната сумира записаните предишни месеци и оценява оставащите със същата средна стойност и съответните такси. Годишният бюджет е дванадесет месечни бюджета. Липсващи данни не се измислят; времето, отоплителният сезон и тарифите могат да променят разходите.

По избор задайте началната дата на отчетния период в редактора (`billing_start`, формат `YYYY-MM-DD`). Периодът се повтаря на всеки дванадесет месеца; 29 февруари става 28 февруари в невисокосна година. Прогнозата за отчета е под прогнозата на разходите. Режимът на вноски показва прогнозно възстановяване или доплащане и препоръчителна вноска (една дванадесета от прогнозните разходи, закръглена нагоре до най-малката валутна единица). Бюджетният режим показва само прогнозните разходи. Без дата изгледът не се променя.

Няма прогноза: необходими са поне три завършени дни и пълна статистика за разходите от началото на периода. Линейна оценка от завършените дни; фиксираната такса е пропорционална на времето. Режимът на вноски приема дванадесет текущи месечни вноски, а не реални плащания.

<details>
<summary>Незадължителни YAML примери</summary>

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

Период на таксата: `day`, `month` или `year`. Вид бюджет: `payment` или `budget`. Празна валута използва валутата на Home Assistant. `kostensensor` може да посочи собствена статистика за разходи. Съществуващите конфигурации остават съвместими.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Изчисляване на разходите

| Разбивка на разходите | EUR |
| --- | ---: |
| Месечна вноска | 120,00 € |
| Месечна фиксирана такса | 12,50 € |
| Бюджет за потребление | 107,50 € |
| Разход за потребление | 30,00 € |
| Общи месечни разходи | **42,50 €** |
| Остават | **77,50 €** |
| Използван бюджет | 27,91 % |

Общите разходи са записаните разходи за потребление плюс фиксирана такса; не я добавяйте два пъти. Бюджетът за потребление е месечният бюджет минус таксата. Дневната такса се умножава по календарните дни, годишната се дели на дванадесет. При газомер в m³ и тарифа за kWh може да е нужно преобразуване чрез калоричност и коефициент. Статистиката се обновява приблизително на пет минути и може да закъснее.

<a name="sprachen-und-währungen"></a>

## Езици и валути

Картата и редакторът използват езика на Home Assistant (42 кода, включително 24 официални езика на ЕС). При липса се използва английски. Валутата трябва да съответства на статистиката; няма обмяна. Не всички преводи са проверени от носители на езика.

<details>
<summary>42 · Езици и валути</summary>

беларуски (`be`), български (`bg`), босненски (`bs`), каталонски (`ca`), чешки (`cs`), уелски (`cy`), датски (`da`), немски (`de`), гръцки (`el`), английски (`en`), испански (`es`), естонски (`et`), баски (`eu`), фински (`fi`), френски (`fr`), ирландски (`ga`), галисийски (`gl`), хърватски (`hr`), унгарски (`hu`), исландски (`is`), италиански (`it`), люксембургски (`lb`), литовски (`lt`), латвийски (`lv`), македонски (`mk`), малтийски (`mt`), норвежки (букмол) (`nb`), нидерландски (`nl`), норвежки (нюношк) (`nn`), норвежки (`no`), полски (`pl`), португалски (`pt`), румънски (`ro`), руски (`ru`), словашки (`sk`), словенски (`sl`), албански (`sq`), сръбски (`sr`), сръбски (латиница) (`sr-latn`), шведски (`sv`), турски (`tr`), украински (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Отстраняване на проблеми

- Липсва функция: проверете версията и обновете браузъра.
- Няма разходи: проверете газа в Енергия.
- Няма месечна прогноза: проверете три пълни дни.
- Няма годишна прогноза: проверете предишните месеци.
- Неправилен разход: проверете валутата, тарифата, единицата и таксата.

<a name="aktualisierungen-und-support"></a>

## Актуализации и поддръжка

Актуализациите са в Настройки → Актуализации. При ръчна инсталация заменете JavaScript файла.

- [Актуализации и поддръжка](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Лиценз

Независим общностен проект с лиценз MIT, без допълнителни библиотеки за карти или облачни услуги и без официална връзка с Home Assistant.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
