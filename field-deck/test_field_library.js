/* Dependency-free tests of the actual embedded application script with a DOM test double. */
const fs = require("node:fs"), vm = require("node:vm"), assert = require("node:assert/strict");
const html = fs.readFileSync(__dirname+"/index.html", "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
class El {
  constructor(tag="div") { this.tagName=tag; this.value=""; this.children=[]; this.attributes={}; this.dataset={}; this._text=""; this.hidden=false; this.handlers={}; this.didFocus=false; }
  set textContent(v){ this._text=String(v); this.children=[]; }
  get textContent(){ return this._text+this.children.map(x=>x.textContent).join(""); }
  append(...els){ this.children.push(...els); }
  replaceChildren(){ this.children=[]; this._text=""; }
  setAttribute(k,v){ this.attributes[k]=String(v); }
  addEventListener(k,fn){ this.handlers[k]=fn; }
  fire(k){ if(this.handlers[k])this.handlers[k]({}); }
  focus(){ this.didFocus=true; }
}
const ids=["search","filters","results","count","details","entry-kind","entry-title","entry-body","entry-source","entry-date","entry-warning","clear"];
const els=Object.fromEntries(ids.map(x=>[x,new El()]));
const context=vm.createContext({document:{getElementById:id=>els[id],createElement:tag=>new El(tag)},Date,console});
vm.runInContext(script,context);
let tests=0;function test(name,fn){fn();tests++;console.log("PASS "+name)}
const get=expr=>vm.runInContext(expr,context);
const resultCount=()=>els.results.children.length;
function input(q){els.search.value=q;els.search.fire("input")}
function clickCategory(name){els.filters.children.find(x=>x.textContent===name).fire("click")}
test("Initial direct script execution loads all 9 entries and count",()=>{assert.equal(resultCount(),9);assert.equal(els.count.textContent,"9 / 9 RECORDS")});
test("Case-insensitive and trimmed search",()=>{input("  MOON  ");assert.equal(resultCount(),1);assert.equal(els.count.textContent,"1 / 9 RECORDS")});
test("Opening entry populates title, body, source and date",()=>{els.results.children[0].fire("click");assert.equal(els.details.hidden,false);assert.equal(els["entry-title"].textContent,"Moon phases");assert.match(els["entry-source"].textContent,/ENCOM-authored/);assert.match(els["entry-date"].textContent,/2026-12-31/)});
test("Clear resets query, filters, details, and focuses the search",()=>{els.clear.fire("click");assert.equal(resultCount(),9);assert.equal(els.search.value,"");assert.equal(els.details.hidden,true);assert.equal(els.search.didFocus,true);assert.equal(els.filters.children[0].attributes["aria-pressed"],"true")});
test("Category filter limits results",()=>{clickCategory("Signals");assert.equal(resultCount(),2);assert.equal(els.count.textContent,"2 / 9 RECORDS");assert.equal(els.filters.children.find(x=>x.textContent==="Signals").attributes["aria-pressed"],"true")});
test("Combined category and multi-word query",()=>{input("frequency wavelength");assert.equal(resultCount(),1)});
test("No-result state is explicit and doesn't invent an answer",()=>{input("unknown nonexistent fixture xyz");assert.equal(els.count.textContent,"0 / 9 RECORDS");assert.match(els.results.textContent,/No local record found/);assert.match(els.results.textContent,/cannot look up missing information online/);assert.equal(els.details.hidden,true)});
test("Archived sample shows old snapshot and stale warning",()=>{els.clear.fire("click");input("station inventory");els.results.children[0].fire("click");assert.equal(els["entry-warning"].hidden,false);assert.match(els["entry-warning"].textContent,/STALE/);assert.match(els["entry-date"].textContent,/2024-12-31 \(simulated archive\)/)});
test("Old demo snapshots become stale after 365 days",()=>{assert.equal(get('stale(records[0],Date.parse("2028-01-02T00:00:00Z"))'),true);assert.equal(get('stale(records[0],Date.parse("2027-01-01T00:00:00Z"))'),false)});
test("Injected markup is searched as literal text, not inserted",()=>{input('<img src=x onerror=alert(1)>');assert.equal(els.count.textContent,"0 / 9 RECORDS");assert.equal(els.details.hidden,true)});
test("Every record has original source, explicit date, category and body",()=>{assert.equal(get('records.every(r=>/^ENCOM/.test(r.source)&&/^\\d{4}-\\d{2}-\\d{2}$/.test(r.date)&&r.category&&r.body)'),true);assert.equal(get("new Set(records.map(r=>r.id)).size"),9)});
test("Static network restrictions and no external links/resources",()=>{assert.match(html,/connect-src 'none'/);assert.match(html,/default-src 'none'/);assert.ok(!/<(?:script|link|img)[^>]+(?:src|href)=/i.test(html));assert.ok(!/\b(?:fetch|XMLHttpRequest|WebSocket|EventSource)\s*\(/.test(script));assert.ok(!/\b(?:https?:)?\/\/[^\s"']+/.test(html))});
test("Offline conceptual claims explicit",()=>{assert.match(html,/SIMULATED OFFLINE/);assert.match(html,/No live radio, sensors, network or AI/);assert.match(html,/NOT FOR SALE YET/)});
test("Ranger Handbook link is local and its file is present",()=>{const m=html.match(/<a href="(references\/[^"]+\.pdf)"/);assert.ok(m);assert.equal(fs.readFileSync(__dirname+"/"+m[1]).subarray(0,5).toString(),"%PDF-")});
console.log(tests+" checks passed; DOM test double only, no real browser rendering.");
