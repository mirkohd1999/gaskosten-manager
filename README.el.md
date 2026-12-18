<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Το γερμανικό README είναι το κείμενο αναφοράς. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Το κόστος φυσικού αερίου με μια ματιά, απευθείας στο Home Assistant.**

Παρακολουθήστε την κατανάλωση και τον προϋπολογισμό και εκτιμήστε τα έξοδα του μήνα και του ημερολογιακού έτους.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Περιεχόμενα

- [Λειτουργίες](#funktionen)
- [Εγκατάσταση](#installation)
- [Πίνακας ελέγχου](#dashboard)
- [Υπολογισμός κόστους](#kostenberechnung)
- [Γλώσσες και νομίσματα](#sprachen-und-währungen)
- [Αντιμετώπιση προβλημάτων](#fehlerbehebung)
- [Ενημερώσεις και υποστήριξη](#aktualisierungen-und-support)
- [Άδεια](#lizenz)

<a name="funktionen"></a>

## Λειτουργίες

| Ανάλυση κόστους | Λειτουργίες |
| --- | --- |
| Σημερινό κόστος αερίου | Ημερήσιο κόστος, μηνιαία σύνολα και ιστορικό έως δώδεκα μηνών. |
| Μηνιαίος προϋπολογισμός αερίου | Μηνιαία προκαταβολή ή δικός σας προϋπολογισμός με υπόλοιπο και έγχρωμη ένδειξη. |
| Πάγιο | Ημερήσιο, μηνιαίο ή ετήσιο πάγιο και καταγεγραμμένο κόστος από την Ενέργεια. |
| Πρόβλεψη κόστους | Μηνιαία και ετήσια πρόβλεψη με υπόλοιπο ή υπέρβαση. |
| Περίοδος εκκαθάρισης | Εκτιμώμενο κόστος περιόδου · Εκτιμώμενη επιστροφή / Εκτιμώμενη πρόσθετη πληρωμή · Προτεινόμενη μηνιαία δόση |
| Πίνακας ελέγχου | Γραφικός επεξεργαστής, φωτεινό και σκοτεινό θέμα, προβολή κινητού. |
| Γλώσσες και νομίσματα | 42 κωδικοί γλώσσας και ανεξάρτητη επιλογή νομίσματος. |

<a name="installation"></a>

## Εγκατάσταση

### Προϋποθέσεις

Ρυθμίστε την κατανάλωση και το κόστος φυσικού αερίου στον πίνακα Ενέργειας. Δεν απαιτούνται πρόσθετοι βοηθοί ή ρυθμίσεις στις Συσκευές και υπηρεσίες.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Μέσω Marketplace

Ανοίξτε Ρυθμίσεις → Marketplace, αναζητήστε Gaskosten Manager, εγκαταστήστε το και ανανεώστε τον περιηγητή με Ctrl+F5.

### Προσαρμοσμένο αποθετήριο

Αν το έργο δεν εμφανίζεται, χρησιμοποιήστε Ρυθμίσεις → Marketplace → Προσθήκη μέσω συνδέσμου ή τα προσαρμοσμένα αποθετήρια HACS. Επιλέξτε Πίνακας ελέγχου.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Χειροκίνητη εγκατάσταση

Κατεβάστε [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) και αποθηκεύστε το στο `/config/www/gaskosten-manager/gaskosten-manager.js`. Επανεκκινήστε το Home Assistant αν δημιουργήσατε τώρα τον φάκελο www. Στις Ρυθμίσεις → Πίνακες ελέγχου → Πόροι, προσθέστε `/local/gaskosten-manager/gaskosten-manager.js` ως μονάδα JavaScript και ανανεώστε. Μη συνδυάζετε χειροκίνητη εγκατάσταση και Marketplace.

<a name="dashboard"></a>

## Πίνακας ελέγχου

Επεξεργαστείτε έναν πίνακα, προσθέστε Gaskosten Manager και αποθηκεύστε. Ρυθμίστε την προκαταβολή ή τον μηνιαίο προϋπολογισμό, το πάγιο, την περίοδο και το νόμισμα. Η ένδειξη είναι πράσινη κάτω από 80%, πορτοκαλί από 80% και κόκκινη σε υπέρβαση.

### Προεπισκόπηση

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Προεπισκόπηση" width="420"></p>

### Gaskosten Manager

Η μηνιαία πρόβλεψη πολλαπλασιάζει το μέσο κόστος κατανάλωσης ολοκληρωμένων ημερών (τουλάχιστον τρεις πλήρεις ημέρες) με τις ημέρες του μήνα και προσθέτει το πάγιο. Η ετήσια αθροίζει τους καταγεγραμμένους προηγούμενους μήνες και εκτιμά τους υπόλοιπους με τον ίδιο μέσο όρο και τα αντίστοιχα πάγια. Ο ετήσιος προϋπολογισμός ισούται με δώδεκα μηνιαίους. Δεν επινοούνται ελλιπή δεδομένα· καιρός, περίοδος θέρμανσης και τιμολόγια επηρεάζουν τα έξοδα.

Προαιρετικά ορίστε την ημερομηνία έναρξης εκκαθάρισης στον επεξεργαστή (`billing_start`, μορφή `YYYY-MM-DD`). Η περίοδος επαναλαμβάνεται κάθε δώδεκα μήνες· η 29η Φεβρουαρίου γίνεται 28η σε μη δίσεκτα έτη. Η πρόβλεψη εκκαθάρισης εμφανίζεται στην πρόβλεψη κόστους. Η λειτουργία δόσεων εμφανίζει εκτιμώμενη επιστροφή ή πρόσθετη πληρωμή και προτεινόμενη μηνιαία δόση (ένα δωδέκατο του εκτιμώμενου κόστους, στρογγυλοποιημένο προς τα πάνω στη μικρότερη μονάδα νομίσματος). Η λειτουργία προϋπολογισμού δείχνει μόνο το κόστος. Χωρίς ημερομηνία η προβολή δεν αλλάζει.

Δεν υπάρχει πρόβλεψη: απαιτούνται τουλάχιστον τρεις ολοκληρωμένες ημέρες και πλήρη στατιστικά κόστους από την έναρξη της περιόδου. Γραμμική εκτίμηση από ολοκληρωμένες ημέρες· αναλογικό πάγιο. Η λειτουργία δόσεων υποθέτει δώδεκα τρέχουσες μηνιαίες δόσεις, όχι πραγματικές πληρωμές.

<details>
<summary>Προαιρετικά παραδείγματα YAML</summary>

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

Περίοδος παγίου: `day`, `month` ή `year`. Τύπος προϋπολογισμού: `payment` ή `budget`. Κενό νόμισμα χρησιμοποιεί το νόμισμα Home Assistant. Το `kostensensor` επιτρέπει προσαρμοσμένα στατιστικά κόστους. Οι υπάρχουσες ρυθμίσεις παραμένουν συμβατές.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Υπολογισμός κόστους

| Ανάλυση κόστους | EUR |
| --- | ---: |
| Μηνιαία προκαταβολή | 120,00 € |
| Μηνιαίο πάγιο | 12,50 € |
| Προϋπολογισμός κατανάλωσης | 107,50 € |
| Κόστος κατανάλωσης | 30,00 € |
| Συνολικό μηνιαίο κόστος | **42,50 €** |
| Απομένουν | **77,50 €** |
| Χρήση προϋπολογισμού | 27,91 % |

Συνολικό κόστος = καταγεγραμμένο κόστος κατανάλωσης + πάγιο· μην υπολογίζετε το πάγιο δύο φορές. Προϋπολογισμός κατανάλωσης = μηνιαίος προϋπολογισμός μείον πάγιο. Το ημερήσιο πάγιο πολλαπλασιάζεται με τις ημερολογιακές ημέρες, το ετήσιο διαιρείται με δώδεκα. Μετρητής σε m³ και τιμή ανά kWh μπορεί να απαιτούν μετατροπή μέσω θερμογόνου δύναμης και συντελεστή. Τα στατιστικά ανανεώνονται περίπου κάθε πέντε λεπτά και μπορεί να καθυστερούν.

<a name="sprachen-und-währungen"></a>

## Γλώσσες και νομίσματα

Η κάρτα και ο επεξεργαστής ακολουθούν τη γλώσσα του Home Assistant (42 κωδικοί, όλες οι 24 επίσημες γλώσσες της ΕΕ). Εναλλακτικά αγγλικά. Το νόμισμα πρέπει να συμφωνεί με τα στατιστικά· δεν γίνεται μετατροπή. Δεν έχουν ελεγχθεί όλες οι μεταφράσεις από φυσικούς ομιλητές.

<details>
<summary>42 · Γλώσσες και νομίσματα</summary>

Λευκορωσικά (`be`), Βουλγαρικά (`bg`), Βοσνιακά (`bs`), Καταλανικά (`ca`), Τσεχικά (`cs`), Ουαλικά (`cy`), Δανικά (`da`), Γερμανικά (`de`), Ελληνικά (`el`), Αγγλικά (`en`), Ισπανικά (`es`), Εσθονικά (`et`), Βασκικά (`eu`), Φινλανδικά (`fi`), Γαλλικά (`fr`), Ιρλανδικά (`ga`), Γαλικιανά (`gl`), Κροατικά (`hr`), Ουγγρικά (`hu`), Ισλανδικά (`is`), Ιταλικά (`it`), Λουξεμβουργιανά (`lb`), Λιθουανικά (`lt`), Λετονικά (`lv`), Σλαβομακεδονικά (`mk`), Μαλτεζικά (`mt`), Νορβηγικά Μποκμάλ (`nb`), Ολλανδικά (`nl`), Νορβηγικά Νινόρσκ (`nn`), Νορβηγικά (`no`), Πολωνικά (`pl`), Πορτογαλικά (`pt`), Ρουμανικά (`ro`), Ρωσικά (`ru`), Σλοβακικά (`sk`), Σλοβενικά (`sl`), Αλβανικά (`sq`), Σερβικά (`sr`), Σερβικά (Λατινικό) (`sr-latn`), Σουηδικά (`sv`), Τουρκικά (`tr`), Ουκρανικά (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Αντιμετώπιση προβλημάτων

- Λείπει λειτουργία: ελέγξτε την έκδοση και ανανεώστε.
- Δεν εμφανίζονται έξοδα: ελέγξτε το αέριο στην Ενέργεια.
- Χωρίς μηνιαία πρόβλεψη: ελέγξτε τρεις πλήρεις ημέρες.
- Χωρίς ετήσια πρόβλεψη: ελέγξτε προηγούμενους μήνες.
- Λάθος κόστος: ελέγξτε νόμισμα, τιμολόγιο, μονάδα και πάγιο.

<a name="aktualisierungen-und-support"></a>

## Ενημερώσεις και υποστήριξη

Οι ενημερώσεις βρίσκονται στις Ρυθμίσεις → Ενημερώσεις. Για χειροκίνητη εγκατάσταση αντικαταστήστε το αρχείο JavaScript.

- [Ενημερώσεις και υποστήριξη](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Άδεια

Ανεξάρτητο κοινοτικό έργο με άδεια MIT, χωρίς πρόσθετες βιβλιοθήκες καρτών ή υπηρεσίες cloud, όχι επίσημο προϊόν του Home Assistant.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
