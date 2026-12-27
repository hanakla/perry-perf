import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"301":"!ReferenceError|!ReferenceError|sxy|sxyy","302":"!ReferenceError|!ReferenceError|n3|n3","303":"!ReferenceError|!ReferenceError|n1|n1","304":"!ReferenceError|!ReferenceError|n1|n1","305":"!ReferenceError|!ReferenceError|btrue|btrue","306":"!ReferenceError|!ReferenceError|n7|n7","307":"!ReferenceError|!ReferenceError|n1|n1","308":"!ReferenceError|!ReferenceError|n1|n1","309":"!ReferenceError|!ReferenceError|n1|n1","310":"!ReferenceError|!ReferenceError|sobject|sobject","311":"!ReferenceError|!ReferenceError|sobject|sobject","312":"!ReferenceError|!ReferenceError|sobject|sobject","313":"!ReferenceError|!ReferenceError|n1|n1","314":"!ReferenceError|!ReferenceError|sobject|sobject","315":"!ReferenceError|!ReferenceError|sobject|sobject","316":"!ReferenceError|!ReferenceError|btrue|btrue","317":"!ReferenceError|!ReferenceError|bfalse|bfalse","318":"!ReferenceError|!ReferenceError|n1/1|n1/1","319":"!ReferenceError|!ReferenceError|sobject|sobject","320":"!ReferenceError|!ReferenceError|n1|n1"};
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
// let-stradd
class Mc_301 { m(): any { return (v301 += "y"); } static s(): any { return (v301 += "y"); } }
const mc_301 = new Mc_301();
const mearly_301 = [attempt(() => mc_301.m()), attempt(() => Mc_301.s())];
let v301 = "x";
check(301, [...mearly_301, attempt(() => mc_301.m()), attempt(() => Mc_301.s())]);
// let-nullish
class Mc_302 { m(): any { return (v302 ??= 1); } static s(): any { return (v302 ??= 1); } }
const mc_302 = new Mc_302();
const mearly_302 = [attempt(() => mc_302.m()), attempt(() => Mc_302.s())];
let v302 = 3;
check(302, [...mearly_302, attempt(() => mc_302.m()), attempt(() => Mc_302.s())]);
// let-or
class Mc_303 { m(): any { return (v303 ||= 1); } static s(): any { return (v303 ||= 1); } }
const mc_303 = new Mc_303();
const mearly_303 = [attempt(() => mc_303.m()), attempt(() => Mc_303.s())];
let v303 = 0;
check(303, [...mearly_303, attempt(() => mc_303.m()), attempt(() => Mc_303.s())]);
// let-inc-stmt
class Mc_304 { m(): any { return (() => { v304++; return 1; })(); } static s(): any { return (() => { v304++; return 1; })(); } }
const mc_304 = new Mc_304();
const mearly_304 = [attempt(() => mc_304.m()), attempt(() => Mc_304.s())];
let v304 = 3;
check(304, [...mearly_304, attempt(() => mc_304.m()), attempt(() => Mc_304.s())]);
// let-noinit
class Mc_305 { m(): any { return v305 === undefined; } static s(): any { return v305 === undefined; } }
const mc_305 = new Mc_305();
const mearly_305 = [attempt(() => mc_305.m()), attempt(() => Mc_305.s())];
let v305 = undefined;
check(305, [...mearly_305, attempt(() => mc_305.m()), attempt(() => Mc_305.s())]);
// let-call
class Mc_306 { m(): any { return v306(3, 4); } static s(): any { return v306(3, 4); } }
const mc_306 = new Mc_306();
const mearly_306 = [attempt(() => mc_306.m()), attempt(() => Mc_306.s())];
let v306 = named;
check(306, [...mearly_306, attempt(() => mc_306.m()), attempt(() => Mc_306.s())]);
// let-destruct
class Mc_307 { m(): any { return (() => { [v307] = [8]; return 1; })(); } static s(): any { return (() => { [v307] = [8]; return 1; })(); } }
const mc_307 = new Mc_307();
const mearly_307 = [attempt(() => mc_307.m()), attempt(() => Mc_307.s())];
let v307 = 3;
check(307, [...mearly_307, attempt(() => mc_307.m()), attempt(() => Mc_307.s())]);
// o-entries
class Mc_308 { m(): any { return v308({ a: 1 }).length; } static s(): any { return v308({ a: 1 }).length; } }
const mc_308 = new Mc_308();
const mearly_308 = [attempt(() => mc_308.m()), attempt(() => Mc_308.s())];
const v308 = Object.entries;
check(308, [...mearly_308, attempt(() => mc_308.m()), attempt(() => Mc_308.s())]);
// o-values
class Mc_309 { m(): any { return v309({ a: 1 }).length; } static s(): any { return v309({ a: 1 }).length; } }
const mc_309 = new Mc_309();
const mearly_309 = [attempt(() => mc_309.m()), attempt(() => Mc_309.s())];
const v309 = Object.values;
check(309, [...mearly_309, attempt(() => mc_309.m()), attempt(() => Mc_309.s())]);
// o-create
class Mc_310 { m(): any { return typeof v310(null); } static s(): any { return typeof v310(null); } }
const mc_310 = new Mc_310();
const mearly_310 = [attempt(() => mc_310.m()), attempt(() => Mc_310.s())];
const v310 = Object.create;
check(310, [...mearly_310, attempt(() => mc_310.m()), attempt(() => Mc_310.s())]);
// o-proto
class Mc_311 { m(): any { return typeof v311({}); } static s(): any { return typeof v311({}); } }
const mc_311 = new Mc_311();
const mearly_311 = [attempt(() => mc_311.m()), attempt(() => Mc_311.s())];
const v311 = Object.getPrototypeOf;
check(311, [...mearly_311, attempt(() => mc_311.m()), attempt(() => Mc_311.s())]);
// o-setproto
class Mc_312 { m(): any { return typeof v312({}, null); } static s(): any { return typeof v312({}, null); } }
const mc_312 = new Mc_312();
const mearly_312 = [attempt(() => mc_312.m()), attempt(() => Mc_312.s())];
const v312 = Object.setPrototypeOf;
check(312, [...mearly_312, attempt(() => mc_312.m()), attempt(() => Mc_312.s())]);
// o-names
class Mc_313 { m(): any { return v313({ a: 1 }).length; } static s(): any { return v313({ a: 1 }).length; } }
const mc_313 = new Mc_313();
const mearly_313 = [attempt(() => mc_313.m()), attempt(() => Mc_313.s())];
const v313 = Object.getOwnPropertyNames;
check(313, [...mearly_313, attempt(() => mc_313.m()), attempt(() => Mc_313.s())]);
// o-desc
class Mc_314 { m(): any { return typeof v314({ a: 1 }, "a"); } static s(): any { return typeof v314({ a: 1 }, "a"); } }
const mc_314 = new Mc_314();
const mearly_314 = [attempt(() => mc_314.m()), attempt(() => Mc_314.s())];
const v314 = Object.getOwnPropertyDescriptor;
check(314, [...mearly_314, attempt(() => mc_314.m()), attempt(() => Mc_314.s())]);
// o-from
class Mc_315 { m(): any { return typeof v315([]); } static s(): any { return typeof v315([]); } }
const mc_315 = new Mc_315();
const mearly_315 = [attempt(() => mc_315.m()), attempt(() => Mc_315.s())];
const v315 = Object.fromEntries;
check(315, [...mearly_315, attempt(() => mc_315.m()), attempt(() => Mc_315.s())]);
// o-is
class Mc_316 { m(): any { return v316(1, 1); } static s(): any { return v316(1, 1); } }
const mc_316 = new Mc_316();
const mearly_316 = [attempt(() => mc_316.m()), attempt(() => Mc_316.s())];
const v316 = Object.is;
check(316, [...mearly_316, attempt(() => mc_316.m()), attempt(() => Mc_316.s())]);
// o-frozen
class Mc_317 { m(): any { return v317({}); } static s(): any { return v317({}); } }
const mc_317 = new Mc_317();
const mearly_317 = [attempt(() => mc_317.m()), attempt(() => Mc_317.s())];
const v317 = Object.isFrozen;
check(317, [...mearly_317, attempt(() => mc_317.m()), attempt(() => Mc_317.s())]);
// o-args
class Mc_318 { m(): any { return v318({ a: mark() }).length; } static s(): any { return v318({ a: mark() }).length; } }
const mc_318 = new Mc_318();
const mearly_318 = [attempt(() => mc_318.m()), attempt(() => Mc_318.s())];
const v318 = Object.keys;
check(318, [...mearly_318, attempt(() => mc_318.m()), attempt(() => Mc_318.s())]);
// o-spread
class Mc_319 { m(): any { return typeof v319(...([{}, {}] as [any, any])); } static s(): any { return typeof v319(...([{}, {}] as [any, any])); } }
const mc_319 = new Mc_319();
const mearly_319 = [attempt(() => mc_319.m()), attempt(() => Mc_319.s())];
const v319 = Object.assign;
check(319, [...mearly_319, attempt(() => mc_319.m()), attempt(() => Mc_319.s())]);
// o-alias2
class Mc_320 { m(): any { return v320({ a: 1 }).length; } static s(): any { return v320({ a: 1 }).length; } }
const mc_320 = new Mc_320();
const mearly_320 = [attempt(() => mc_320.m()), attempt(() => Mc_320.s())];
const v320 = aliasKeys;
check(320, [...mearly_320, attempt(() => mc_320.m()), attempt(() => Mc_320.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
