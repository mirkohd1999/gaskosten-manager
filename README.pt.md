<!-- readme-translation-sha256: 3bd77587bbd8356601516c60f0e333b7c75f4d8764a5f5858db24306cbe69bb8 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> O README alemão é a referência. [Deutsch](README.md).

# 🔥 Gaskosten Manager

**Os teus custos de gás num relance, diretamente no Home Assistant.**

Acompanha o consumo e o orçamento e estima os custos do mês e do ano civil.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/gaskosten-manager?label=Version)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/gaskosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/gaskosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/gaskosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=gaskosten-manager&category=plugin)

## Índice

- [Funcionalidades](#funktionen)
- [Instalação](#installation)
- [Painel](#dashboard)
- [Cálculo dos custos](#kostenberechnung)
- [Idiomas e moedas](#sprachen-und-währungen)
- [Resolução de problemas](#fehlerbehebung)
- [Atualizações e suporte](#aktualisierungen-und-support)
- [Licença](#lizenz)

<a name="funktionen"></a>

## Funcionalidades

| Detalhes dos custos | Funcionalidades |
| --- | --- |
| Custo do gás hoje | Custos do dia, totais mensais e histórico até doze meses. |
| Orçamento mensal de gás | Pagamento mensal ou orçamento próprio, saldo e indicador colorido. |
| Taxa fixa | Taxa fixa diária, mensal ou anual e custos registados no painel Energia. |
| Previsão de custos | Previsões mensal e anual com saldo ou excesso. |
| Período de faturação | Custo estimado da faturação · Reembolso estimado / Pagamento adicional estimado · Prestação mensal recomendada |
| Painel | Editor gráfico, temas claro e escuro, visualização móvel. |
| Idiomas e moedas | 42 códigos de idioma e moeda independente. |

<a name="installation"></a>

## Instalação

### Requisitos

Configura o consumo e os custos de gás no painel Energia. Não são necessários ajudantes adicionais nem configuração em Dispositivos e serviços.

- [Home Assistant Energy](https://www.home-assistant.io/docs/energy/)
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/)

### Através do Marketplace

Abre Definições → Marketplace, procura Gaskosten Manager, instala e atualiza o navegador com Ctrl+F5.

### Repositório personalizado

Se o projeto não aparecer, usa Definições → Marketplace → Adicionar por ligação ou os repositórios personalizados HACS. Escolhe Painel.

```text
https://github.com/mirkohd1999/gaskosten-manager
```

### Instalação manual

Descarrega [`gaskosten-manager.js`](https://github.com/mirkohd1999/gaskosten-manager/releases/latest/download/gaskosten-manager.js) e guarda-o em `/config/www/gaskosten-manager/gaskosten-manager.js`. Reinicia o Home Assistant se www foi criado agora. Em Definições → Painéis → Recursos, adiciona `/local/gaskosten-manager/gaskosten-manager.js` como módulo JavaScript e atualiza. Não combines instalação manual e Marketplace.

<a name="dashboard"></a>

## Painel

Edita um painel, adiciona Gaskosten Manager e guarda. Define pagamento ou orçamento mensal, taxa fixa, período e moeda. O indicador é verde abaixo de 80%, laranja a partir de 80% e vermelho se o orçamento for ultrapassado.

### Pré-visualização

<p align="center"><img src="docs/preview.svg" alt="Gaskosten Manager – Pré-visualização" width="420"></p>

### Gaskosten Manager

A previsão mensal usa a média dos custos de consumo dos dias concluídos (pelo menos três completos), multiplicada pelos dias do mês, mais a taxa fixa. A anual soma os meses anteriores registados e estima os restantes com essa média e respetivas taxas fixas. O orçamento anual é doze vezes o mensal. Não são inventados dados em falta; o clima, a estação de aquecimento e as tarifas podem alterar os custos.

Opcionalmente, define a data de início da faturação no editor (`billing_start`, formato `YYYY-MM-DD`). O período repete-se a cada doze meses; 29 de fevereiro passa a 28 nos anos não bissextos. A previsão de faturação aparece na previsão de custos. No modo de prestações apresenta o reembolso ou pagamento adicional estimado e a prestação recomendada (um duodécimo do custo previsto, arredondado para cima à unidade monetária mínima). No modo orçamento mostra apenas os custos estimados. Sem data, a apresentação não muda.

Previsão indisponível: são necessários pelo menos três dias completos e estatísticas de custos completas desde o início da faturação. Estimativa linear dos dias completos; encargo fixo proporcional. O modo de prestações assume doze prestações mensais atuais, não pagamentos reais.

<details>
<summary>Exemplos YAML opcionais</summary>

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

Período da taxa fixa: `day`, `month` ou `year`. Tipo de orçamento: `payment` ou `budget`. Uma moeda vazia usa a moeda do Home Assistant. `kostensensor` permite indicar uma estatística personalizada. As configurações existentes são compatíveis.

```yaml
- url: /local/gaskosten-manager/gaskosten-manager.js
  type: module
```

</details>

<a name="kostenberechnung"></a>

## Cálculo dos custos

| Detalhes dos custos | EUR |
| --- | ---: |
| Mensalidade | € 120,00 |
| Taxa fixa mensal | € 12,50 |
| Orçamento de consumo | € 107,50 |
| Custo do consumo | € 30,00 |
| Custo mensal total | **€ 42,50** |
| Restam | **€ 77,50** |
| Utilização do orçamento | 27,91 % |

O total é o custo de consumo registado mais a taxa fixa; não a contes duas vezes. O orçamento de consumo é o orçamento mensal menos a taxa fixa. A diária é multiplicada pelos dias do calendário e a anual dividida por doze. Um contador em m³ com tarifa em kWh pode requerer conversão pelo poder calorífico e fator de conversão. As estatísticas são atualizadas cerca de cada cinco minutos e podem apresentar atraso.

<a name="sprachen-und-währungen"></a>

## Idiomas e moedas

O cartão e editor seguem o idioma do Home Assistant (42 códigos, incluindo as 24 línguas oficiais da UE). Inglês como alternativa. A moeda deve corresponder aos dados; não há conversão. Nem todas as traduções foram revistas por falantes nativos.

<details>
<summary>42 · Idiomas e moedas</summary>

bielorrusso (`be`), búlgaro (`bg`), bósnio (`bs`), catalão (`ca`), tcheco (`cs`), galês (`cy`), dinamarquês (`da`), alemão (`de`), grego (`el`), inglês (`en`), espanhol (`es`), estoniano (`et`), basco (`eu`), finlandês (`fi`), francês (`fr`), irlandês (`ga`), galego (`gl`), croata (`hr`), húngaro (`hu`), islandês (`is`), italiano (`it`), luxemburguês (`lb`), lituano (`lt`), letão (`lv`), macedônio (`mk`), maltês (`mt`), bokmål norueguês (`nb`), holandês (`nl`), nynorsk norueguês (`nn`), norueguês (`no`), polonês (`pl`), português (`pt`), romeno (`ro`), russo (`ru`), eslovaco (`sk`), esloveno (`sl`), albanês (`sq`), sérvio (`sr`), sérvio (latim) (`sr-latn`), sueco (`sv`), turco (`tr`), ucraniano (`uk`).

</details>

<a name="fehlerbehebung"></a>

## Resolução de problemas

- Função em falta: verifica a versão e atualiza o navegador.
- Sem custos: verifica a configuração do gás em Energia.
- Sem previsão mensal: verifica três dias completos.
- Sem previsão anual: verifica os meses anteriores.
- Custo incorreto: verifica moeda, tarifa, unidade e taxa fixa.

<a name="aktualisierungen-und-support"></a>

## Atualizações e suporte

As atualizações estão em Definições → Atualizações. Em instalações manuais substitui o ficheiro JavaScript.

- [Atualizações e suporte](https://github.com/mirkohd1999/gaskosten-manager/releases/latest)
- [CHANGELOG](CHANGELOG.md)
- [GitHub Issues](https://github.com/mirkohd1999/gaskosten-manager/issues)

<a name="lizenz"></a>

## Licença

Projeto comunitário independente com licença MIT, sem bibliotecas de cartões adicionais ou serviços na nuvem, não afiliado ao Home Assistant.

[MIT](LICENSE) · [mirkohd1999](https://github.com/mirkohd1999)
