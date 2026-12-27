import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"261":"!ReferenceError|n1","262":"!ReferenceError|n1","263":"!ReferenceError|n1","264":"!ReferenceError|n1","265":"!ReferenceError|n1","266":"!ReferenceError|n1","267":"!ReferenceError|n1","268":"!ReferenceError|n1","269":"!ReferenceError|n1","270":"!ReferenceError|n1","271":"!ReferenceError|n7","272":"!ReferenceError|n4","273":"!ReferenceError|n1","274":"!ReferenceError|n1","275":"!ReferenceError|n3","276":"!ReferenceError|n1","277":"!ReferenceError|n1","278":"!ReferenceError|n1","279":"!ReferenceError|bfalse","280":"!ReferenceError|n1"};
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
function cm_261(): string[] {
  class Early { m(): any { return (v261, 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v261 = 3;
  return [early, attempt(() => e.m())];
}
check(261, cm_261());
// comma-fn
function cm_262(): string[] {
  class Early { m(): any { return (v262, 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v262 = named;
  return [early, attempt(() => e.m())];
}
check(262, cm_262());
// comma-obj
function cm_263(): string[] {
  class Early { m(): any { return (v263, 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v263 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(263, cm_263());
// stmt
function cm_264(): string[] {
  class Early { m(): any { return (() => { v264; return 1; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v264 = 3;
  return [early, attempt(() => e.m())];
}
check(264, cm_264());
// stmt-fn
function cm_265(): string[] {
  class Early { m(): any { return (() => { v265; return 1; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v265 = named;
  return [early, attempt(() => e.m())];
}
check(265, cm_265());
// stmt-obj
function cm_266(): string[] {
  class Early { m(): any { return (() => { v266.x; return 1; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v266 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(266, cm_266());
// stmt-arr
function cm_267(): string[] {
  class Early { m(): any { return (() => { v267.length; v267[0]; return 1; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v267 = [1, 2];
  return [early, attempt(() => e.m())];
}
check(267, cm_267());
// stmt-unused-let
function cm_268(): string[] {
  class Early { m(): any { return (() => { const q = v268; return 1; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v268 = 3;
  return [early, attempt(() => e.m())];
}
check(268, cm_268());
// stmt-unused-obj
function cm_269(): string[] {
  class Early { m(): any { return (() => { const q = v269; return 1; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v269 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(269, cm_269());
// stmt-unused-fn
function cm_270(): string[] {
  class Early { m(): any { return (() => { const q = v270; return 1; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v270 = named;
  return [early, attempt(() => e.m())];
}
check(270, cm_270());
// copy-call
function cm_271(): string[] {
  class Early { m(): any { return (() => { const q = v271; return q(3, 4); })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v271 = named;
  return [early, attempt(() => e.m())];
}
check(271, cm_271());
// copy-num
function cm_272(): string[] {
  class Early { m(): any { return (() => { const q = v272; return q + 1; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v272 = 3;
  return [early, attempt(() => e.m())];
}
check(272, cm_272());
// lit-arr
function cm_273(): string[] {
  class Early { m(): any { return [v273].length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v273 = 3;
  return [early, attempt(() => e.m())];
}
check(273, cm_273());
// lit-arr0
function cm_274(): string[] {
  class Early { m(): any { return [v274, 1][1]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v274 = 3;
  return [early, attempt(() => e.m())];
}
check(274, cm_274());
// lit-obj
function cm_275(): string[] {
  class Early { m(): any { return ({ a: v275 }).a; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v275 = 3;
  return [early, attempt(() => e.m())];
}
check(275, cm_275());
// lit-obj-other
function cm_276(): string[] {
  class Early { m(): any { return ({ a: v276, b: 1 }).b; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v276 = 3;
  return [early, attempt(() => e.m())];
}
check(276, cm_276());
// lit-obj-short-unused
function cm_277(): string[] {
  class Early { m(): any { return (() => { const q = { a: v277 }; return 1; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v277 = 3;
  return [early, attempt(() => e.m())];
}
check(277, cm_277());
// lit-arr-unused
function cm_278(): string[] {
  class Early { m(): any { return (() => { const q = [v278]; return 1; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v278 = 3;
  return [early, attempt(() => e.m())];
}
check(278, cm_278());
// and-false
function cm_279(): string[] {
  class Early { m(): any { return (v279 && false); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v279 = 3;
  return [early, attempt(() => e.m())];
}
check(279, cm_279());
// tern-same
function cm_280(): string[] {
  class Early { m(): any { return (v280 ? 1 : 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v280 = 3;
  return [early, attempt(() => e.m())];
}
check(280, cm_280());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
