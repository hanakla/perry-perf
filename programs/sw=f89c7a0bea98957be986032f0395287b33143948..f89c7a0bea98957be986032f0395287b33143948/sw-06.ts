import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"408":"!ReferenceError|sobject|!ReferenceError","409":"!ReferenceError|sobject|!ReferenceError","410":"!ReferenceError|n3|!ReferenceError","411":"!ReferenceError|sobject|!ReferenceError"};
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
// c-gen
function sw_408(at: number): any {
  switch (at) {
    case 0:
      const v408 = genFn;
      return typeof v408();
    default:
      return typeof v408();
  }
}
check(408, [attempt(() => sw_408(1)), attempt(() => sw_408(0)), attempt(() => sw_408(1))]);
// c-async
function sw_409(at: number): any {
  switch (at) {
    case 0:
      const v409 = asyncFn;
      return typeof v409();
    default:
      return typeof v409();
  }
}
check(409, [attempt(() => sw_409(1)), attempt(() => sw_409(0)), attempt(() => sw_409(1))]);
// c-tag-member
function sw_410(at: number): any {
  switch (at) {
    case 0:
      const v410 = { t: tagger };
      return v410.t`a${1}b`;
    default:
      return v410.t`a${1}b`;
  }
}
check(410, [attempt(() => sw_410(1)), attempt(() => sw_410(0)), attempt(() => sw_410(1))]);
// c-new-fn
function sw_411(at: number): any {
  switch (at) {
    case 0:
      const v411 = OldPoint;
      return typeof new (v411 as any)(1);
    default:
      return typeof new (v411 as any)(1);
  }
}
check(411, [attempt(() => sw_411(1)), attempt(() => sw_411(0)), attempt(() => sw_411(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
