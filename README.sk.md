<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Rozhodujúca je nemecká verzia README. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Náklady na plyn na prvý pohľad, priamo v Home Assistant.**

Sledujte spotrebu a rozpočet a odhadnite náklady na mesiac a kalendárny rok.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Obsah

- [Funkcie](#funktionen)
- [Inštalácia](#installation)
- [Nástenka](#dashboard)
- [Výpočet nákladov](#kostenberechnung)
- [Jazyky a meny](#sprachen-und-währungen)
- [Riešenie problémov](#fehlerbehebung)
- [Aktualizácie a podpora](#aktualisierungen-und-support)
- [Licencia](#lizenz)

<a name="funktionen"></a>

## Funkcie

| Podrobnosti nákladov | Funkcie |
| --- | --- |
| Dnešné náklady na plyn | Denné náklady, mesačné súčty a história do dvanástich mesiacov. |
| Mesačný rozpočet na plyn | Mesačný preddavok alebo vlastný rozpočet so zostatkom a farebným ukazovateľom. |
| Stály poplatok | Denný, mesačný alebo ročný stály poplatok a zaznamenané náklady z Energie. |
| Prognóza nákladov | Mesačná a ročná prognóza so zostatkom alebo prekročením. |
| Zúčtovacie obdobie | Odhadované náklady za obdobie · Odhadovaný preplatok / Odhadovaný nedoplatok · Odporúčaná mesačná záloha |
| Nástenka | Grafický editor, svetlá a tmavá téma, mobilné zobrazenie. |
| Jazyky a meny | 42 jazykových kódov a nezávislý výber meny. |

<a name="installation"></a>

## Inštalácia

### Požiadavky

Nastavte spotrebu a náklady na plyn na nástenke Energia. Nie sú potrební ďalší pomocníci ani nastavenie v Zariadenia a služby.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Cez Marketplace

Otvorte Nastavenia → Marketplace, vyhľadajte Gaskosten Manager, nainštalujte a obnovte prehliadač Ctrl+F5.

### Vlastný repozitár

Ak projekt chýba, použite Nastavenia → Marketplace → Pridať cez odkaz alebo vlastné repozitáre HACS. Vyberte Nástenka.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Ručná inštalácia

Stiahnite [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) a uložte do `/config/www/gaskosten-manager/gaskosten-manager.js`. Reštartujte Home Assistant, ak ste práve vytvorili www. V Nastavenia → Nástenky → Zdroje pridajte `/local/gaskosten-manager/gaskosten-manager.js` ako modul JavaScript a obnovte. Nekombinujte ručnú a Marketplace inštaláciu.

<a name="dashboard"></a>

## Nástenka

Upravte nástenku, pridajte Gaskosten Manager a uložte. Nastavte mesačný preddavok alebo rozpočet, stály poplatok, obdobie a menu. Ukazovateľ je zelený pod 80 %, oranžový od 80 % a červený pri prekročení.

### Ukážka

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Ukážka" width="420"></p>

### Gaskosten Manager

Mesačná prognóza násobí priemerné náklady na spotrebu z ukončených dní (aspoň tri celé dni) počtom dní mesiaca a pripočíta stály poplatok. Ročná prognóza sčíta zaznamenané predchádzajúce mesiace a odhaduje zostávajúce týmto priemerom a príslušnými poplatkami. Ročný rozpočet je dvanásť mesačných rozpočtov. Chýbajúce údaje sa nevymýšľajú; počasie, vykurovacia sezóna a tarify môžu meniť náklady.

Voliteľne nastavte v editore dátum začiatku zúčtovania (`billing_start`, formát `YYYY-MM-DD`). Obdobie sa opakuje každých dvanásť mesiacov; 29. február sa v neprestupnom roku zmení na 28. február. Prognóza zúčtovania je v prognóze nákladov. V režime záloh sa zobrazí odhad preplatku alebo nedoplatku a odporúčaná záloha (dvanástina odhadovaných nákladov, zaokrúhlená nahor na najmenšiu jednotku meny). V režime rozpočtu sa zobrazí iba odhad nákladov. Bez dátumu sa zobrazenie nemení.

Prognóza nie je dostupná: sú potrebné aspoň tri ukončené dni a úplné štatistiky nákladov od začiatku obdobia. Lineárny odhad z ukončených dní; fixný poplatok pomerne podľa času. Režim záloh predpokladá dvanásť súčasných mesačných záloh, nie skutočné platby.

<details>
<summary>Voliteľné príklady YAML</summary>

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

Obdobie poplatku: `day`, `month` alebo `year`. Typ rozpočtu: `payment` alebo `budget`. Prázdna mena použije menu Home Assistant. `kostensensor` umožňuje vlastnú štatistiku nákladov. Existujúce konfigurácie zostávajú kompatibilné.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Výpočet nákladov

| Podrobnosti nákladov | EUR |
| --- | ---: |
| Mesačný preddavok | 120,00 € |
| Stály mesačný poplatok | 12,50 € |
| Rozpočet spotreby | 107,50 € |
| Náklady na spotrebu | 30,00 € |
| Celkové mesačné náklady | **42,50 €** |
| Zostáva | **77,50 €** |
| Využitie rozpočtu | 27,91 % |

Celkové náklady = zaznamenaný náklad na spotrebu + stály poplatok; nepočítajte ho dvakrát. Rozpočet spotreby = mesačný rozpočet mínus poplatok. Denný poplatok sa násobí kalendárnymi dňami, ročný delí dvanástimi. Plynomer v m³ a tarifa za kWh môžu vyžadovať prepočet pomocou výhrevnosti a koeficientu. Štatistiky sa aktualizujú približne každých päť minút a môžu meškať.

<a name="sprachen-und-währungen"></a>

## Jazyky a meny

Karta a editor používajú jazyk Home Assistant (42 kódov, vrátane všetkých 24 úradných jazykov EÚ). Náhradným jazykom je angličtina. Mena musí zodpovedať štatistikám; bez menovej konverzie. Nie všetky preklady overili rodení hovoriaci.

<details>
<summary>42 · Jazyky a meny</summary>

bieloruština (`be`), bulharčina (`bg`), bosniačtina (`bs`), katalánčina (`ca`), čeština (`cs`), waleština (`cy`), dánčina (`da`), nemčina (`de`), gréčtina (`el`), angličtina (`en`), španielčina (`es`), estónčina (`et`), baskičtina (`eu`), fínčina (`fi`), francúzština (`fr`), írčina (`ga`), galícijčina (`gl`), chorvátčina (`hr`), maďarčina (`hu`), islandčina (`is`), taliančina (`it`), luxemburčina (`lb`), litovčina (`lt`), lotyština (`lv`), macedónčina (`mk`), maltčina (`mt`), nórčina (bokmal) (`nb`), holandčina (`nl`), nórčina (nynorsk) (`nn`), nórčina (`no`), poľština (`pl`), portugalčina (`pt`), rumunčina (`ro`), ruština (`ru`), slovenčina (`sk`), slovinčina (`sl`), albánčina (`sq`), srbčina (`sr`), srbčina (latinka) (`sr-latn`), švédčina (`sv`), turečtina (`tr`), ukrajinčina (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Riešenie problémov

- Chýba funkcia: skontrolujte verziu a obnovte prehliadač.
- Nie sú náklady: skontrolujte plyn v Energii.
- Chýba mesačná prognóza: skontrolujte tri celé dni.
- Chýba ročná prognóza: skontrolujte predchádzajúce mesiace.
- Nesprávna cena: skontrolujte menu, tarifu, jednotku a poplatok.

<a name="aktualisierungen-und-support"></a>

## Aktualizácie a podpora

Aktualizácie nájdete v Nastavenia → Aktualizácie. Pri ručnej inštalácii nahraďte súbor JavaScript.

- [Aktualizácie a podpora](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licencia

Nezávislý komunitný projekt pod licenciou MIT bez ďalších knižníc kariet a cloudových služieb, nie oficiálny produkt Home Assistant.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
