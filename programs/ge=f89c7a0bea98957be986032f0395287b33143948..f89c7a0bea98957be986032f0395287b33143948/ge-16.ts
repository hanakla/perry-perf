import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"301":"!ReferenceError|sxy|!ReferenceError","302":"!ReferenceError|n3|!ReferenceError","303":"!ReferenceError|n1|!ReferenceError","304":"!ReferenceError|n1|!ReferenceError","305":"!ReferenceError|btrue|!ReferenceError","306":"!ReferenceError|n7|!ReferenceError","307":"!ReferenceError|n1|!ReferenceError","308":"!ReferenceError|n1|!ReferenceError","309":"!ReferenceError|n1|!ReferenceError","310":"!ReferenceError|sobject|!ReferenceError","311":"!ReferenceError|sobject|!ReferenceError","312":"!ReferenceError|sobject|!ReferenceError","313":"!ReferenceError|n1|!ReferenceError","314":"!ReferenceError|sobject|!ReferenceError","315":"!ReferenceError|sobject|!ReferenceError","316":"!ReferenceError|btrue|!ReferenceError","317":"!ReferenceError|bfalse|!ReferenceError","318":"!ReferenceError|n1/1|!ReferenceError","319":"!ReferenceError|sobject|!ReferenceError","320":"!ReferenceError|n1|!ReferenceError"};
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
function* ge_301(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      let v301 = "x";
      yield (v301 += "y");
      return;
    default:
      yield (v301 += "y");
  }
}
function gr_301(at: number): any { const g = ge_301(at); g.next(); return g.next().value; }
check(301, [attempt(() => gr_301(1)), attempt(() => gr_301(0)), attempt(() => gr_301(1))]);
// let-nullish
function* ge_302(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      let v302 = 3;
      yield (v302 ??= 1);
      return;
    default:
      yield (v302 ??= 1);
  }
}
function gr_302(at: number): any { const g = ge_302(at); g.next(); return g.next().value; }
check(302, [attempt(() => gr_302(1)), attempt(() => gr_302(0)), attempt(() => gr_302(1))]);
// let-or
function* ge_303(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      let v303 = 0;
      yield (v303 ||= 1);
      return;
    default:
      yield (v303 ||= 1);
  }
}
function gr_303(at: number): any { const g = ge_303(at); g.next(); return g.next().value; }
check(303, [attempt(() => gr_303(1)), attempt(() => gr_303(0)), attempt(() => gr_303(1))]);
// let-inc-stmt
function* ge_304(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      let v304 = 3;
      yield (() => { v304++; return 1; })();
      return;
    default:
      yield (() => { v304++; return 1; })();
  }
}
function gr_304(at: number): any { const g = ge_304(at); g.next(); return g.next().value; }
check(304, [attempt(() => gr_304(1)), attempt(() => gr_304(0)), attempt(() => gr_304(1))]);
// let-noinit
function* ge_305(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      let v305 = undefined;
      yield v305 === undefined;
      return;
    default:
      yield v305 === undefined;
  }
}
function gr_305(at: number): any { const g = ge_305(at); g.next(); return g.next().value; }
check(305, [attempt(() => gr_305(1)), attempt(() => gr_305(0)), attempt(() => gr_305(1))]);
// let-call
function* ge_306(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      let v306 = named;
      yield v306(3, 4);
      return;
    default:
      yield v306(3, 4);
  }
}
function gr_306(at: number): any { const g = ge_306(at); g.next(); return g.next().value; }
check(306, [attempt(() => gr_306(1)), attempt(() => gr_306(0)), attempt(() => gr_306(1))]);
// let-destruct
function* ge_307(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      let v307 = 3;
      yield (() => { [v307] = [8]; return 1; })();
      return;
    default:
      yield (() => { [v307] = [8]; return 1; })();
  }
}
function gr_307(at: number): any { const g = ge_307(at); g.next(); return g.next().value; }
check(307, [attempt(() => gr_307(1)), attempt(() => gr_307(0)), attempt(() => gr_307(1))]);
// o-entries
function* ge_308(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v308 = Object.entries;
      yield v308({ a: 1 }).length;
      return;
    default:
      yield v308({ a: 1 }).length;
  }
}
function gr_308(at: number): any { const g = ge_308(at); g.next(); return g.next().value; }
check(308, [attempt(() => gr_308(1)), attempt(() => gr_308(0)), attempt(() => gr_308(1))]);
// o-values
function* ge_309(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v309 = Object.values;
      yield v309({ a: 1 }).length;
      return;
    default:
      yield v309({ a: 1 }).length;
  }
}
function gr_309(at: number): any { const g = ge_309(at); g.next(); return g.next().value; }
check(309, [attempt(() => gr_309(1)), attempt(() => gr_309(0)), attempt(() => gr_309(1))]);
// o-create
function* ge_310(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v310 = Object.create;
      yield typeof v310(null);
      return;
    default:
      yield typeof v310(null);
  }
}
function gr_310(at: number): any { const g = ge_310(at); g.next(); return g.next().value; }
check(310, [attempt(() => gr_310(1)), attempt(() => gr_310(0)), attempt(() => gr_310(1))]);
// o-proto
function* ge_311(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v311 = Object.getPrototypeOf;
      yield typeof v311({});
      return;
    default:
      yield typeof v311({});
  }
}
function gr_311(at: number): any { const g = ge_311(at); g.next(); return g.next().value; }
check(311, [attempt(() => gr_311(1)), attempt(() => gr_311(0)), attempt(() => gr_311(1))]);
// o-setproto
function* ge_312(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v312 = Object.setPrototypeOf;
      yield typeof v312({}, null);
      return;
    default:
      yield typeof v312({}, null);
  }
}
function gr_312(at: number): any { const g = ge_312(at); g.next(); return g.next().value; }
check(312, [attempt(() => gr_312(1)), attempt(() => gr_312(0)), attempt(() => gr_312(1))]);
// o-names
function* ge_313(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v313 = Object.getOwnPropertyNames;
      yield v313({ a: 1 }).length;
      return;
    default:
      yield v313({ a: 1 }).length;
  }
}
function gr_313(at: number): any { const g = ge_313(at); g.next(); return g.next().value; }
check(313, [attempt(() => gr_313(1)), attempt(() => gr_313(0)), attempt(() => gr_313(1))]);
// o-desc
function* ge_314(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v314 = Object.getOwnPropertyDescriptor;
      yield typeof v314({ a: 1 }, "a");
      return;
    default:
      yield typeof v314({ a: 1 }, "a");
  }
}
function gr_314(at: number): any { const g = ge_314(at); g.next(); return g.next().value; }
check(314, [attempt(() => gr_314(1)), attempt(() => gr_314(0)), attempt(() => gr_314(1))]);
// o-from
function* ge_315(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v315 = Object.fromEntries;
      yield typeof v315([]);
      return;
    default:
      yield typeof v315([]);
  }
}
function gr_315(at: number): any { const g = ge_315(at); g.next(); return g.next().value; }
check(315, [attempt(() => gr_315(1)), attempt(() => gr_315(0)), attempt(() => gr_315(1))]);
// o-is
function* ge_316(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v316 = Object.is;
      yield v316(1, 1);
      return;
    default:
      yield v316(1, 1);
  }
}
function gr_316(at: number): any { const g = ge_316(at); g.next(); return g.next().value; }
check(316, [attempt(() => gr_316(1)), attempt(() => gr_316(0)), attempt(() => gr_316(1))]);
// o-frozen
function* ge_317(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v317 = Object.isFrozen;
      yield v317({});
      return;
    default:
      yield v317({});
  }
}
function gr_317(at: number): any { const g = ge_317(at); g.next(); return g.next().value; }
check(317, [attempt(() => gr_317(1)), attempt(() => gr_317(0)), attempt(() => gr_317(1))]);
// o-args
function* ge_318(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v318 = Object.keys;
      yield v318({ a: mark() }).length;
      return;
    default:
      yield v318({ a: mark() }).length;
  }
}
function gr_318(at: number): any { const g = ge_318(at); g.next(); return g.next().value; }
check(318, [attempt(() => gr_318(1)), attempt(() => gr_318(0)), attempt(() => gr_318(1))]);
// o-spread
function* ge_319(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v319 = Object.assign;
      yield typeof v319(...([{}, {}] as [any, any]));
      return;
    default:
      yield typeof v319(...([{}, {}] as [any, any]));
  }
}
function gr_319(at: number): any { const g = ge_319(at); g.next(); return g.next().value; }
check(319, [attempt(() => gr_319(1)), attempt(() => gr_319(0)), attempt(() => gr_319(1))]);
// o-alias2
function* ge_320(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v320 = aliasKeys;
      yield v320({ a: 1 }).length;
      return;
    default:
      yield v320({ a: 1 }).length;
  }
}
function gr_320(at: number): any { const g = ge_320(at); g.next(); return g.next().value; }
check(320, [attempt(() => gr_320(1)), attempt(() => gr_320(0)), attempt(() => gr_320(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
