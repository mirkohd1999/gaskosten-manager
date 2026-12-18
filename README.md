<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

# 🔥 Gaskosten Manager

**Deine Gaskosten auf einen Blick – direkt in Home Assistant.**

Behalte deinen Gasverbrauch und dein Budget im Blick und schätze zukünftige Gaskosten für den laufenden Monat und das Kalenderjahr ab.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Inhalt

- [Funktionen](#funktionen)
- [Installation](#installation)
- [Dashboard](#dashboard)
- [Kostenberechnung](#kostenberechnung)
- [Sprachen und Währungen](#sprachen-und-währungen)
- [Fehlerbehebung](#fehlerbehebung)
- [Aktualisierungen und Support](#aktualisierungen-und-support)
- [Lizenz](#lizenz)

## Funktionen

| Bereich | Möglichkeiten |
| --- | --- |
| Gaskosten | Tageskosten, monatliche Gesamtkosten und bis zu zwölf Monate mit verfügbaren Statistiken |
| Budget | Monatlicher Abschlag oder eigenes Gasbudget mit verbleibendem Betrag und Budgetampel |
| Gastarif | Grundpreis pro Tag, Monat oder Jahr; aufgezeichnete Kosten aus dem Energie-Dashboard |
| Prognose | Geschätzte Monats- und Jahreskosten, erwartetes Restbudget und optionaler jährlicher Abrechnungszeitraum mit Nachzahlung, Rückerstattung und Abschlagsempfehlung |
| Dashboard | Grafischer Karteneditor, helle und dunkle Designs, kompakte Darstellung auf Smartphones |
| Sprachen | Automatische Sprachwahl mit 42 Sprachcodes und unabhängiger Währungsauswahl |

**Grenzen:** Prognosen sind Schätzungen. Bei fehlenden oder widersprüchlichen Statistiken werden keine Ersatzmesswerte erzeugt.

## Installation

### Voraussetzungen

- Home Assistant mit eingerichtetem [Energie-Dashboard](https://www.home-assistant.io/docs/energy/)
- Aufgezeichnete Gaskosten für Kostenanzeigen und Prognosen
- [Marktplatz](https://www.home-assistant.io/integrations/marketplace/) oder HACS für die empfohlene Installation

Der Gaskosten Manager wird als **Dashboard-Erweiterung** installiert. Es sind keine zusätzlichen Helfer oder eine Einrichtung unter „Geräte & Dienste“ erforderlich.

### Direkt über den Marktplatz

1. Öffne **Einstellungen → Marktplatz** oder verwende den Installationsbutton oben.
2. Suche nach **Gaskosten Manager**, öffne den Treffer und wähle **Installieren**.
3. Aktualisiere den Browser mit **Strg + F5** und füge die Karte zum Dashboard hinzu.

### Alternative: Benutzerdefiniertes Repository

Falls das Projekt nicht in der Suche erscheint, öffne **Einstellungen → Marktplatz → Über Link hinzufügen** und gib folgende GitHub-Adresse ein:

```text
https://github.com/mirkohd1999/gaskosten-manager
```

Verbinde bei Aufforderung dein GitHub-Konto. Wähle bei Bedarf den Typ **Dashboard** und installiere anschließend den Eintrag. In HACS kann dieselbe Adresse als benutzerdefiniertes Dashboard-Repository hinzugefügt werden.

### Manuell ohne Marktplatz

1. Lade die Datei [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) herunter.
2. Speichere sie unter `/config/www/gaskosten-manager/gaskosten-manager.js`. Falls du den Ordner `www` neu angelegt hast, starte Home Assistant neu.
3. Öffne **Einstellungen → Dashboards → ⋮ → Ressourcen** und füge `/local/gaskosten-manager/gaskosten-manager.js` als **JavaScript-Modul** hinzu. Aktiviere bei Bedarf den erweiterten Modus im Benutzerprofil.
4. Aktualisiere den Browser mit **Strg + F5**.

Die JavaScript-Datei muss nur einmal eingebunden werden. Verwende nicht gleichzeitig eine manuelle und eine über den Marktplatz verwaltete Installation.

## Dashboard

1. Öffne ein Dashboard und wähle **Bearbeiten → Karte hinzufügen**.
2. Wähle **Gaskosten Manager** aus.
3. Richte die Karte im Karteneditor ein und speichere sie.

| Karte | Inhalt |
| --- | --- |
| **Gaskosten Manager** | Gaskosten, Budgetampel, Kostendetails, Monats- und Jahresprognose sowie Monatsübersicht |

### Einblicke

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – illustrative Dashboard-Vorschau" width="420"></p>

### Gaskosten Manager

Im Karteneditor stellst du den monatlichen Abschlag oder dein Budget, den Grundpreis, dessen Zeitraum und die Währung ein. Die Gaskosten werden aus dem Energie-Dashboard übernommen. Die Budgetampel ist grün unter 80 %, orange ab 80 % und rot bei Budgetüberschreitung.

Die aufklappbare Kostenprognose ist standardmäßig aktiviert. Sie benötigt mindestens drei abgeschlossene Tage mit vollständigen Kostendaten des laufenden Monats. Der laufende, noch nicht abgeschlossene Tag wird für die Prognose nicht verwendet. Für die Jahresprognose müssen zusätzlich alle erforderlichen Vormonate des laufenden Kalenderjahres vorliegen. Das Jahresbudget entspricht zwölf aktuellen Monatsbudgets.

Optional kannst du im Karteneditor den **Abrechnungsbeginn** als Datum festlegen. Der Abrechnungszeitraum wiederholt sich automatisch alle zwölf Monate; bei einem Start am 29. Februar gilt in Jahren ohne Schalttag der 28. Februar. Die zusätzliche Abrechnungsprognose erscheint unter **Kostenprognose**. Im Abschlagsmodus zeigt sie die voraussichtliche Nachzahlung oder Rückerstattung sowie einen geschätzten monatlichen Abschlag. Im Budgetmodus werden nur die prognostizierten Abrechnungskosten angezeigt. Ohne Startdatum ändert sich die Anzeige nicht.

<details>
<summary>Optionale YAML-Beispiele</summary>

**Gaskosten Manager**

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

Grundpreis-Zeitraum: `day`, `month` oder `year`. Budgetart: `payment` oder `budget`. Eine leere Währungsangabe übernimmt die Home-Assistant-Währung. Vorhandene Konfigurationen bleiben kompatibel. `billing_start` ist optional (Datum im Format `JJJJ-MM-TT`).

Optional kann mit `kostensensor` eine eigene Kostenstatistik angegeben werden.

Bei manueller Ressourcenverwaltung über YAML ergänze die vorhandene Ressourcenliste um:

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

Bei einer Marktplatz-Installation mit YAML-Ressourcenverwaltung verwende stattdessen den im Installationsdialog angezeigten Ressourceneintrag.

</details>

## Kostenberechnung

| Beispiel | Betrag |
| --- | ---: |
| Monatlicher Abschlag | 120,00 € |
| Monatlicher Grundpreis | 12,50 € |
| Verbrauchsbudget | 107,50 € |
| Bisherige Verbrauchskosten | 30,00 € |
| Gesamtkosten | **42,50 €** |
| Verbleibendes Budget | **77,50 €** |
| Budgetauslastung | 27,91 % |

Gesamtkosten ergeben sich aus aufgezeichneten Gasverbrauchskosten plus Grundpreis. Der Grundpreis darf nicht bereits in den aufgezeichneten Kosten enthalten sein. Tagesgrundpreise werden mit den tatsächlichen Kalendertagen multipliziert, Jahresgrundpreise durch zwölf geteilt.

<details>
<summary>Weitere Hinweise zur Berechnung und Datenqualität</summary>

- Das Verbrauchsbudget entspricht dem Monatsbudget abzüglich des monatlichen Grundpreises. Die Budgetauslastung bezieht sich bei positivem Verbrauchsbudget auf die aufgezeichneten Verbrauchskosten.
- Die Monatsprognose berechnet den Durchschnitt der Verbrauchskosten aller abgeschlossenen Tage des laufenden Monats, multipliziert ihn mit den Kalendertagen und addiert den monatlichen Grundpreis. Die Differenz zum Abschlag ist das geschätzte Restbudget oder die Überschreitung.
- Die Jahresprognose summiert die aufgezeichneten Verbrauchskosten abgeschlossener Vormonate und schätzt den laufenden Monat sowie die restlichen Kalendermonate mit dem aktuellen Tagesdurchschnitt. Die jeweiligen monatlichen Grundpreise werden addiert. Das Jahresbudget entspricht zwölf Monatsbudgets.
- Die Abrechnungsprognose verwendet mindestens drei abgeschlossene Tage und vollständige Kostenstatistiken seit dem Beginn des laufenden Abrechnungszeitraums. Der Grundpreis wird zeitanteilig berücksichtigt. Die Prognose nimmt zwölf Zahlungen in Höhe des aktuellen Monatsabschlags an; tatsächliche Zahlungen und frühere Abschlagsänderungen sind nicht bekannt. Der empfohlene Monatsabschlag entspricht einem Zwölftel der prognostizierten Gesamtkosten (mindestens null, auf die kleinste Währungseinheit aufgerundet).
- Prognosen ersetzen keine Gasabrechnung. Wetter, Tarifwechsel und Verbrauchsschwankungen können die tatsächlichen Gaskosten erheblich verändern.
- Historische Grundpreise beruhen auf der aktuellen Konfiguration. Der Tarif muss zur Sensoreinheit passen. Bei einem Volumenzähler (m³) und einem Tarif pro kWh kann eine vorgelagerte Umrechnung mit Brennwert und Zustandszahl nötig sein.
- Die Statistikabfrage erfolgt etwa alle fünf Minuten. Die Recorder-Daten können verzögert vorliegen.

</details>

## Sprachen und Währungen

Die Karte und der Karteneditor folgen der Sprache von Home Assistant. Unterstützt werden 42 Sprachcodes einschließlich aller 24 EU-Amtssprachen.

<details>
<summary>Unterstützte Sprachen</summary>

Albanisch, Baskisch, Belarussisch, Bosnisch, Bulgarisch, Dänisch, Deutsch, Englisch, Estnisch, Finnisch, Französisch, Galicisch, Griechisch, Irisch, Isländisch, Italienisch, Katalanisch, Kroatisch, Lettisch, Litauisch, Luxemburgisch, Maltesisch, Mazedonisch, Niederländisch, Norwegisch (Bokmål und Nynorsk), Polnisch, Portugiesisch, Rumänisch, Russisch, Schwedisch, Serbisch (Kyrillisch und Lateinisch), Slowakisch, Slowenisch, Spanisch, Tschechisch, Türkisch, Ukrainisch, Ungarisch und Walisisch. Der norwegische Sprachcode `no` wird ebenfalls unterstützt.

</details>

Bei nicht unterstützten Sprachen wird Englisch verwendet. Die Auswahl im Sprachmenü hängt von Home Assistant ab. Die Übersetzungen sind auf Vollständigkeit geprüft, aber nicht alle muttersprachlich lektoriert.

Die Währung ist unabhängig von der Sprache wählbar, beispielsweise EUR, CHF, GBP, USD oder PLN. Die ausgewählte Währung muss mit den aufgezeichneten Kostendaten übereinstimmen. Eine Währungsumrechnung findet nicht statt.

## Fehlerbehebung

| Problem | Lösung |
| --- | --- |
| Neue Funktionen fehlen | Installierte Erweiterung prüfen und Browser mit **Strg + F5** aktualisieren |
| Keine Gaskosten | Gasverbrauch und Gaskosten im Energie-Dashboard prüfen |
| Keine Kostenprognose | Vollständige Kostendaten für mindestens drei abgeschlossene Tage des laufenden Monats prüfen |
| Keine Jahresprognose | Verfügbare Kostendaten der abgeschlossenen Vormonate prüfen |
| Keine Abrechnungsprognose | Startdatum und vollständige tägliche Kostenstatistiken seit Abrechnungsbeginn prüfen |
| Währung oder Kosten stimmen nicht | Währung, Gastarif, Sensoreinheit und Grundpreis-Einstellungen prüfen |

## Aktualisierungen und Support

Aktualisierungen findest du unter **Einstellungen → Aktualisierungen**. Bei manueller Installation ersetzt du die JavaScript-Datei selbst.

- [Aktuelle Veröffentlichung und Downloads](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [Änderungsverlauf](CHANGELOG.md)
- [Fehler melden und Verbesserungen vorschlagen](https://github.com/mirkohd1999/gaskosten-manager/issues)

## Lizenz

Eigenständig entwickelt von [mirkohd1999](https://github.com/mirkohd1999) mit JavaScript und den Schnittstellen von Home Assistant. Die Karte benötigt keine zusätzlichen Kartenbibliotheken oder Cloud-Dienste. Automatisierte Logik- und Übersetzungstests unterstützen die Entwicklung.

Dieses unabhängige Community-Projekt steht unter der [MIT-Lizenz](LICENSE) und ist kein offizielles Produkt von Home Assistant.
