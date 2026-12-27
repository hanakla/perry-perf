import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"201":"!ReferenceError|n1|!ReferenceError","202":"!ReferenceError|bfalse|!ReferenceError","203":"!ReferenceError|n6|!ReferenceError","204":"!ReferenceError|btrue|!ReferenceError","205":"!ReferenceError|n5|!ReferenceError","206":"!ReferenceError|btrue|!ReferenceError","207":"!ReferenceError|n1|!ReferenceError","208":"!ReferenceError|scut|!ReferenceError","209":"!ReferenceError|sa|!ReferenceError","210":"!ReferenceError|n5|!ReferenceError","211":"!ReferenceError|sm|!ReferenceError","212":"!ReferenceError|n1|!ReferenceError","213":"!ReferenceError|sobject|!ReferenceError","214":"!ReferenceError|n1|!ReferenceError","215":"!ReferenceError|btrue|!ReferenceError","216":"!ReferenceError|sobject|!ReferenceError","217":"!ReferenceError|sobject|!ReferenceError","218":"!ReferenceError|sobject|!ReferenceError","219":"!ReferenceError|btrue|!ReferenceError","220":"!ReferenceError|n2|!ReferenceError"};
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
// set-size
function* ge_201(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v201 = new Set([1]);
      yield v201.size;
      return;
    default:
      yield v201.size;
  }
}
function gr_201(at: number): any { const g = ge_201(at); g.next(); return g.next().value; }
check(201, [attempt(() => gr_201(1)), attempt(() => gr_201(0)), attempt(() => gr_201(1))]);
// weakmap
function* ge_202(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v202 = new WeakMap();
      yield v202.has({});
      return;
    default:
      yield v202.has({});
  }
}
function gr_202(at: number): any { const g = ge_202(at); g.next(); return g.next().value; }
check(202, [attempt(() => gr_202(1)), attempt(() => gr_202(0)), attempt(() => gr_202(1))]);
// big-add
function* ge_203(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v203 = 5n;
      yield v203 + 1n;
      return;
    default:
      yield v203 + 1n;
  }
}
function gr_203(at: number): any { const g = ge_203(at); g.next(); return g.next().value; }
check(203, [attempt(() => gr_203(1)), attempt(() => gr_203(0)), attempt(() => gr_203(1))]);
// big-eq
function* ge_204(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v204 = 5n;
      yield v204 === 5n;
      return;
    default:
      yield v204 === 5n;
  }
}
function gr_204(at: number): any { const g = ge_204(at); g.next(); return g.next().value; }
check(204, [attempt(() => gr_204(1)), attempt(() => gr_204(0)), attempt(() => gr_204(1))]);
// big-value
function* ge_205(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v205 = 5n;
      yield v205;
      return;
    default:
      yield v205;
  }
}
function gr_205(at: number): any { const g = ge_205(at); g.next(); return g.next().value; }
check(205, [attempt(() => gr_205(1)), attempt(() => gr_205(0)), attempt(() => gr_205(1))]);
// re-test
function* ge_206(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v206 = /a/;
      yield v206.test("a");
      return;
    default:
      yield v206.test("a");
  }
}
function gr_206(at: number): any { const g = ge_206(at); g.next(); return g.next().value; }
check(206, [attempt(() => gr_206(1)), attempt(() => gr_206(0)), attempt(() => gr_206(1))]);
// re-exec
function* ge_207(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v207 = /a/;
      yield v207.exec("a")!.length;
      return;
    default:
      yield v207.exec("a")!.length;
  }
}
function gr_207(at: number): any { const g = ge_207(at); g.next(); return g.next().value; }
check(207, [attempt(() => gr_207(1)), attempt(() => gr_207(0)), attempt(() => gr_207(1))]);
// re-replace
function* ge_208(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v208 = /a/;
      yield "cat".replace(v208, "u");
      return;
    default:
      yield "cat".replace(v208, "u");
  }
}
function gr_208(at: number): any { const g = ge_208(at); g.next(); return g.next().value; }
check(208, [attempt(() => gr_208(1)), attempt(() => gr_208(0)), attempt(() => gr_208(1))]);
// re-source
function* ge_209(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v209 = /a/;
      yield v209.source;
      return;
    default:
      yield v209.source;
  }
}
function gr_209(at: number): any { const g = ge_209(at); g.next(); return g.next().value; }
check(209, [attempt(() => gr_209(1)), attempt(() => gr_209(0)), attempt(() => gr_209(1))]);
// date
function* ge_210(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v210 = new Date(5);
      yield v210.getTime();
      return;
    default:
      yield v210.getTime();
  }
}
function gr_210(at: number): any { const g = ge_210(at); g.next(); return g.next().value; }
check(210, [attempt(() => gr_210(1)), attempt(() => gr_210(0)), attempt(() => gr_210(1))]);
// err
function* ge_211(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v211 = new Error("m");
      yield v211.message;
      return;
    default:
      yield v211.message;
  }
}
function gr_211(at: number): any { const g = ge_211(at); g.next(); return g.next().value; }
check(211, [attempt(() => gr_211(1)), attempt(() => gr_211(0)), attempt(() => gr_211(1))]);
// proxy
function* ge_212(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v212 = new Proxy({ x: 1 }, {});
      yield v212.x;
      return;
    default:
      yield v212.x;
  }
}
function gr_212(at: number): any { const g = ge_212(at); g.next(); return g.next().value; }
check(212, [attempt(() => gr_212(1)), attempt(() => gr_212(0)), attempt(() => gr_212(1))]);
// weakref
function* ge_213(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v213 = new WeakRef(table);
      yield typeof v213.deref();
      return;
    default:
      yield typeof v213.deref();
  }
}
function gr_213(at: number): any { const g = ge_213(at); g.next(); return g.next().value; }
check(213, [attempt(() => gr_213(1)), attempt(() => gr_213(0)), attempt(() => gr_213(1))]);
// b-keys
function* ge_214(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v214 = Object.keys;
      yield v214({ a: 1 }).length;
      return;
    default:
      yield v214({ a: 1 }).length;
  }
}
function gr_214(at: number): any { const g = ge_214(at); g.next(); return g.next().value; }
check(214, [attempt(() => gr_214(1)), attempt(() => gr_214(0)), attempt(() => gr_214(1))]);
// b-hasown
function* ge_215(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v215 = Object.hasOwn;
      yield v215({ a: 1 }, "a");
      return;
    default:
      yield v215({ a: 1 }, "a");
  }
}
function gr_215(at: number): any { const g = ge_215(at); g.next(); return g.next().value; }
check(215, [attempt(() => gr_215(1)), attempt(() => gr_215(0)), attempt(() => gr_215(1))]);
// b-defprop
function* ge_216(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v216 = Object.defineProperty;
      yield typeof v216({}, "a", { value: 1 });
      return;
    default:
      yield typeof v216({}, "a", { value: 1 });
  }
}
function gr_216(at: number): any { const g = ge_216(at); g.next(); return g.next().value; }
check(216, [attempt(() => gr_216(1)), attempt(() => gr_216(0)), attempt(() => gr_216(1))]);
// b-freeze
function* ge_217(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v217 = Object.freeze;
      yield typeof v217({});
      return;
    default:
      yield typeof v217({});
  }
}
function gr_217(at: number): any { const g = ge_217(at); g.next(); return g.next().value; }
check(217, [attempt(() => gr_217(1)), attempt(() => gr_217(0)), attempt(() => gr_217(1))]);
// b-assign
function* ge_218(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v218 = Object.assign;
      yield typeof v218({}, {});
      return;
    default:
      yield typeof v218({}, {});
  }
}
function gr_218(at: number): any { const g = ge_218(at); g.next(); return g.next().value; }
check(218, [attempt(() => gr_218(1)), attempt(() => gr_218(0)), attempt(() => gr_218(1))]);
// b-isarray
function* ge_219(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v219 = Array.isArray;
      yield v219([]);
      return;
    default:
      yield v219([]);
  }
}
function gr_219(at: number): any { const g = ge_219(at); g.next(); return g.next().value; }
check(219, [attempt(() => gr_219(1)), attempt(() => gr_219(0)), attempt(() => gr_219(1))]);
// b-arrayfrom
function* ge_220(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v220 = Array.from;
      yield v220([1, 2]).length;
      return;
    default:
      yield v220([1, 2]).length;
  }
}
function gr_220(at: number): any { const g = ge_220(at); g.next(); return g.next().value; }
check(220, [attempt(() => gr_220(1)), attempt(() => gr_220(0)), attempt(() => gr_220(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
