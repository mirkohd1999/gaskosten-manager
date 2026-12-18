<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> La versión alemana de README es la referencia. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Tus costes de gas de un vistazo, directamente en Home Assistant.**

Controla el consumo y el presupuesto y estima los costes del mes y del año natural.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Índice

- [Funciones](#funktionen)
- [Instalación](#installation)
- [Panel](#dashboard)
- [Cálculo de costes](#kostenberechnung)
- [Idiomas y monedas](#sprachen-und-währungen)
- [Solución de problemas](#fehlerbehebung)
- [Actualizaciones y soporte](#aktualisierungen-und-support)
- [Licencia](#lizenz)

<a name="funktionen"></a>

## Funciones

| Detalle de costes | Funciones |
| --- | --- |
| Coste del gas hoy | Costes de hoy, totales mensuales e historial de hasta doce meses. |
| Presupuesto mensual de gas | Cuota mensual o presupuesto propio con saldo e indicador de color. |
| Cuota fija | Cuota fija diaria, mensual o anual y costes registrados en Energía. |
| Previsión de costes | Previsiones mensual y anual con saldo previsto o exceso. |
| Período de facturación | Coste estimado de facturación · Reembolso estimado / Pago adicional estimado · Cuota mensual recomendada |
| Panel | Editor gráfico, temas claro y oscuro y diseño móvil. |
| Idiomas y monedas | 42 códigos de idioma y moneda independiente. |

<a name="installation"></a>

## Instalación

### Requisitos

Configura el consumo y los costes de gas en el panel de Energía. No necesitas ayudantes adicionales ni configurar dispositivos o servicios.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Desde Marketplace

Abre Ajustes → Marketplace, busca Gaskosten Manager, instálalo y actualiza el navegador con Ctrl+F5.

### Repositorio personalizado

Si el proyecto no aparece, usa Ajustes → Marketplace → Añadir mediante enlace o los repositorios personalizados de HACS. Selecciona Panel.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Instalación manual

Descarga [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) y guárdalo en `/config/www/gaskosten-manager/gaskosten-manager.js`. Reinicia Home Assistant si acabas de crear www. En Ajustes → Paneles → Recursos, añade `/local/gaskosten-manager/gaskosten-manager.js` como módulo JavaScript y actualiza. No combines las instalaciones manual y de Marketplace.

<a name="dashboard"></a>

## Panel

Edita un panel, añade la tarjeta Gaskosten Manager y guárdala. Configura la cuota o el presupuesto mensual, cuota fija, periodo y moneda. El indicador es verde por debajo del 80 %, naranja desde el 80 % y rojo si superas el presupuesto.

### Vista previa

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Vista previa" width="420"></p>

### Gaskosten Manager

La previsión mensual usa la media de los costes de consumo de los días terminados (mínimo tres días completos), multiplicada por los días del mes, más la cuota fija. La anual suma los costes registrados de los meses anteriores y estima los restantes con esa media y sus cuotas fijas. El presupuesto anual es doce veces el mensual. No se inventan datos ausentes; el clima, la calefacción y los cambios de tarifa pueden alterar los costes.

Opcional: elige la fecha de inicio de facturación en el editor (`billing_start`, formato `YYYY-MM-DD`). El período se renueva cada doce meses; el 29 de febrero pasa al 28 en años no bisiestos. La previsión aparece en la previsión de costes. En el modo de cuotas muestra el reembolso o pago adicional estimado y la cuota recomendada (una doceava parte del coste previsto, redondeada al alza a la unidad monetaria mínima). En modo presupuesto solo muestra el coste estimado. Sin fecha no cambia la pantalla.

Previsión no disponible: se requieren al menos tres días completos y estadísticas de costes completas desde el inicio de la facturación. Estimación lineal de los días completos; cuota fija prorrateada. El modo de cuotas supone doce cuotas mensuales actuales, no pagos reales.

<details>
<summary>Ejemplos YAML opcionales</summary>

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

Periodo de cuota fija: `day`, `month` o `year`. Tipo de presupuesto: `payment` o `budget`. Una moneda vacía utiliza la de Home Assistant. `kostensensor` permite indicar una estadística de coste personalizada. Se mantienen las configuraciones existentes.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Cálculo de costes

| Detalle de costes | EUR |
| --- | ---: |
| Cuota mensual | 120,00 € |
| Cuota fija mensual | 12,50 € |
| Presupuesto de consumo | 107,50 € |
| Coste de consumo | 30,00 € |
| Coste mensual total | **42,50 €** |
| Quedan | **77,50 €** |
| Uso del presupuesto | 27,91 % |

El total es el coste de consumo registrado más la cuota fija; no la cuentes dos veces. El presupuesto de consumo es el presupuesto mensual menos la cuota fija. Multiplica la cuota diaria por los días naturales o divide la anual entre doce. Un contador en m³ y una tarifa en kWh pueden requerir el poder calorífico y el factor de conversión. Las estadísticas se actualizan aproximadamente cada cinco minutos y pueden retrasarse.

<a name="sprachen-und-währungen"></a>

## Idiomas y monedas

La tarjeta y el editor siguen el idioma de Home Assistant (42 códigos, incluidas las 24 lenguas oficiales de la UE). El idioma alternativo es el inglés. La moneda debe coincidir con las estadísticas; no hay conversión. No todas las traducciones han sido revisadas por hablantes nativos.

<details>
<summary>42 · Idiomas y monedas</summary>

bielorruso (`be`), búlgaro (`bg`), bosnio (`bs`), catalán (`ca`), checo (`cs`), galés (`cy`), danés (`da`), alemán (`de`), griego (`el`), inglés (`en`), español (`es`), estonio (`et`), euskera (`eu`), finés (`fi`), francés (`fr`), irlandés (`ga`), gallego (`gl`), croata (`hr`), húngaro (`hu`), islandés (`is`), italiano (`it`), luxemburgués (`lb`), lituano (`lt`), letón (`lv`), macedonio (`mk`), maltés (`mt`), noruego bokmal (`nb`), neerlandés (`nl`), noruego nynorsk (`nn`), noruego (`no`), polaco (`pl`), portugués (`pt`), rumano (`ro`), ruso (`ru`), eslovaco (`sk`), esloveno (`sl`), albanés (`sq`), serbio (`sr`), serbio (latino) (`sr-latn`), sueco (`sv`), turco (`tr`), ucraniano (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Solución de problemas

- Falta una función: comprueba la versión y actualiza el navegador.
- Sin costes: revisa la configuración de gas en Energía.
- Sin previsión mensual: comprueba tres días completos.
- Sin previsión anual: comprueba los meses anteriores.
- Coste incorrecto: revisa moneda, tarifa, unidad y cuota fija.

<a name="aktualisierungen-und-support"></a>

## Actualizaciones y soporte

Las actualizaciones están en Ajustes → Actualizaciones. En instalaciones manuales, sustituye el archivo JavaScript.

- [Actualizaciones y soporte](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licencia

Proyecto comunitario independiente con licencia MIT; no requiere bibliotecas de tarjetas adicionales ni servicios en la nube y no está afiliado a Home Assistant.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
