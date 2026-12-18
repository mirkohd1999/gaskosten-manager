import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const code=fs.readFileSync(new URL("../dist/gaskosten-manager.js",import.meta.url),"utf8");
class Element {
  constructor(tag=""){this.tag=tag;this.children=[];this.attrs={};this.style={setProperty:(k,v)=>this.style[k]=v};this.textContent="";this.className="";this.open=false;this.events={};}
  attachShadow(){this.shadowRoot=new Element("shadow");return this.shadowRoot;}
  set innerHTML(html){this.markup=html;this.children=[new Element("section")];}
  append(...children){this.children.push(...children);}
  replaceChildren(){this.children=[];}
  setAttribute(k,v){this.attrs[k]=v;}
  addEventListener(k,v){this.events[k]=v;}
  dispatchEvent(e){this.lastEvent=e;}
  querySelector(selector){
    for(const c of this.children){
      if(typeof c!=="object")continue;
      if(selector.startsWith(".")?c.className===selector.slice(1):c.tag===selector)return c;
      const child=c.querySelector?.(selector);if(child)return child;
    }
    return null;
  }
  flatten(){return [this.textContent,...this.children.flatMap(c=>typeof c==="object"?c.flatten?.()||[]:[c])].filter(Boolean).join(" ");}
}
const registry=new Map();
class MockDate extends Date{
  constructor(...a){super(...(a.length?a:["2026-07-17T12:00:00Z"]));}
  static now(){return Date.parse("2026-07-17T12:00:00Z");}
}
class MockEvent{constructor(type,options){this.type=type;Object.assign(this,options);}}
const ctx=vm.createContext({HTMLElement:Element,document:{createElement:t=>new Element(t),createTextNode:t=>t},CustomEvent:MockEvent,Date:MockDate,navigator:{language:"de"},window:{},customElements:{get:k=>registry.get(k),define:(k,v)=>registry.set(k,v)}});
vm.runInContext(code,ctx);
const Card=registry.get("gaskosten-manager"),Editor=registry.get("gaskosten-manager-editor");
const costs="sensor.test_cost",energy="sensor.test_gas";
const days=Array.from({length:17},(_,i)=>({start:new Date(Date.UTC(2026,6,i+1)).toISOString(),change:2}));
const month=[{start:"2026-07-01T00:00:00Z",change:34}];
function hass(calls,{missing=false}={}){
  return {locale:{language:"de-DE"},config:{currency:"EUR",time_zone:"UTC"},callWS:async req=>{
    calls.push(req);
    if(req.type==="energy/get_prefs")return {energy_sources:[{type:"gas",stat_energy_from:energy,stat_cost:costs}]};
    if(req.type==="energy/info")return {cost_sensors:{}};
    if(req.type==="recorder/statistics_during_period"){
      const rows=req.period==="month"?month:missing&&req.start_time.startsWith("2026-07-12")?days.filter(row=>!row.start.includes("07-15")):days;
      return Object.fromEntries(req.statistic_ids.map(id=>[id,rows]));
    }
    throw Error(req.type);
  }};
}
async function render(config={},options={}){
  const calls=[],card=new Card();
  card.setConfig(config);card._hass=hass(calls,options);
  await card.refresh();
  return {card,calls,section:card.shadowRoot.querySelector("section")};
}

test("unconfigured billing adds no dashboard rows or extra statistics requests",async()=>{
  const {card,calls,section}=await render();
  assert.ok(!section.flatten().includes("Abrechnungszeitraum"));
  assert.equal(card.billingForecast,null);
  assert.equal(calls.filter(r=>r.type==="recorder/statistics_during_period"&&r.period==="day"&&r.statistic_ids.includes(costs)).length,1);
  assert.ok(card.shadowRoot.markup.includes('Gaskosten Manager'));
});

test("configured billing appends only inside the existing forecast section and preserves its open state",async()=>{
  const {card,calls,section}=await render({billing_start:"2026-07-14"});
  const forecast=section.querySelector(".forecast-details");
  assert.ok(forecast.flatten().includes("Abrechnungszeitraum"));
  assert.match(forecast.flatten(),/14\. Juli 2026.*13\. Juli 2027/);
  assert.ok(forecast.flatten().includes("Voraussichtliche Rückerstattung"));
  assert.ok(forecast.flatten().includes("Empfohlener monatlicher Abschlag"));
  assert.ok(!section.querySelector(".cost-details").flatten().includes("Abrechnungszeitraum"));
  assert.ok(!section.querySelector(".history").flatten().includes("Abrechnungszeitraum"));
  assert.equal(calls.filter(r=>r.type==="recorder/statistics_during_period"&&r.period==="day"&&r.statistic_ids.includes(costs)).length,2);
  assert.equal(forecast.open,false);forecast.open=true;card.render();
  assert.equal(card.shadowRoot.querySelector(".forecast-details").open,true);
});

test("budget mode does not imply actual instalments; disabled forecast makes no billing request",async()=>{
  const b=await render({billing_start:"2026-07-14",budget_typ:"budget"});
  const fc=b.section.querySelector(".forecast-details").flatten();
  assert.ok(fc.includes("Voraussichtliche Abrechnungskosten"));
  assert.ok(!fc.includes("Voraussichtliche Rückerstattung"));
  assert.ok(!fc.includes("Voraussichtliche Nachzahlung"));
  assert.ok(!fc.includes("Empfohlener monatlicher Abschlag"));
  const off=await render({billing_start:"2026-07-14",show_forecast:false});
  assert.equal(off.section.querySelector(".forecast-details"),null);
  assert.equal(off.calls.filter(r=>r.type==="recorder/statistics_during_period"&&r.period==="day"&&r.statistic_ids.includes(costs)).length,1);
});

test("incomplete billing period is visible as unavailable without hiding the original forecast",async()=>{
  const {card,section}=await render({billing_start:"2026-07-14"},{missing:true});
  assert.equal(card.billingForecast,null);
  const fc=section.querySelector(".forecast-details").flatten();
  assert.ok(fc.includes("Keine Abrechnungsprognose"));
  assert.ok(fc.includes("Voraussichtliche Monatskosten"));
});

test("visual editor saves and clears the optional start date",()=>{
  const editor=new Editor();editor._hass=hass([]);editor.setConfig({});
  const findDate=el=>{
    if(el.tag==="input"&&el.type==="date")return el;
    for(const c of el.children||[]){if(typeof c==="object"){const r=findDate(c);if(r)return r;}}
    return null;
  };
  let input=findDate(editor);assert.equal(input.value,"");
  input.value="2026-07-14";input.events.change();
  assert.equal(editor.lastEvent.detail.config.billing_start,"2026-07-14");
  input=findDate(editor);assert.equal(input.value,"2026-07-14");
  input.value="";input.events.change();
  assert.equal(editor.lastEvent.detail.config.billing_start,"");
});

const {billingPeriod,validBillingDate,billingForecastFromDays}=vm.runInContext("({billingPeriod,validBillingDate,billingForecastFromDays})",ctx);
test("annual billing anniversary, inclusive display end and leap-day handling",()=>{
  assert.equal(validBillingDate("2026-02-29"),false);
  assert.equal(validBillingDate("2024-02-29"),true);
  assert.equal(billingPeriod("2027-01-01","2026-07-17"),null);
  const a=billingPeriod("2024-07-14","2026-07-17");
  assert.equal(a.start,"2026-07-14");assert.equal(a.end,"2027-07-14");
  const leap=billingPeriod("2020-02-29","2024-02-28");
  assert.equal(leap.start,"2023-02-28");assert.equal(leap.end,"2024-02-29");
});
test("billing forecast matches the electricity card formula including proration and rounding",()=>{
  const period=billingPeriod("2026-07-14","2026-07-17");
  const f=billingForecastFromDays({[costs]:days},[costs],"UTC","2026-07-17",period,12.5,"month",120);
  assert.equal(f.elapsed,3);assert.equal(f.totalDays,365);
  assert.ok(Math.abs(f.total-880)<1e-8);
  assert.ok(Math.abs(f.settlement-560)<1e-8);
  assert.ok(Math.abs(f.recommended-880/12)<1e-8);
  const low=billingForecastFromDays({[costs]:days},[costs],"UTC","2026-07-17",period,1,"day",20);
  assert.ok(Math.abs(low.total-1095)<1e-8);assert.ok(Math.abs(low.settlement+855)<1e-8);
  assert.equal(billingForecastFromDays({[costs]:days},[costs],"UTC","2026-07-16",period,12.5,"month",120),null);
  assert.equal(billingForecastFromDays({[costs]:days},[costs,"sensor.missing"],"UTC","2026-07-17",period,12.5,"month",120),null);
  const dup={ [costs]:[...days,days[14]] };
  assert.equal(billingForecastFromDays(dup,[costs],"UTC","2026-07-17",period,12.5,"month",120),null);
});
test("billing can show a projected additional payment and rounded-up monthly instalment",async()=>{
  const {section}=await render({billing_start:"2026-07-14",abschlag:50});
  const txt=section.querySelector(".forecast-details").flatten();
  assert.ok(txt.includes("Voraussichtliche Nachzahlung"));
  assert.match(txt,/Empfohlener monatlicher Abschlag.*73,34/);
});
test("billing can work even if the separate current month day query fails",async()=>{
  const calls=[],card=new Card();card.setConfig({billing_start:"2026-07-14"});
  const h=hass(calls),original=h.callWS;
  h.callWS=async req=>{
    if(req.period==="day"&&req.start_time.startsWith("2026-06-29"))throw Error("monthly daily data unavailable");
    return original(req);
  };
  card._hass=h;await card.refresh();
  assert.equal(card.dailyIndex,null);assert.ok(card.billingForecast);
  assert.ok(card.shadowRoot.querySelector(".forecast-details").flatten().includes("Empfohlener monatlicher Abschlag"));
});
