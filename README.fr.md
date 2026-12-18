<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Le README allemand fait référence. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Vos coûts de gaz en un coup d’œil, directement dans Home Assistant.**

Suivez vos dépenses et votre budget, et estimez les coûts du mois et de l’année civile.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Sommaire

- [Fonctionnalités](#funktionen)
- [Installation](#installation)
- [Tableau de bord](#dashboard)
- [Calcul des coûts](#kostenberechnung)
- [Langues et devises](#sprachen-und-währungen)
- [Dépannage](#fehlerbehebung)
- [Mises à jour et assistance](#aktualisierungen-und-support)
- [Licence](#lizenz)

<a name="funktionen"></a>

## Fonctionnalités

| Détail des coûts | Fonctionnalités |
| --- | --- |
| Coût du gaz aujourd’hui | Coût du jour, total mensuel et historique jusqu’à douze mois. |
| Budget mensuel de gaz | Acompte ou budget mensuel avec solde et indicateur coloré. |
| Abonnement | Abonnement journalier, mensuel ou annuel, coûts enregistrés dans le tableau de bord Énergie. |
| Prévision des coûts | Prévisions mensuelle et annuelle avec solde ou dépassement. |
| Période de facturation | Coût estimé de la période · Remboursement estimé / Supplément estimé à payer · Mensualité conseillée |
| Tableau de bord | Éditeur graphique, thèmes clair et sombre, affichage mobile. |
| Langues et devises | 42 codes de langue et devise indépendante. |

<a name="installation"></a>

## Installation

### Prérequis

Configurez la consommation et les coûts du gaz dans le tableau de bord Énergie. L’extension ne nécessite aucun assistant supplémentaire ni configuration dans Appareils et services.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Via le Marketplace

Ouvrez Paramètres → Marketplace, recherchez Gaskosten Manager, installez-le puis actualisez le navigateur (Ctrl+F5).

### Dépôt personnalisé

Si le projet est absent, utilisez Paramètres → Marketplace → Ajouter via un lien, ou les dépôts personnalisés de HACS. Sélectionnez le type Tableau de bord.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Installation manuelle

Téléchargez [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) et enregistrez-le dans `/config/www/gaskosten-manager/gaskosten-manager.js`. Redémarrez Home Assistant si le dossier www vient d’être créé. Dans Paramètres → Tableaux de bord → Ressources, ajoutez `/local/gaskosten-manager/gaskosten-manager.js` comme module JavaScript, puis actualisez. Ne combinez pas les installations manuelle et Marketplace.

<a name="dashboard"></a>

## Tableau de bord

Modifiez un tableau de bord, ajoutez la carte Gaskosten Manager et enregistrez-la. Réglez l’acompte ou le budget, l’abonnement, sa période et la devise. Le voyant est vert sous 80 %, orange à partir de 80 % et rouge en cas de dépassement.

### Aperçu

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Aperçu" width="420"></p>

### Gaskosten Manager

La prévision mensuelle utilise la moyenne des coûts de consommation des jours terminés (au moins trois jours complets), multipliée par les jours du mois, plus l’abonnement. La prévision annuelle additionne les mois précédents enregistrés et estime les mois restants avec cette moyenne et les abonnements correspondants. Le budget annuel vaut douze budgets mensuels. Les données manquantes ne sont pas remplacées ; le temps, la saison de chauffage et les tarifs peuvent modifier les coûts.

Facultatif : choisissez la date de début de facturation dans l’éditeur (`billing_start`, format `YYYY-MM-DD`). La période se renouvelle tous les douze mois ; le 29 février devient le 28 février les années non bissextiles. La prévision de facturation apparaît sous la prévision des coûts. En mode mensualités, elle indique le remboursement ou le supplément estimé et la mensualité conseillée (un douzième du coût prévu, arrondi à l’unité monétaire supérieure). En mode budget, seuls les coûts estimés sont affichés. Sans date, l’affichage reste inchangé.

Prévision indisponible : au moins trois jours terminés et des statistiques de coûts complètes depuis le début de la période sont nécessaires. Estimation linéaire à partir des jours terminés ; abonnement au prorata. Le mode mensualités suppose douze mensualités actuelles, non les paiements réels.

<details>
<summary>Exemples YAML facultatifs</summary>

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

Période de l’abonnement : `day`, `month` ou `year`. Type de `budget` : `payment` ou `budget`. Une devise vide reprend celle de Home Assistant. `kostensensor` peut désigner une statistique de coût personnalisée. Les configurations existantes restent compatibles.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Calcul des coûts

| Détail des coûts | EUR |
| --- | ---: |
| Mensualité | 120,00 € |
| Abonnement mensuel | 12,50 € |
| Budget de consommation | 107,50 € |
| Coût de consommation | 30,00 € |
| Coût mensuel total | **42,50 €** |
| restants | **77,50 €** |
| Utilisation du budget | 27,91 % |

Le total est la somme du coût de consommation enregistré et de l’abonnement ; ne comptez pas l’abonnement deux fois. Le budget de consommation est le budget mensuel moins l’abonnement. Le tarif journalier est multiplié par les jours calendaires, le tarif annuel divisé par douze. La conversion d’un compteur en m³ vers un tarif en kWh peut nécessiter le pouvoir calorifique et le coefficient de conversion. Les statistiques sont actualisées environ toutes les cinq minutes et peuvent être retardées.

<a name="sprachen-und-währungen"></a>

## Langues et devises

La carte et l’éditeur suivent la langue de Home Assistant (42 codes dont les 24 langues officielles de l’UE). Repli sur l’anglais. La devise doit correspondre aux statistiques enregistrées ; aucune conversion. Toutes les traductions ne sont pas relues par des locuteurs natifs.

<details>
<summary>42 · Langues et devises</summary>

biélorusse (`be`), bulgare (`bg`), bosniaque (`bs`), catalan (`ca`), tchèque (`cs`), gallois (`cy`), danois (`da`), allemand (`de`), grec (`el`), anglais (`en`), espagnol (`es`), estonien (`et`), basque (`eu`), finnois (`fi`), français (`fr`), irlandais (`ga`), galicien (`gl`), croate (`hr`), hongrois (`hu`), islandais (`is`), italien (`it`), luxembourgeois (`lb`), lituanien (`lt`), letton (`lv`), macédonien (`mk`), maltais (`mt`), norvégien bokmål (`nb`), néerlandais (`nl`), norvégien nynorsk (`nn`), norvégien (`no`), polonais (`pl`), portugais (`pt`), roumain (`ro`), russe (`ru`), slovaque (`sk`), slovène (`sl`), albanais (`sq`), serbe (`sr`), serbe (latin) (`sr-latn`), suédois (`sv`), turc (`tr`), ukrainien (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Dépannage

- Fonction manquante : vérifiez la version et actualisez le navigateur.
- Pas de coût : vérifiez la configuration du gaz dans Énergie.
- Pas de prévision mensuelle : vérifiez au moins trois jours complets.
- Pas de prévision annuelle : vérifiez les mois précédents.
- Coût erroné : vérifiez devise, tarif, unité et abonnement.

<a name="aktualisierungen-und-support"></a>

## Mises à jour et assistance

Les mises à jour se trouvent dans Paramètres → Mises à jour. Pour une installation manuelle, remplacez le fichier JavaScript.

- [Mises à jour et assistance](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licence

Projet communautaire indépendant sous licence MIT, sans bibliothèque de cartes supplémentaire ni service cloud et non affilié à Home Assistant.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
