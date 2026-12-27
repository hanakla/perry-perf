import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"381":"!ReferenceError|sb|!ReferenceError","382":"!ReferenceError|btrue|!ReferenceError","383":"!ReferenceError|n10|!ReferenceError","384":"!ReferenceError|n1|!ReferenceError","385":"!ReferenceError|n60|!ReferenceError","386":"!ReferenceError|n100|!ReferenceError","387":"!ReferenceError|n1|!ReferenceError","388":"!ReferenceError|n10|!ReferenceError","389":"!ReferenceError|uundefined|!ReferenceError","390":"!ReferenceError|n10|!ReferenceError","391":"!ReferenceError|n-40|!ReferenceError","392":"!ReferenceError|n10|!ReferenceError","393":"!ReferenceError|s10,20|!ReferenceError","394":"!ReferenceError|n10|!ReferenceError","395":"!ReferenceError|n10|!ReferenceError","396":"!ReferenceError|n10|!ReferenceError","397":"!ReferenceError|n1|!ReferenceError","398":"!ReferenceError|n6|!ReferenceError","399":"!ReferenceError|n1|!ReferenceError","400":"!ReferenceError|n7|!ReferenceError"};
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
async function as_381(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v381 = ["a", "b"];
      return v381[one[0]];
    default:
      return v381[one[0]];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_381(at))); check(381, got); }
// a-bool
async function as_382(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v382 = [true, false];
      return v382[0];
    default:
      return v382[0];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_382(at))); check(382, got); }
// a-at
async function as_383(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v383 = [10, 20, 30];
      return v383.at(0);
    default:
      return v383.at(0);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_383(at))); check(383, got); }
// a-indexof
async function as_384(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v384 = [10, 20, 30];
      return v384.indexOf(20);
    default:
      return v384.indexOf(20);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_384(at))); check(384, got); }
// a-loop3
async function as_385(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v385 = [10, 20, 30];
      return (() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })();
    default:
      return (() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_385(at))); check(385, got); }
// a-mask
async function as_386(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v386 = [10, 20, 30, 40];
      return (() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })();
    default:
      return (() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_386(at))); check(386, got); }
// a-if
async function as_387(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v387 = [10, 20, 30];
      return (() => { if (v387[0] === 10) return 1; return 2; })();
    default:
      return (() => { if (v387[0] === 10) return 1; return 2; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_387(at))); check(387, got); }
// a-stmt
async function as_388(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v388 = [10, 20, 30];
      return (() => { const q = v388[0]; return q; })();
    default:
      return (() => { const q = v388[0]; return q; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_388(at))); check(388, got); }
// a-oob
async function as_389(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v389 = [10, 20, 30];
      return v389[5];
    default:
      return v389[5];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_389(at))); check(389, got); }
// a-one
async function as_390(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v390 = [10];
      return v390[0];
    default:
      return v390[0];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_390(at))); check(390, got); }
// a-neg
async function as_391(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v391 = [10, -20];
      return v391[1]! * 2;
    default:
      return v391[1]! * 2;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_391(at))); check(391, got); }
// a-in-call
async function as_392(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v392 = [10, 20];
      return id(v392[0]);
    default:
      return id(v392[0]);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_392(at))); check(392, got); }
// a-map-var
async function as_393(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v393 = [10, 20, 30];
      return pair.map((_, i) => v393[i]).join();
    default:
      return pair.map((_, i) => v393[i]).join();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_393(at))); check(393, got); }
// a-frozen
async function as_394(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v394 = Object.freeze([10, 20]);
      return v394[0];
    default:
      return v394[0];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_394(at))); check(394, got); }
// a-asconst
async function as_395(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v395 = [10, 20] as const;
      return v395[0];
    default:
      return v395[0];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_395(at))); check(395, got); }
// a-destruct-param
async function as_396(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v396 = [10, 20];
      return (([p]: number[]) => p)(v396);
    default:
      return (([p]: number[]) => p)(v396);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_396(at))); check(396, got); }
// c-stmt
async function as_397(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v397 = named;
      return (() => { v397(3, 4); return 1; })();
    default:
      return (() => { v397(3, 4); return 1; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_397(at))); check(397, got); }
// c-nested
async function as_398(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v398 = named;
      return v398(v398(1, 2), 3);
    default:
      return v398(v398(1, 2), 3);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_398(at))); check(398, got); }
// c-if
async function as_399(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v399 = named;
      return (() => { if (v399(1, 2)) return 1; return 2; })();
    default:
      return (() => { if (v399(1, 2)) return 1; return 2; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_399(at))); check(399, got); }
// c-arg
async function as_400(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v400 = named;
      return id(v400(3, 4));
    default:
      return id(v400(3, 4));
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_400(at))); check(400, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
