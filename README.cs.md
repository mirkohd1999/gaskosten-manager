<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Rozhodující je německý README. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Náklady na plyn na první pohled, přímo v Home Assistant.**

Sledujte spotřebu a rozpočet a odhadujte náklady na měsíc a kalendářní rok.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Obsah

- [Funkce](#funktionen)
- [Instalace](#installation)
- [Nástěnka](#dashboard)
- [Výpočet nákladů](#kostenberechnung)
- [Jazyky a měny](#sprachen-und-währungen)
- [Řešení problémů](#fehlerbehebung)
- [Aktualizace a podpora](#aktualisierungen-und-support)
- [Licence](#lizenz)

<a name="funktionen"></a>

## Funkce

| Podrobnosti nákladů | Funkce |
| --- | --- |
| Dnešní náklady na plyn | Denní náklady, měsíční součty a historie až dvanáct měsíců. |
| Měsíční rozpočet na plyn | Měsíční záloha nebo vlastní rozpočet se zůstatkem a barevným ukazatelem. |
| Stálý poplatek | Denní, měsíční nebo roční stálý poplatek a zaznamenané náklady z Energie. |
| Prognóza nákladů | Měsíční a roční odhad se zůstatkem nebo překročením. |
| Zúčtovací období | Odhadované náklady za období · Odhadovaný přeplatek / Odhadovaný nedoplatek · Doporučená měsíční záloha |
| Nástěnka | Grafický editor, světlý a tmavý motiv, mobilní zobrazení. |
| Jazyky a měny | 42 jazykových kódů a samostatná měna. |

<a name="installation"></a>

## Instalace

### Požadavky

Nastavte spotřebu a náklady na plyn na nástěnce Energie. Nejsou potřeba další pomocníci ani nastavení v Zařízení a služby.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Přes Marketplace

Otevřete Nastavení → Marketplace, vyhledejte Gaskosten Manager, nainstalujte a obnovte prohlížeč Ctrl+F5.

### Vlastní repozitář

Pokud projekt chybí, použijte Nastavení → Marketplace → Přidat přes odkaz nebo vlastní repozitáře HACS. Vyberte Nástěnka.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Ruční instalace

Stáhněte [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) a uložte do `/config/www/gaskosten-manager/gaskosten-manager.js`. Pokud jste právě vytvořili www, restartujte Home Assistant. V Nastavení → Nástěnky → Zdroje přidejte `/local/gaskosten-manager/gaskosten-manager.js` jako modul JavaScript a obnovte. Nekombinujte ruční a Marketplace instalaci.

<a name="dashboard"></a>

## Nástěnka

Upravte nástěnku, přidejte Gaskosten Manager a uložte. Nastavte zálohu nebo rozpočet, stálý poplatek, jeho období a měnu. Ukazatel je zelený pod 80 %, oranžový od 80 % a červený při překročení.

### Náhled

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Náhled" width="420"></p>

### Gaskosten Manager

Měsíční prognóza násobí průměr nákladů na spotřebu z ukončených dní (nejméně tři celé dny) počtem dní v měsíci a přičítá stálý poplatek. Roční prognóza sčítá zaznamenané předchozí měsíce a odhaduje zbývající pomocí průměru a příslušných poplatků. Roční rozpočet je dvanáctinásobek měsíčního. Chybějící údaje se nevymýšlejí; počasí, topná sezóna a tarify mohou náklady změnit.

Volitelně nastavte v editoru datum začátku zúčtování (`billing_start`, formát `YYYY-MM-DD`). Období se opakuje každých dvanáct měsíců; 29. únor se v nepřestupném roce změní na 28. únor. Prognóza zúčtování je v prognóze nákladů. V režimu záloh ukazuje odhad přeplatku nebo nedoplatku a doporučenou zálohu (dvanáctina odhadovaných nákladů zaokrouhlená nahoru na nejmenší jednotku měny). V režimu rozpočtu zobrazuje pouze odhad nákladů. Bez data se zobrazení nemění.

Prognóza není dostupná: jsou nutné alespoň tři dokončené dny a úplné statistiky nákladů od začátku období. Lineární odhad z dokončených dnů; pevný poplatek poměrně podle času. Režim záloh předpokládá dvanáct současných měsíčních záloh, nikoli skutečné platby.

<details>
<summary>Volitelné příklady YAML</summary>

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

Období poplatku: `day`, `month` nebo `year`. Typ rozpočtu: `payment` nebo `budget`. Prázdná měna převezme měnu Home Assistant. `kostensensor` umožňuje vlastní statistiku nákladů. Stávající konfigurace zůstávají kompatibilní.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Výpočet nákladů

| Podrobnosti nákladů | EUR |
| --- | ---: |
| Měsíční záloha | 120,00 € |
| Stálý měsíční poplatek | 12,50 € |
| Rozpočet spotřeby | 107,50 € |
| Náklady na spotřebu | 30,00 € |
| Celkové měsíční náklady | **42,50 €** |
| Zbývá | **77,50 €** |
| Využití rozpočtu | 27,91 % |

Celkem = zaznamenané náklady na spotřebu + stálý poplatek; nezapočítejte jej dvakrát. Rozpočet spotřeby = měsíční rozpočet minus poplatek. Denní poplatek se násobí kalendářními dny, roční dělí dvanácti. Plynoměr v m³ a tarif za kWh mohou vyžadovat přepočet pomocí spalného tepla a koeficientu. Statistiky se aktualizují asi každých pět minut a mohou být zpožděné.

<a name="sprachen-und-währungen"></a>

## Jazyky a měny

Karta a editor používají jazyk Home Assistant (42 kódů včetně 24 úředních jazyků EU). Náhradní jazyk je angličtina. Měna musí odpovídat údajům; bez převodu měny. Ne všechny překlady zkontrolovali rodilí mluvčí.

<details>
<summary>42 · Jazyky a měny</summary>

běloruština (`be`), bulharština (`bg`), bosenština (`bs`), katalánština (`ca`), čeština (`cs`), velština (`cy`), dánština (`da`), němčina (`de`), řečtina (`el`), angličtina (`en`), španělština (`es`), estonština (`et`), baskičtina (`eu`), finština (`fi`), francouzština (`fr`), irština (`ga`), galicijština (`gl`), chorvatština (`hr`), maďarština (`hu`), islandština (`is`), italština (`it`), lucemburština (`lb`), litevština (`lt`), lotyština (`lv`), makedonština (`mk`), maltština (`mt`), norština (bokmål) (`nb`), nizozemština (`nl`), norština (nynorsk) (`nn`), norština (`no`), polština (`pl`), portugalština (`pt`), rumunština (`ro`), ruština (`ru`), slovenština (`sk`), slovinština (`sl`), albánština (`sq`), srbština (`sr`), srbština (latinka) (`sr-latn`), švédština (`sv`), turečtina (`tr`), ukrajinština (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Řešení problémů

- Chybí funkce: ověřte verzi a obnovte prohlížeč.
- Chybí náklady: zkontrolujte plyn v Energii.
- Chybí měsíční odhad: ověřte tři celé dny.
- Chybí roční odhad: ověřte předchozí měsíce.
- Nesprávné náklady: zkontrolujte měnu, tarif, jednotku a poplatek.

<a name="aktualisierungen-und-support"></a>

## Aktualizace a podpora

Aktualizace najdete v Nastavení → Aktualizace. Při ruční instalaci nahraďte soubor JavaScript.

- [Aktualizace a podpora](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licence

Nezávislý komunitní projekt pod licencí MIT, bez dalších knihoven karet nebo cloudových služeb; není oficiálním produktem Home Assistant.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
