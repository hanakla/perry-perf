import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"308":"!ReferenceError|n1|!ReferenceError|n1","309":"!ReferenceError|n1|!ReferenceError|n1","310":"!ReferenceError|sobject|!ReferenceError|sobject","311":"!ReferenceError|sobject|!ReferenceError|sobject","312":"!ReferenceError|sobject|!ReferenceError|sobject","313":"!ReferenceError|n1|!ReferenceError|n1","314":"!ReferenceError|sobject|!ReferenceError|sobject","315":"!ReferenceError|sobject|!ReferenceError|sobject","316":"!ReferenceError|btrue|!ReferenceError|btrue","317":"!ReferenceError|bfalse|!ReferenceError|bfalse","318":"!ReferenceError|n1/1|!ReferenceError|n1/1","319":"!ReferenceError|sobject|!ReferenceError|sobject","320":"!ReferenceError|n1|!ReferenceError|n1","321":"!ReferenceError|n1|!ReferenceError|n1","322":"!ReferenceError|n1|!ReferenceError|n1","323":"!ReferenceError|n1|!ReferenceError|n1","324":"!ReferenceError|n3|!ReferenceError|n3","325":"!ReferenceError|n1|!ReferenceError|n1","326":"!ReferenceError|n8|!ReferenceError|n8","327":"!ReferenceError|n4|!ReferenceError|n4"};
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
function lc_308(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v308({ a: 1 }).length;
    got.push(attempt(f));
    const v308 = Object.entries;
    got.push(attempt(f));
  }
  return got;
}
check(308, lc_308());
// o-values
function lc_309(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v309({ a: 1 }).length;
    got.push(attempt(f));
    const v309 = Object.values;
    got.push(attempt(f));
  }
  return got;
}
check(309, lc_309());
// o-create
function lc_310(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v310(null);
    got.push(attempt(f));
    const v310 = Object.create;
    got.push(attempt(f));
  }
  return got;
}
check(310, lc_310());
// o-proto
function lc_311(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v311({});
    got.push(attempt(f));
    const v311 = Object.getPrototypeOf;
    got.push(attempt(f));
  }
  return got;
}
check(311, lc_311());
// o-setproto
function lc_312(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v312({}, null);
    got.push(attempt(f));
    const v312 = Object.setPrototypeOf;
    got.push(attempt(f));
  }
  return got;
}
check(312, lc_312());
// o-names
function lc_313(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v313({ a: 1 }).length;
    got.push(attempt(f));
    const v313 = Object.getOwnPropertyNames;
    got.push(attempt(f));
  }
  return got;
}
check(313, lc_313());
// o-desc
function lc_314(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v314({ a: 1 }, "a");
    got.push(attempt(f));
    const v314 = Object.getOwnPropertyDescriptor;
    got.push(attempt(f));
  }
  return got;
}
check(314, lc_314());
// o-from
function lc_315(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v315([]);
    got.push(attempt(f));
    const v315 = Object.fromEntries;
    got.push(attempt(f));
  }
  return got;
}
check(315, lc_315());
// o-is
function lc_316(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v316(1, 1);
    got.push(attempt(f));
    const v316 = Object.is;
    got.push(attempt(f));
  }
  return got;
}
check(316, lc_316());
// o-frozen
function lc_317(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v317({});
    got.push(attempt(f));
    const v317 = Object.isFrozen;
    got.push(attempt(f));
  }
  return got;
}
check(317, lc_317());
// o-args
function lc_318(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v318({ a: mark() }).length;
    got.push(attempt(f));
    const v318 = Object.keys;
    got.push(attempt(f));
  }
  return got;
}
check(318, lc_318());
// o-spread
function lc_319(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v319(...([{}, {}] as [any, any]));
    got.push(attempt(f));
    const v319 = Object.assign;
    got.push(attempt(f));
  }
  return got;
}
check(319, lc_319());
// o-alias2
function lc_320(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v320({ a: 1 }).length;
    got.push(attempt(f));
    const v320 = aliasKeys;
    got.push(attempt(f));
  }
  return got;
}
check(320, lc_320());
// o-call
function lc_321(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v321.call(null, { a: 1 }).length;
    got.push(attempt(f));
    const v321 = Object.keys;
    got.push(attempt(f));
  }
  return got;
}
check(321, lc_321());
// o-pass
function lc_322(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => id(v322)({ a: 1 }).length;
    got.push(attempt(f));
    const v322 = Object.keys;
    got.push(attempt(f));
  }
  return got;
}
check(322, lc_322());
// m-min
function lc_323(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v323(1, 2);
    got.push(attempt(f));
    const v323 = Math.min;
    got.push(attempt(f));
  }
  return got;
}
check(323, lc_323());
// m-max3
function lc_324(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v324(1, 2, 3);
    got.push(attempt(f));
    const v324 = Math.max;
    got.push(attempt(f));
  }
  return got;
}
check(324, lc_324());
// m-abs
function lc_325(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v325(-1);
    got.push(attempt(f));
    const v325 = Math.abs;
    got.push(attempt(f));
  }
  return got;
}
check(325, lc_325());
// m-pow
function lc_326(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v326(2, 3);
    got.push(attempt(f));
    const v326 = Math.pow;
    got.push(attempt(f));
  }
  return got;
}
check(326, lc_326());
// m-max-spread
function lc_327(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v327(...pair);
    got.push(attempt(f));
    const v327 = Math.max;
    got.push(attempt(f));
  }
  return got;
}
check(327, lc_327());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
