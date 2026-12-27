import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"261":"!ReferenceError","262":"!ReferenceError","263":"!ReferenceError","264":"!ReferenceError","265":"!ReferenceError","266":"!ReferenceError","267":"!ReferenceError","268":"!ReferenceError","269":"!ReferenceError","270":"!ReferenceError","271":"!ReferenceError","272":"!ReferenceError","273":"!ReferenceError","274":"!ReferenceError","275":"!ReferenceError","276":"!ReferenceError","277":"!ReferenceError","278":"!ReferenceError","279":"!ReferenceError","280":"!ReferenceError"};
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
function dx_261(): string {
  let r: string;
  try { r = show((v261, 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v261 = 3;
  return r;
}
check(261, [dx_261()]);
// comma-fn
function dx_262(): string {
  let r: string;
  try { r = show((v262, 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v262 = named;
  return r;
}
check(262, [dx_262()]);
// comma-obj
function dx_263(): string {
  let r: string;
  try { r = show((v263, 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v263 = { x: 1 };
  return r;
}
check(263, [dx_263()]);
// stmt
function dx_264(): string {
  let r: string;
  try { r = show((() => { v264; return 1; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v264 = 3;
  return r;
}
check(264, [dx_264()]);
// stmt-fn
function dx_265(): string {
  let r: string;
  try { r = show((() => { v265; return 1; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v265 = named;
  return r;
}
check(265, [dx_265()]);
// stmt-obj
function dx_266(): string {
  let r: string;
  try { r = show((() => { v266.x; return 1; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v266 = { x: 1 };
  return r;
}
check(266, [dx_266()]);
// stmt-arr
function dx_267(): string {
  let r: string;
  try { r = show((() => { v267.length; v267[0]; return 1; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v267 = [1, 2];
  return r;
}
check(267, [dx_267()]);
// stmt-unused-let
function dx_268(): string {
  let r: string;
  try { r = show((() => { const q = v268; return 1; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v268 = 3;
  return r;
}
check(268, [dx_268()]);
// stmt-unused-obj
function dx_269(): string {
  let r: string;
  try { r = show((() => { const q = v269; return 1; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v269 = { x: 1 };
  return r;
}
check(269, [dx_269()]);
// stmt-unused-fn
function dx_270(): string {
  let r: string;
  try { r = show((() => { const q = v270; return 1; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v270 = named;
  return r;
}
check(270, [dx_270()]);
// copy-call
function dx_271(): string {
  let r: string;
  try { r = show((() => { const q = v271; return q(3, 4); })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v271 = named;
  return r;
}
check(271, [dx_271()]);
// copy-num
function dx_272(): string {
  let r: string;
  try { r = show((() => { const q = v272; return q + 1; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v272 = 3;
  return r;
}
check(272, [dx_272()]);
// lit-arr
function dx_273(): string {
  let r: string;
  try { r = show([v273].length); } catch (e) { r = "!" + (e as any)?.name; }
  const v273 = 3;
  return r;
}
check(273, [dx_273()]);
// lit-arr0
function dx_274(): string {
  let r: string;
  try { r = show([v274, 1][1]); } catch (e) { r = "!" + (e as any)?.name; }
  const v274 = 3;
  return r;
}
check(274, [dx_274()]);
// lit-obj
function dx_275(): string {
  let r: string;
  try { r = show(({ a: v275 }).a); } catch (e) { r = "!" + (e as any)?.name; }
  const v275 = 3;
  return r;
}
check(275, [dx_275()]);
// lit-obj-other
function dx_276(): string {
  let r: string;
  try { r = show(({ a: v276, b: 1 }).b); } catch (e) { r = "!" + (e as any)?.name; }
  const v276 = 3;
  return r;
}
check(276, [dx_276()]);
// lit-obj-short-unused
function dx_277(): string {
  let r: string;
  try { r = show((() => { const q = { a: v277 }; return 1; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v277 = 3;
  return r;
}
check(277, [dx_277()]);
// lit-arr-unused
function dx_278(): string {
  let r: string;
  try { r = show((() => { const q = [v278]; return 1; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v278 = 3;
  return r;
}
check(278, [dx_278()]);
// and-false
function dx_279(): string {
  let r: string;
  try { r = show((v279 && false)); } catch (e) { r = "!" + (e as any)?.name; }
  const v279 = 3;
  return r;
}
check(279, [dx_279()]);
// tern-same
function dx_280(): string {
  let r: string;
  try { r = show((v280 ? 1 : 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v280 = 3;
  return r;
}
check(280, [dx_280()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
