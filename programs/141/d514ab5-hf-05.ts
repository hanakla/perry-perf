import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"388":"!ReferenceError|n10","389":"!ReferenceError|uundefined","390":"!ReferenceError|n10","391":"!ReferenceError|n-40","392":"!ReferenceError|n10","393":"!ReferenceError|s10,20","394":"!ReferenceError|n10","395":"!ReferenceError|n10","396":"!ReferenceError|n10","397":"!ReferenceError|n1","398":"!ReferenceError|n6","399":"!ReferenceError|n1","400":"!ReferenceError|n7","401":"!ReferenceError|n2","402":"!ReferenceError|n0","403":"!ReferenceError|uundefined","404":"!ReferenceError|n7","405":"!ReferenceError|n7","406":"!ReferenceError|btrue","407":"!ReferenceError|saz"};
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
// a-stmt
function hf_388(): string[] {
  const early = attempt(use);
  const v388 = [10, 20, 30];
  function use(): any { return (() => { const q = v388[0]; return q; })(); }
  return [early, attempt(use)];
}
check(388, hf_388());
// a-oob
function hf_389(): string[] {
  const early = attempt(use);
  const v389 = [10, 20, 30];
  function use(): any { return v389[5]; }
  return [early, attempt(use)];
}
check(389, hf_389());
// a-one
function hf_390(): string[] {
  const early = attempt(use);
  const v390 = [10];
  function use(): any { return v390[0]; }
  return [early, attempt(use)];
}
check(390, hf_390());
// a-neg
function hf_391(): string[] {
  const early = attempt(use);
  const v391 = [10, -20];
  function use(): any { return v391[1]! * 2; }
  return [early, attempt(use)];
}
check(391, hf_391());
// a-in-call
function hf_392(): string[] {
  const early = attempt(use);
  const v392 = [10, 20];
  function use(): any { return id(v392[0]); }
  return [early, attempt(use)];
}
check(392, hf_392());
// a-map-var
function hf_393(): string[] {
  const early = attempt(use);
  const v393 = [10, 20, 30];
  function use(): any { return pair.map((_, i) => v393[i]).join(); }
  return [early, attempt(use)];
}
check(393, hf_393());
// a-frozen
function hf_394(): string[] {
  const early = attempt(use);
  const v394 = Object.freeze([10, 20]);
  function use(): any { return v394[0]; }
  return [early, attempt(use)];
}
check(394, hf_394());
// a-asconst
function hf_395(): string[] {
  const early = attempt(use);
  const v395 = [10, 20] as const;
  function use(): any { return v395[0]; }
  return [early, attempt(use)];
}
check(395, hf_395());
// a-destruct-param
function hf_396(): string[] {
  const early = attempt(use);
  const v396 = [10, 20];
  function use(): any { return (([p]: number[]) => p)(v396); }
  return [early, attempt(use)];
}
check(396, hf_396());
// c-stmt
function hf_397(): string[] {
  const early = attempt(use);
  const v397 = named;
  function use(): any { return (() => { v397(3, 4); return 1; })(); }
  return [early, attempt(use)];
}
check(397, hf_397());
// c-nested
function hf_398(): string[] {
  const early = attempt(use);
  const v398 = named;
  function use(): any { return v398(v398(1, 2), 3); }
  return [early, attempt(use)];
}
check(398, hf_398());
// c-if
function hf_399(): string[] {
  const early = attempt(use);
  const v399 = named;
  function use(): any { return (() => { if (v399(1, 2)) return 1; return 2; })(); }
  return [early, attempt(use)];
}
check(399, hf_399());
// c-arg
function hf_400(): string[] {
  const early = attempt(use);
  const v400 = named;
  function use(): any { return id(v400(3, 4)); }
  return [early, attempt(use)];
}
check(400, hf_400());
// c-arrow-in
function hf_401(): string[] {
  const early = attempt(use);
  const v401 = named;
  function use(): any { return [1].map((x) => v401(x, 1))[0]; }
  return [early, attempt(use)];
}
check(401, hf_401());
// c-noargs
function hf_402(): string[] {
  const early = attempt(use);
  const v402 = counting;
  function use(): any { return v402(); }
  return [early, attempt(use)];
}
check(402, hf_402());
// c-void
function hf_403(): string[] {
  const early = attempt(use);
  const v403 = empty;
  function use(): any { return v403(1); }
  return [early, attempt(use)];
}
check(403, hf_403());
// c-let
function hf_404(): string[] {
  const early = attempt(use);
  let v404 = named;
  function use(): any { return v404(3, 4); }
  return [early, attempt(use)];
}
check(404, hf_404());
// c-paramtype
function hf_405(): string[] {
  const early = attempt(use);
  const v405 = typedAdd;
  function use(): any { return v405(3, 4); }
  return [early, attempt(use)];
}
check(405, hf_405());
// c-typed-bool
function hf_406(): string[] {
  const early = attempt(use);
  const v406 = typedLess;
  function use(): any { return v406(3, 4); }
  return [early, attempt(use)];
}
check(406, hf_406());
// c-typed-str
function hf_407(): string[] {
  const early = attempt(use);
  const v407 = typedStr;
  function use(): any { return v407("a"); }
  return [early, attempt(use)];
}
check(407, hf_407());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
