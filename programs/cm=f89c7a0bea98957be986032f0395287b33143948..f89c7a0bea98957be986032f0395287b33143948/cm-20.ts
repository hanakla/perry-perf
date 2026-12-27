import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"381":"!ReferenceError|sb","382":"!ReferenceError|btrue","383":"!ReferenceError|n10","384":"!ReferenceError|n1","385":"!ReferenceError|n60","386":"!ReferenceError|n100","387":"!ReferenceError|n1","388":"!ReferenceError|n10","389":"!ReferenceError|uundefined","390":"!ReferenceError|n10","391":"!ReferenceError|n-40","392":"!ReferenceError|n10","393":"!ReferenceError|s10,20","394":"!ReferenceError|n10","395":"!ReferenceError|n10","396":"!ReferenceError|n10","397":"!ReferenceError|n1","398":"!ReferenceError|n6","399":"!ReferenceError|n1","400":"!ReferenceError|n7"};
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
// a-strvar
function cm_381(): string[] {
  class Early { m(): any { return v381[one[0]]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v381 = ["a", "b"];
  return [early, attempt(() => e.m())];
}
check(381, cm_381());
// a-bool
function cm_382(): string[] {
  class Early { m(): any { return v382[0]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v382 = [true, false];
  return [early, attempt(() => e.m())];
}
check(382, cm_382());
// a-at
function cm_383(): string[] {
  class Early { m(): any { return v383.at(0); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v383 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(383, cm_383());
// a-indexof
function cm_384(): string[] {
  class Early { m(): any { return v384.indexOf(20); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v384 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(384, cm_384());
// a-loop3
function cm_385(): string[] {
  class Early { m(): any { return (() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v385 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(385, cm_385());
// a-mask
function cm_386(): string[] {
  class Early { m(): any { return (() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v386 = [10, 20, 30, 40];
  return [early, attempt(() => e.m())];
}
check(386, cm_386());
// a-if
function cm_387(): string[] {
  class Early { m(): any { return (() => { if (v387[0] === 10) return 1; return 2; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v387 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(387, cm_387());
// a-stmt
function cm_388(): string[] {
  class Early { m(): any { return (() => { const q = v388[0]; return q; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v388 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(388, cm_388());
// a-oob
function cm_389(): string[] {
  class Early { m(): any { return v389[5]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v389 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(389, cm_389());
// a-one
function cm_390(): string[] {
  class Early { m(): any { return v390[0]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v390 = [10];
  return [early, attempt(() => e.m())];
}
check(390, cm_390());
// a-neg
function cm_391(): string[] {
  class Early { m(): any { return v391[1]! * 2; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v391 = [10, -20];
  return [early, attempt(() => e.m())];
}
check(391, cm_391());
// a-in-call
function cm_392(): string[] {
  class Early { m(): any { return id(v392[0]); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v392 = [10, 20];
  return [early, attempt(() => e.m())];
}
check(392, cm_392());
// a-map-var
function cm_393(): string[] {
  class Early { m(): any { return pair.map((_, i) => v393[i]).join(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v393 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(393, cm_393());
// a-frozen
function cm_394(): string[] {
  class Early { m(): any { return v394[0]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v394 = Object.freeze([10, 20]);
  return [early, attempt(() => e.m())];
}
check(394, cm_394());
// a-asconst
function cm_395(): string[] {
  class Early { m(): any { return v395[0]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v395 = [10, 20] as const;
  return [early, attempt(() => e.m())];
}
check(395, cm_395());
// a-destruct-param
function cm_396(): string[] {
  class Early { m(): any { return (([p]: number[]) => p)(v396); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v396 = [10, 20];
  return [early, attempt(() => e.m())];
}
check(396, cm_396());
// c-stmt
function cm_397(): string[] {
  class Early { m(): any { return (() => { v397(3, 4); return 1; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v397 = named;
  return [early, attempt(() => e.m())];
}
check(397, cm_397());
// c-nested
function cm_398(): string[] {
  class Early { m(): any { return v398(v398(1, 2), 3); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v398 = named;
  return [early, attempt(() => e.m())];
}
check(398, cm_398());
// c-if
function cm_399(): string[] {
  class Early { m(): any { return (() => { if (v399(1, 2)) return 1; return 2; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v399 = named;
  return [early, attempt(() => e.m())];
}
check(399, cm_399());
// c-arg
function cm_400(): string[] {
  class Early { m(): any { return id(v400(3, 4)); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v400 = named;
  return [early, attempt(() => e.m())];
}
check(400, cm_400());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
