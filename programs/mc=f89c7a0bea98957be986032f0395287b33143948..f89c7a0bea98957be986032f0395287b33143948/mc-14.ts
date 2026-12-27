import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"261":"!ReferenceError|!ReferenceError|n1|n1","262":"!ReferenceError|!ReferenceError|n1|n1","263":"!ReferenceError|!ReferenceError|n1|n1","264":"!ReferenceError|!ReferenceError|n1|n1","265":"!ReferenceError|!ReferenceError|n1|n1","266":"!ReferenceError|!ReferenceError|n1|n1","267":"!ReferenceError|!ReferenceError|n1|n1","268":"!ReferenceError|!ReferenceError|n1|n1","269":"!ReferenceError|!ReferenceError|n1|n1","270":"!ReferenceError|!ReferenceError|n1|n1","271":"!ReferenceError|!ReferenceError|n7|n7","272":"!ReferenceError|!ReferenceError|n4|n4","273":"!ReferenceError|!ReferenceError|n1|n1","274":"!ReferenceError|!ReferenceError|n1|n1","275":"!ReferenceError|!ReferenceError|n3|n3","276":"!ReferenceError|!ReferenceError|n1|n1","277":"!ReferenceError|!ReferenceError|n1|n1","278":"!ReferenceError|!ReferenceError|n1|n1","279":"!ReferenceError|!ReferenceError|bfalse|bfalse","280":"!ReferenceError|!ReferenceError|n1|n1"};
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
// comma
class Mc_261 { m(): any { return (v261, 1); } static s(): any { return (v261, 1); } }
const mc_261 = new Mc_261();
const mearly_261 = [attempt(() => mc_261.m()), attempt(() => Mc_261.s())];
const v261 = 3;
check(261, [...mearly_261, attempt(() => mc_261.m()), attempt(() => Mc_261.s())]);
// comma-fn
class Mc_262 { m(): any { return (v262, 1); } static s(): any { return (v262, 1); } }
const mc_262 = new Mc_262();
const mearly_262 = [attempt(() => mc_262.m()), attempt(() => Mc_262.s())];
const v262 = named;
check(262, [...mearly_262, attempt(() => mc_262.m()), attempt(() => Mc_262.s())]);
// comma-obj
class Mc_263 { m(): any { return (v263, 1); } static s(): any { return (v263, 1); } }
const mc_263 = new Mc_263();
const mearly_263 = [attempt(() => mc_263.m()), attempt(() => Mc_263.s())];
const v263 = { x: 1 };
check(263, [...mearly_263, attempt(() => mc_263.m()), attempt(() => Mc_263.s())]);
// stmt
class Mc_264 { m(): any { return (() => { v264; return 1; })(); } static s(): any { return (() => { v264; return 1; })(); } }
const mc_264 = new Mc_264();
const mearly_264 = [attempt(() => mc_264.m()), attempt(() => Mc_264.s())];
const v264 = 3;
check(264, [...mearly_264, attempt(() => mc_264.m()), attempt(() => Mc_264.s())]);
// stmt-fn
class Mc_265 { m(): any { return (() => { v265; return 1; })(); } static s(): any { return (() => { v265; return 1; })(); } }
const mc_265 = new Mc_265();
const mearly_265 = [attempt(() => mc_265.m()), attempt(() => Mc_265.s())];
const v265 = named;
check(265, [...mearly_265, attempt(() => mc_265.m()), attempt(() => Mc_265.s())]);
// stmt-obj
class Mc_266 { m(): any { return (() => { v266.x; return 1; })(); } static s(): any { return (() => { v266.x; return 1; })(); } }
const mc_266 = new Mc_266();
const mearly_266 = [attempt(() => mc_266.m()), attempt(() => Mc_266.s())];
const v266 = { x: 1 };
check(266, [...mearly_266, attempt(() => mc_266.m()), attempt(() => Mc_266.s())]);
// stmt-arr
class Mc_267 { m(): any { return (() => { v267.length; v267[0]; return 1; })(); } static s(): any { return (() => { v267.length; v267[0]; return 1; })(); } }
const mc_267 = new Mc_267();
const mearly_267 = [attempt(() => mc_267.m()), attempt(() => Mc_267.s())];
const v267 = [1, 2];
check(267, [...mearly_267, attempt(() => mc_267.m()), attempt(() => Mc_267.s())]);
// stmt-unused-let
class Mc_268 { m(): any { return (() => { const q = v268; return 1; })(); } static s(): any { return (() => { const q = v268; return 1; })(); } }
const mc_268 = new Mc_268();
const mearly_268 = [attempt(() => mc_268.m()), attempt(() => Mc_268.s())];
const v268 = 3;
check(268, [...mearly_268, attempt(() => mc_268.m()), attempt(() => Mc_268.s())]);
// stmt-unused-obj
class Mc_269 { m(): any { return (() => { const q = v269; return 1; })(); } static s(): any { return (() => { const q = v269; return 1; })(); } }
const mc_269 = new Mc_269();
const mearly_269 = [attempt(() => mc_269.m()), attempt(() => Mc_269.s())];
const v269 = { x: 1 };
check(269, [...mearly_269, attempt(() => mc_269.m()), attempt(() => Mc_269.s())]);
// stmt-unused-fn
class Mc_270 { m(): any { return (() => { const q = v270; return 1; })(); } static s(): any { return (() => { const q = v270; return 1; })(); } }
const mc_270 = new Mc_270();
const mearly_270 = [attempt(() => mc_270.m()), attempt(() => Mc_270.s())];
const v270 = named;
check(270, [...mearly_270, attempt(() => mc_270.m()), attempt(() => Mc_270.s())]);
// copy-call
class Mc_271 { m(): any { return (() => { const q = v271; return q(3, 4); })(); } static s(): any { return (() => { const q = v271; return q(3, 4); })(); } }
const mc_271 = new Mc_271();
const mearly_271 = [attempt(() => mc_271.m()), attempt(() => Mc_271.s())];
const v271 = named;
check(271, [...mearly_271, attempt(() => mc_271.m()), attempt(() => Mc_271.s())]);
// copy-num
class Mc_272 { m(): any { return (() => { const q = v272; return q + 1; })(); } static s(): any { return (() => { const q = v272; return q + 1; })(); } }
const mc_272 = new Mc_272();
const mearly_272 = [attempt(() => mc_272.m()), attempt(() => Mc_272.s())];
const v272 = 3;
check(272, [...mearly_272, attempt(() => mc_272.m()), attempt(() => Mc_272.s())]);
// lit-arr
class Mc_273 { m(): any { return [v273].length; } static s(): any { return [v273].length; } }
const mc_273 = new Mc_273();
const mearly_273 = [attempt(() => mc_273.m()), attempt(() => Mc_273.s())];
const v273 = 3;
check(273, [...mearly_273, attempt(() => mc_273.m()), attempt(() => Mc_273.s())]);
// lit-arr0
class Mc_274 { m(): any { return [v274, 1][1]; } static s(): any { return [v274, 1][1]; } }
const mc_274 = new Mc_274();
const mearly_274 = [attempt(() => mc_274.m()), attempt(() => Mc_274.s())];
const v274 = 3;
check(274, [...mearly_274, attempt(() => mc_274.m()), attempt(() => Mc_274.s())]);
// lit-obj
class Mc_275 { m(): any { return ({ a: v275 }).a; } static s(): any { return ({ a: v275 }).a; } }
const mc_275 = new Mc_275();
const mearly_275 = [attempt(() => mc_275.m()), attempt(() => Mc_275.s())];
const v275 = 3;
check(275, [...mearly_275, attempt(() => mc_275.m()), attempt(() => Mc_275.s())]);
// lit-obj-other
class Mc_276 { m(): any { return ({ a: v276, b: 1 }).b; } static s(): any { return ({ a: v276, b: 1 }).b; } }
const mc_276 = new Mc_276();
const mearly_276 = [attempt(() => mc_276.m()), attempt(() => Mc_276.s())];
const v276 = 3;
check(276, [...mearly_276, attempt(() => mc_276.m()), attempt(() => Mc_276.s())]);
// lit-obj-short-unused
class Mc_277 { m(): any { return (() => { const q = { a: v277 }; return 1; })(); } static s(): any { return (() => { const q = { a: v277 }; return 1; })(); } }
const mc_277 = new Mc_277();
const mearly_277 = [attempt(() => mc_277.m()), attempt(() => Mc_277.s())];
const v277 = 3;
check(277, [...mearly_277, attempt(() => mc_277.m()), attempt(() => Mc_277.s())]);
// lit-arr-unused
class Mc_278 { m(): any { return (() => { const q = [v278]; return 1; })(); } static s(): any { return (() => { const q = [v278]; return 1; })(); } }
const mc_278 = new Mc_278();
const mearly_278 = [attempt(() => mc_278.m()), attempt(() => Mc_278.s())];
const v278 = 3;
check(278, [...mearly_278, attempt(() => mc_278.m()), attempt(() => Mc_278.s())]);
// and-false
class Mc_279 { m(): any { return (v279 && false); } static s(): any { return (v279 && false); } }
const mc_279 = new Mc_279();
const mearly_279 = [attempt(() => mc_279.m()), attempt(() => Mc_279.s())];
const v279 = 3;
check(279, [...mearly_279, attempt(() => mc_279.m()), attempt(() => Mc_279.s())]);
// tern-same
class Mc_280 { m(): any { return (v280 ? 1 : 1); } static s(): any { return (v280 ? 1 : 1); } }
const mc_280 = new Mc_280();
const mearly_280 = [attempt(() => mc_280.m()), attempt(() => Mc_280.s())];
const v280 = 3;
check(280, [...mearly_280, attempt(() => mc_280.m()), attempt(() => Mc_280.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
