import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"308":"!ReferenceError|n1|!ReferenceError","309":"!ReferenceError|n1|!ReferenceError","310":"!ReferenceError|sobject|!ReferenceError","311":"!ReferenceError|sobject|!ReferenceError","312":"!ReferenceError|sobject|!ReferenceError","313":"!ReferenceError|n1|!ReferenceError","314":"!ReferenceError|sobject|!ReferenceError","315":"!ReferenceError|sobject|!ReferenceError","316":"!ReferenceError|btrue|!ReferenceError","317":"!ReferenceError|bfalse|!ReferenceError","318":"!ReferenceError|n1/1|!ReferenceError","319":"!ReferenceError|sobject|!ReferenceError","320":"!ReferenceError|n1|!ReferenceError","321":"!ReferenceError|n1|!ReferenceError","322":"!ReferenceError|n1|!ReferenceError","323":"!ReferenceError|n1|!ReferenceError","324":"!ReferenceError|n3|!ReferenceError","325":"!ReferenceError|n1|!ReferenceError","326":"!ReferenceError|n8|!ReferenceError","327":"!ReferenceError|n4|!ReferenceError"};
const pair: readonly [number, number] = [3, 4];
const one: any = [1];
const scratch: number[] = [1, 2, 3];
const bytes = new Uint8Array([1, 2, 3]);
const rec: any = { x: 1, y: 2 };
const table = { add(a: any, b: any): any { return a + b; } };
let marks = 0;
async function attemptAsync(f: () => Promise<any>): Promise<string> { try { return show(await f()); } catch (e) { return "!" + (e as any)?.name; } }
function mark(): number { marks++; return 3; }
function named(a: any, b?: any): any { return a + b; }
function named2(a: any): any { return a + 1; }
function restful(...r: any[]): any { return r.length; }
function defaulted(a: any, b: any = 10): any { return a + 10; }
function counting(): any { return arguments.length; }
function tagger(s: any, ...r: any[]): any { return s.length + r.length; }
function id(a: any): any { return a; }
function ignore(a: any): any { return 1; }
function second(a: any, b: any): any { return b; }
function empty(a: any): void {}
const ignoreArrow = (a: any): any => 1;
const aliasNamed = named;
const aliasKeys = Object.keys;
function typedAdd(a: number, b: number): number { return a + b; }
function typedLess(a: number, b: number): boolean { return a < b; }
function typedStr(a: string): string { return a + "z"; }
function* genFn(): any { yield 1; }
async function asyncFn(): Promise<number> { return 1; }
class Point {
  static count = 4;
  static make(x: number): Point { return new Point(x); }
  static seven(): number { return 7; }
  x: number;
  constructor(x: number) { this.x = x; }
  get(): number { return this.x; }
  five(): number { return 5; }
  nothing(): void {}
  ignore(a: any): number { return 1; }
  get half(): number { return this.x / 2; }
}
function OldPoint(this: any, x: number): void { this.x = x; }
const point = new Point(2);
let bad = "";
let ids = "";
let count = 0;
function show(v: any): string {
  const t = typeof v;
  if (t === "bigint") return "n" + v;
  if (t === "symbol" || t === "function") return t;
  if (v !== null && t === "object") return "obj";
  return t[0] + String(v);
}
function attempt(f: () => any): string {
  const before = marks;
  let r: string;
  try { r = show(f()); } catch (e) { r = "!" + ((e as any)?.name ?? "none"); }
  return marks === before ? r : r + "/" + (marks - before);
}
function check(id: number, got: string[]): void {
  count++;
  const g = got.join("|");
  if (process.env.TDZ_PRINT) { console.log("#" + id + " " + g); return; }
  if (g !== want[id]) { ids += " " + id; bad += " " + id + "=" + g.replaceAll("!ReferenceError", "R").slice(0, 14); }
  console.log("done " + id);
}
// o-entries
function sw_308(at: number): any {
  switch (at) {
    case 0:
      const v308 = Object.entries;
      return v308({ a: 1 }).length;
    default:
      return v308({ a: 1 }).length;
  }
}
check(308, [attempt(() => sw_308(1)), attempt(() => sw_308(0)), attempt(() => sw_308(1))]);
// o-values
function sw_309(at: number): any {
  switch (at) {
    case 0:
      const v309 = Object.values;
      return v309({ a: 1 }).length;
    default:
      return v309({ a: 1 }).length;
  }
}
check(309, [attempt(() => sw_309(1)), attempt(() => sw_309(0)), attempt(() => sw_309(1))]);
// o-create
function sw_310(at: number): any {
  switch (at) {
    case 0:
      const v310 = Object.create;
      return typeof v310(null);
    default:
      return typeof v310(null);
  }
}
check(310, [attempt(() => sw_310(1)), attempt(() => sw_310(0)), attempt(() => sw_310(1))]);
// o-proto
function sw_311(at: number): any {
  switch (at) {
    case 0:
      const v311 = Object.getPrototypeOf;
      return typeof v311({});
    default:
      return typeof v311({});
  }
}
check(311, [attempt(() => sw_311(1)), attempt(() => sw_311(0)), attempt(() => sw_311(1))]);
// o-setproto
function sw_312(at: number): any {
  switch (at) {
    case 0:
      const v312 = Object.setPrototypeOf;
      return typeof v312({}, null);
    default:
      return typeof v312({}, null);
  }
}
check(312, [attempt(() => sw_312(1)), attempt(() => sw_312(0)), attempt(() => sw_312(1))]);
// o-names
function sw_313(at: number): any {
  switch (at) {
    case 0:
      const v313 = Object.getOwnPropertyNames;
      return v313({ a: 1 }).length;
    default:
      return v313({ a: 1 }).length;
  }
}
check(313, [attempt(() => sw_313(1)), attempt(() => sw_313(0)), attempt(() => sw_313(1))]);
// o-desc
function sw_314(at: number): any {
  switch (at) {
    case 0:
      const v314 = Object.getOwnPropertyDescriptor;
      return typeof v314({ a: 1 }, "a");
    default:
      return typeof v314({ a: 1 }, "a");
  }
}
check(314, [attempt(() => sw_314(1)), attempt(() => sw_314(0)), attempt(() => sw_314(1))]);
// o-from
function sw_315(at: number): any {
  switch (at) {
    case 0:
      const v315 = Object.fromEntries;
      return typeof v315([]);
    default:
      return typeof v315([]);
  }
}
check(315, [attempt(() => sw_315(1)), attempt(() => sw_315(0)), attempt(() => sw_315(1))]);
// o-is
function sw_316(at: number): any {
  switch (at) {
    case 0:
      const v316 = Object.is;
      return v316(1, 1);
    default:
      return v316(1, 1);
  }
}
check(316, [attempt(() => sw_316(1)), attempt(() => sw_316(0)), attempt(() => sw_316(1))]);
// o-frozen
function sw_317(at: number): any {
  switch (at) {
    case 0:
      const v317 = Object.isFrozen;
      return v317({});
    default:
      return v317({});
  }
}
check(317, [attempt(() => sw_317(1)), attempt(() => sw_317(0)), attempt(() => sw_317(1))]);
// o-args
function sw_318(at: number): any {
  switch (at) {
    case 0:
      const v318 = Object.keys;
      return v318({ a: mark() }).length;
    default:
      return v318({ a: mark() }).length;
  }
}
check(318, [attempt(() => sw_318(1)), attempt(() => sw_318(0)), attempt(() => sw_318(1))]);
// o-spread
function sw_319(at: number): any {
  switch (at) {
    case 0:
      const v319 = Object.assign;
      return typeof v319(...([{}, {}] as [any, any]));
    default:
      return typeof v319(...([{}, {}] as [any, any]));
  }
}
check(319, [attempt(() => sw_319(1)), attempt(() => sw_319(0)), attempt(() => sw_319(1))]);
// o-alias2
function sw_320(at: number): any {
  switch (at) {
    case 0:
      const v320 = aliasKeys;
      return v320({ a: 1 }).length;
    default:
      return v320({ a: 1 }).length;
  }
}
check(320, [attempt(() => sw_320(1)), attempt(() => sw_320(0)), attempt(() => sw_320(1))]);
// o-call
function sw_321(at: number): any {
  switch (at) {
    case 0:
      const v321 = Object.keys;
      return v321.call(null, { a: 1 }).length;
    default:
      return v321.call(null, { a: 1 }).length;
  }
}
check(321, [attempt(() => sw_321(1)), attempt(() => sw_321(0)), attempt(() => sw_321(1))]);
// o-pass
function sw_322(at: number): any {
  switch (at) {
    case 0:
      const v322 = Object.keys;
      return id(v322)({ a: 1 }).length;
    default:
      return id(v322)({ a: 1 }).length;
  }
}
check(322, [attempt(() => sw_322(1)), attempt(() => sw_322(0)), attempt(() => sw_322(1))]);
// m-min
function sw_323(at: number): any {
  switch (at) {
    case 0:
      const v323 = Math.min;
      return v323(1, 2);
    default:
      return v323(1, 2);
  }
}
check(323, [attempt(() => sw_323(1)), attempt(() => sw_323(0)), attempt(() => sw_323(1))]);
// m-max3
function sw_324(at: number): any {
  switch (at) {
    case 0:
      const v324 = Math.max;
      return v324(1, 2, 3);
    default:
      return v324(1, 2, 3);
  }
}
check(324, [attempt(() => sw_324(1)), attempt(() => sw_324(0)), attempt(() => sw_324(1))]);
// m-abs
function sw_325(at: number): any {
  switch (at) {
    case 0:
      const v325 = Math.abs;
      return v325(-1);
    default:
      return v325(-1);
  }
}
check(325, [attempt(() => sw_325(1)), attempt(() => sw_325(0)), attempt(() => sw_325(1))]);
// m-pow
function sw_326(at: number): any {
  switch (at) {
    case 0:
      const v326 = Math.pow;
      return v326(2, 3);
    default:
      return v326(2, 3);
  }
}
check(326, [attempt(() => sw_326(1)), attempt(() => sw_326(0)), attempt(() => sw_326(1))]);
// m-max-spread
function sw_327(at: number): any {
  switch (at) {
    case 0:
      const v327 = Math.max;
      return v327(...pair);
    default:
      return v327(...pair);
  }
}
check(327, [attempt(() => sw_327(1)), attempt(() => sw_327(0)), attempt(() => sw_327(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
