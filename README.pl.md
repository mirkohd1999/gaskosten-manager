<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Niemiecki README jest wersją referencyjną. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Koszty gazu w jednym miejscu, bezpośrednio w Home Assistant.**

Kontroluj koszty, budżet oraz prognozę na miesiąc i rok kalendarzowy.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Spis treści

- [Funkcje](#funktionen)
- [Instalacja](#installation)
- [Panel](#dashboard)
- [Obliczanie kosztów](#kostenberechnung)
- [Języki i waluty](#sprachen-und-währungen)
- [Rozwiązywanie problemów](#fehlerbehebung)
- [Aktualizacje i wsparcie](#aktualisierungen-und-support)
- [Licencja](#lizenz)

<a name="funktionen"></a>

## Funkcje

| Szczegóły kosztów | Funkcje |
| --- | --- |
| Dzisiejsze koszty gazu | Koszt dziś, sumy miesięczne i historia do dwunastu miesięcy. |
| Miesięczny budżet na gaz | Miesięczna zaliczka lub własny budżet z pozostałą kwotą i kolorowym wskaźnikiem. |
| Opłata stała | Opłata stała dzienna, miesięczna lub roczna i koszty z panelu Energia. |
| Prognoza kosztów | Prognozy miesięczne i roczne z saldem lub przekroczeniem. |
| Okres rozliczeniowy | Szacowany koszt rozliczenia · Szacowany zwrot / Szacowana dopłata · Zalecana miesięczna zaliczka |
| Panel | Edytor graficzny, jasne i ciemne motywy, widok mobilny. |
| Języki i waluty | 42 kody języków i niezależna waluta. |

<a name="installation"></a>

## Instalacja

### Wymagania

Skonfiguruj zużycie gazu i koszty w panelu Energia. Nie są potrzebne dodatkowe pomocniki ani konfiguracja w Urządzeniach i usługach.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Przez Marketplace

Otwórz Ustawienia → Marketplace, wyszukaj Gaskosten Manager, zainstaluj i odśwież przeglądarkę Ctrl+F5.

### Własne repozytorium

Jeżeli projektu brakuje, użyj Ustawienia → Marketplace → Dodaj przez link lub własnych repozytoriów HACS. Wybierz typ Panel.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Instalacja ręczna

Pobierz [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) i zapisz w `/config/www/gaskosten-manager/gaskosten-manager.js`. Uruchom ponownie Home Assistant, jeśli utworzono www. W Ustawienia → Panele → Zasoby dodaj `/local/gaskosten-manager/gaskosten-manager.js` jako moduł JavaScript i odśwież. Nie łącz instalacji ręcznej z Marketplace.

<a name="dashboard"></a>

## Panel

Edytuj panel, dodaj kartę Gaskosten Manager i zapisz. Ustaw zaliczkę lub budżet, opłatę stałą, okres i walutę. Wskaźnik jest zielony poniżej 80%, pomarańczowy od 80%, czerwony po przekroczeniu budżetu.

### Podgląd

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Podgląd" width="420"></p>

### Gaskosten Manager

Prognoza miesięczna mnoży średni koszt zużycia z zakończonych dni (co najmniej trzech pełnych) przez liczbę dni miesiąca i dodaje opłatę stałą. Roczna sumuje zapisane poprzednie miesiące i szacuje pozostałe na podstawie tej średniej oraz opłat stałych. Roczny budżet to dwanaście miesięcznych. Brakujące dane nie są wymyślane; pogoda, sezon grzewczy i taryfy wpływają na koszty.

Opcjonalnie ustaw datę początku okresu rozliczeniowego w edytorze (`billing_start`, format `YYYY-MM-DD`). Okres powtarza się co dwanaście miesięcy; 29 lutego staje się 28 lutego w latach nieprzestępnych. Prognoza rozliczenia pojawia się pod prognozą kosztów. Tryb zaliczek pokazuje szacowany zwrot lub dopłatę oraz zalecaną zaliczkę (jedna dwunasta szacowanych kosztów, zaokrąglona w górę do najmniejszej jednostki waluty). Tryb budżetu pokazuje tylko szacowane koszty. Bez daty widok pozostaje bez zmian.

Brak prognozy: wymagane są co najmniej trzy zakończone dni i pełne statystyki kosztów od początku okresu. Szacunek liniowy na podstawie zakończonych dni; opłata stała proporcjonalna do czasu. Tryb zaliczek zakłada dwanaście obecnych zaliczek, a nie rzeczywiste wpłaty.

<details>
<summary>Opcjonalne przykłady YAML</summary>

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

Okres opłaty stałej: `day`, `month` lub `year`. Typ budżetu: `payment` lub `budget`. Pusta waluta oznacza walutę Home Assistant. `kostensensor` pozwala wskazać własną statystykę kosztów. Dotychczasowe konfiguracje pozostają zgodne.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Obliczanie kosztów

| Szczegóły kosztów | EUR |
| --- | ---: |
| Miesięczna zaliczka | 120,00 € |
| Stała opłata miesięczna | 12,50 € |
| Budżet zużycia | 107,50 € |
| Koszt zużycia | 30,00 € |
| Łączne koszty miesięczne | **42,50 €** |
| Pozostało | **77,50 €** |
| Wykorzystanie budżetu | 27,91 % |

Suma to zapisany koszt zużycia plus opłata stała; nie licz jej podwójnie. Budżet zużycia to miesięczny budżet minus opłata stała. Opłata dzienna razy dni kalendarzowe, roczna podzielona przez dwanaście. Licznik w m³ i taryfa w kWh mogą wymagać przeliczenia z wartością opałową i współczynnikiem. Statystyki odświeżają się co około pięć minut i mogą być opóźnione.

<a name="sprachen-und-währungen"></a>

## Języki i waluty

Karta i edytor używają języka Home Assistant (42 kody, wszystkie 24 urzędowe języki UE). Domyślnie angielski. Waluta musi odpowiadać statystykom; brak przewalutowania. Nie wszystkie tłumaczenia sprawdzili rodzimi użytkownicy.

<details>
<summary>42 · Języki i waluty</summary>

białoruski (`be`), bułgarski (`bg`), bośniacki (`bs`), kataloński (`ca`), czeski (`cs`), walijski (`cy`), duński (`da`), niemiecki (`de`), grecki (`el`), angielski (`en`), hiszpański (`es`), estoński (`et`), baskijski (`eu`), fiński (`fi`), francuski (`fr`), irlandzki (`ga`), galicyjski (`gl`), chorwacki (`hr`), węgierski (`hu`), islandzki (`is`), włoski (`it`), luksemburski (`lb`), litewski (`lt`), łotewski (`lv`), macedoński (`mk`), maltański (`mt`), norweski (bokmål) (`nb`), niderlandzki (`nl`), norweski (nynorsk) (`nn`), norweski (`no`), polski (`pl`), portugalski (`pt`), rumuński (`ro`), rosyjski (`ru`), słowacki (`sk`), słoweński (`sl`), albański (`sq`), serbski (`sr`), serbski (łacińskie) (`sr-latn`), szwedzki (`sv`), turecki (`tr`), ukraiński (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Rozwiązywanie problemów

- Brak funkcji: sprawdź wersję i odśwież przeglądarkę.
- Brak kosztów: sprawdź gaz w Energia.
- Brak prognozy miesięcznej: sprawdź trzy pełne dni.
- Brak prognozy rocznej: sprawdź wcześniejsze miesiące.
- Błędny koszt: sprawdź walutę, taryfę, jednostkę i opłatę stałą.

<a name="aktualisierungen-und-support"></a>

## Aktualizacje i wsparcie

Aktualizacje znajdują się w Ustawienia → Aktualizacje. Przy ręcznej instalacji wymień plik JavaScript.

- [Aktualizacje i wsparcie](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licencja

Niezależny projekt społecznościowy na licencji MIT, bez dodatkowych bibliotek kart i usług chmurowych; nie jest oficjalnym projektem Home Assistant.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
