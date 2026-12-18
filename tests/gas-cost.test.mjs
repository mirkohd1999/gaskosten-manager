import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

class Element {
  constructor(tag=""){this.tag=tag;this.children=[];this.attributes={};this.style={setProperty:(key,value)=>{this.style[key]=value;}};}
  append(...els){this.children.push(...els);}
  replaceChildren(){this.children=[];}
  setAttribute(key,value){this.attributes[key]=value;}
  addEventListener(){}
  attachShadow(){this.shadowRoot=new Element("shadow");}
  set innerHTML(value){this.html=value;this.children=[new Element("section")];}
  querySelector(sel){
    const match=sel.startsWith(".")?e=>e.className===sel.slice(1):e=>e.tag===sel;
    for(const child of this.children){if(!(child instanceof Element))continue;if(match(child))return child;const found=child.querySelector(sel);if(found)return found;}
    return null;
  }
}
const registry=new Map();
const context=vm.createContext({HTMLElement:Element,document:{createElement:tag=>new Element(tag),createTextNode:text=>({textContent:text})},
  window:{},navigator:{language:"de"},customElements:{get:name=>registry.get(name),define:(name,cls)=>registry.set(name,cls)}});
const source=fs.readFileSync(new URL("../dist/gaskosten-manager.js",import.meta.url),"utf8");
const {translations,t,languageKey,monthlyFee,dayKey,dailyIndex,dailyCost,forecastFromDays,balance,GaskostenManager}=vm.runInContext(source+"\n;({translations,t,languageKey,monthlyFee,dayKey,dailyIndex,dailyCost,forecastFromDays,balance,GaskostenManager});",context);
const keys=Object.keys(translations.en).sort();
test("all 42 language codes have all labels and valid locale selection",()=>{
  assert.equal(Object.keys(translations).length,42);
  for(const [lang,labels] of Object.entries(translations)){
    assert.deepEqual(Object.keys(labels).sort(),keys,lang);
    for(const [key,val] of Object.entries(labels)){
      assert.equal(typeof val,"string",lang+"/"+key);
      assert.ok(val.trim(),lang+"/"+key);
      assert.ok(t({language:lang},key),lang+"/"+key);
    }
    assert.equal(languageKey({language:lang}),lang);
  }
  assert.equal(t({language:"de-DE"},"forecastTitle"),"Kostenprognose");
  assert.equal(t({language:"xx"},"forecastTitle"),translations.en.forecastTitle);
  assert.equal(languageKey({language:"sr_Latn_RS"}),"sr-latn");
  assert.ok(!source.includes("Stromkosten Manager"));
});
const day=(date,change)=>({start:date+"T00:00:00Z",change});
const sample={gas:[day("2028-02-01",2),day("2028-02-02",3),day("2028-02-03",4),day("2028-02-04",999)]};
test("month forecast uses only completed days, leap-month length, and one fixed fee",()=>{
  const idx=dailyIndex(sample,["gas"],"UTC");
  const f=forecastFromDays(idx,["gas"],"2028-02-04",12,120);
  assert.equal(f.monthly,99);
  assert.equal(f.monthlyLeft,21);
  assert.equal(f.days,3);
  assert.equal(dailyCost(idx,["gas"],"2028-02-04"),999);
});
test("no forecast before three days, when records are missing, null, empty, or duplicated",()=>{
  assert.equal(forecastFromDays(dailyIndex(sample,["gas"],"UTC"),["gas"],"2028-02-03",12,120),null);
  for(const rows of [sample.gas.slice(1),[...sample.gas,day("2028-02-02",3)],[...sample.gas.slice(0,1),day("2028-02-02",null),...sample.gas.slice(2)],[...sample.gas.slice(0,1),day("2028-02-02",""),...sample.gas.slice(2)]]){
    assert.equal(forecastFromDays(dailyIndex({gas:rows},["gas"],"UTC"),["gas"],"2028-02-04",12,120),null);
  }
});
test("zero consumption counts as data; multiple cost sensors must be complete",()=>{
  const rows=[1,2,3].map(d=>day("2026-04-0"+d,0));
  const idx=dailyIndex({a:rows,b:rows},["a","b"],"UTC");
  assert.equal(forecastFromDays(idx,["a","b"],"2026-04-04",10,8).monthlyLeft,-2);
  assert.equal(forecastFromDays(idx,["a","missing"],"2026-04-04",10,8),null);
});
test("date grouping uses Home Assistant timezone and handles DST",()=>{
  const data={gas:[{start:"2026-03-28T23:00:00Z",change:5},{start:"2026-03-29T22:00:00Z",change:8}]};
  const idx=dailyIndex(data,["gas"],"Europe/Berlin");
  assert.equal(dailyCost(idx,["gas"],"2026-03-29"),5);
  assert.equal(dailyCost(idx,["gas"],"2026-03-30"),8);
});
test("fee periods and existing tariff defaults are compatible",()=>{
  assert.equal(monthlyFee(1,"day",new Date("2028-02-01")),29);
  assert.equal(monthlyFee(120,"year",new Date("2028-02-01")),10);
  assert.equal(monthlyFee(12.5,"month",new Date("2028-02-01")),12.5);
  assert.equal(balance(20,12.5,120).total,32.5);
  assert.equal(GaskostenManager.getStubConfig().show_forecast,true);
});
test("card renders gas budget, today's costs, forecast and history with no solar data",()=>{
  const card=new GaskostenManager();
  card.config={...GaskostenManager.getStubConfig()};
  card._hass={language:"de",config:{time_zone:"Europe/Berlin",currency:"EUR"}};
  card.cost=20;card.rows=[];card.currentMonth=new Date();card.dailyDate=dayKey(new Date(),"Europe/Berlin");
  card.dailyIds=["gas"];card.dailyIndex=dailyIndex({},["gas"],"Europe/Berlin");
  card.render();
  assert.ok(card.shadowRoot.html.includes("Gaskosten Manager"));
  assert.ok(card.shadowRoot.querySelector(".amount").textContent.includes("32,50"));
  assert.ok(card.shadowRoot.querySelector(".cost-details"));
  assert.ok(card.shadowRoot.querySelector(".forecast-details"));
  assert.ok(card.shadowRoot.querySelector(".history"));
  card.shadowRoot.querySelector(".forecast-details").open=true;
  card.render();
  assert.equal(card.shadowRoot.querySelector(".forecast-details").open,true);
  card.config.show_forecast=false;card.render();
  assert.equal(card.shadowRoot.querySelector(".forecast-details"),null);
});
test("optional daily statistics failure preserves current monthly data, and gas sources only",async()=>{
  const card=new GaskostenManager();
  const calls=[];
  card.config={...GaskostenManager.getStubConfig()};
  const now=new Date(),ym=dayKey(now,"Europe/Berlin").slice(0,7);
  card._hass={language:"de",config:{currency:"EUR",time_zone:"Europe/Berlin"},callWS:async req=>{
    calls.push(req);
    if(req.type==="energy/get_prefs")return {energy_sources:[{type:"grid",stat_cost:"electricity"},{type:"gas",stat_cost:"gas"}]};
    if(req.type==="energy/info")return {};
    if(req.period==="month")return {gas:[{start:ym+"-01T00:00:00Z",change:20}]};
    throw Error("daily stats unavailable");
  }};
  await card.refresh();
  assert.equal(card.error,null);
  assert.equal(card.cost,20);
  assert.equal(card.dailyIndex,null);
  const rec=calls.filter(r=>r.type==="recorder/statistics_during_period");
  assert.equal(rec.length,2);
  assert.equal(rec[0].statistic_ids.join(","),"gas");
});

test("annual forecast combines recorded earlier months, estimated remaining months and fixed fees",()=>{
  const idx=dailyIndex(sample,["gas"],"UTC");
  const f=forecastFromDays(idx,["gas"],"2028-02-04",12,120,new Map([["2028-01",90]]));
  assert.equal(f.monthly,99);
  assert.equal(f.yearly,1239);
  assert.equal(f.yearlyLeft,201);
});
test("annual forecast is independently unavailable when a past month is missing",()=>{
  const idx=dailyIndex(sample,["gas"],"UTC");
  const f=forecastFromDays(idx,["gas"],"2028-02-04",12,120);
  assert.equal(f.monthly,99);
  assert.equal(f.yearly,null);
  assert.equal(f.yearlyLeft,null);
});
test("January annual forecast and leap-year daily fees are correctly calculated",()=>{
  const rows=[1,2,3].map(d=>day("2028-01-0"+d,3));
  const idx=dailyIndex({gas:rows},["gas"],"UTC");
  const f=forecastFromDays(idx,["gas"],"2028-01-04",31,120,new Map(),date=>monthlyFee(1,"day",date));
  assert.equal(f.monthly,124);
  assert.equal(f.yearly,1464);
  assert.equal(f.yearlyLeft,-24);
});
test("zero recorded monthly costs are valid and annual fees are counted once",()=>{
  const idx=dailyIndex(sample,["gas"],"UTC");
  const f=forecastFromDays(idx,["gas"],"2028-02-04",10,120,new Map([["2028-01",0]]),date=>monthlyFee(120,"year",date));
  assert.equal(f.yearly,1125);
  assert.equal(f.yearlyLeft,315);
});
test("annual forecast is displayed in the same expandable section",()=>{
  const OriginalDate=Date;
  context.Date=class extends Date {
    constructor(...args){super(...(args.length?args:["2028-02-04T12:00:00Z"]));}
    static now(){return new OriginalDate("2028-02-04T12:00:00Z").getTime();}
  };
  try{
    const card=new GaskostenManager();
    card.config={...GaskostenManager.getStubConfig(),grundpreis:12};
    card._hass={language:"de",config:{time_zone:"UTC",currency:"EUR"}};
    card.cost=9;card.currentMonth=new Date("2028-02-01");
    card.rows=[["2028-02",9],["2028-01",90]];
    card.dailyDate="2028-02-04";card.dailyIds=["gas"];card.dailyIndex=dailyIndex(sample,["gas"],"UTC");
    card.render();
    const flatten=el=>[el.textContent,...el.children.flatMap(flatten)].filter(Boolean);
    let txt=flatten(card.shadowRoot.querySelector(".forecast-details"));
    assert.ok(txt.includes("Voraussichtliche Monatskosten"));
    assert.ok(txt.includes("Voraussichtliche Jahreskosten"));
    assert.ok(txt.includes("Voraussichtliches Jahresbudget übrig"));
    card.rows=[["2028-02",9]];card.render();
    txt=flatten(card.shadowRoot.querySelector(".forecast-details"));
    assert.ok(txt.includes(translations.de.forecastYearMissing));
    assert.ok(txt.includes("Voraussichtliche Monatskosten"));
  }finally{delete context.Date;}
});
