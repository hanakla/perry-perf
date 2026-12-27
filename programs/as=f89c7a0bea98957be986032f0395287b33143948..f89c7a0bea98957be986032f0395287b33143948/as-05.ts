import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"81":"!ReferenceError|n4|!ReferenceError","82":"!ReferenceError|n6|!ReferenceError","83":"!ReferenceError|n3|!ReferenceError","84":"!ReferenceError|n1|!ReferenceError","85":"!ReferenceError|n8|!ReferenceError","86":"!ReferenceError|btrue|!ReferenceError","87":"!ReferenceError|bfalse|!ReferenceError","88":"!ReferenceError|btrue|!ReferenceError","89":"!ReferenceError|n-3|!ReferenceError","90":"!ReferenceError|n-4|!ReferenceError","91":"!ReferenceError|sn3|!ReferenceError","92":"!ReferenceError|n1|!ReferenceError","93":"!ReferenceError|n1|!ReferenceError","94":"!ReferenceError|btrue|!ReferenceError","95":"!ReferenceError|n0|!ReferenceError","96":"!ReferenceError|n0|!ReferenceError","97":"!ReferenceError|n3.5|!ReferenceError","98":"!ReferenceError|n4|!ReferenceError","99":"!ReferenceError|n5|!ReferenceError","100":"!ReferenceError|n1|!ReferenceError"};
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
// num-add
async function as_81(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v81 = 3;
      return v81 + 1;
    default:
      return v81 + 1;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_81(at))); check(81, got); }
// num-mul
async function as_82(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v82 = 3;
      return v82 * 2;
    default:
      return v82 * 2;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_82(at))); check(82, got); }
// num-or0
async function as_83(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v83 = 3;
      return v83 | 0;
    default:
      return v83 | 0;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_83(at))); check(83, got); }
// num-and
async function as_84(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v84 = 3;
      return v84 & 1;
    default:
      return v84 & 1;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_84(at))); check(84, got); }
// num-shift
async function as_85(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v85 = 3;
      return 1 << v85;
    default:
      return 1 << v85;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_85(at))); check(85, got); }
// num-eq
async function as_86(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v86 = 3;
      return v86 === 3;
    default:
      return v86 === 3;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_86(at))); check(86, got); }
// num-ne
async function as_87(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v87 = 3;
      return v87 !== 3;
    default:
      return v87 !== 3;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_87(at))); check(87, got); }
// num-lt
async function as_88(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v88 = 3;
      return v88 < 4;
    default:
      return v88 < 4;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_88(at))); check(88, got); }
// num-neg
async function as_89(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v89 = 3;
      return -v89;
    default:
      return -v89;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_89(at))); check(89, got); }
// num-not
async function as_90(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v90 = 3;
      return ~v90;
    default:
      return ~v90;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_90(at))); check(90, got); }
// num-tpl
async function as_91(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v91 = 3;
      return `n${v91}`;
    default:
      return `n${v91}`;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_91(at))); check(91, got); }
// num-if
async function as_92(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v92 = 3;
      return (() => { if (v92) return 1; return 2; })();
    default:
      return (() => { if (v92) return 1; return 2; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_92(at))); check(92, got); }
// num-ifcmp
async function as_93(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v93 = 3;
      return (() => { if (v93 === 3) return 1; return 2; })();
    default:
      return (() => { if (v93 === 3) return 1; return 2; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_93(at))); check(93, got); }
// num-self
async function as_94(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v94 = 3;
      return v94 === v94;
    default:
      return v94 === v94;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_94(at))); check(94, got); }
// num-sub-self
async function as_95(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v95 = 3;
      return v95 - v95;
    default:
      return v95 - v95;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_95(at))); check(95, got); }
// num-mul0
async function as_96(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v96 = 3;
      return v96 * 0;
    default:
      return v96 * 0;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_96(at))); check(96, got); }
// num-float
async function as_97(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v97 = 2.5;
      return v97 + 1;
    default:
      return v97 + 1;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_97(at))); check(97, got); }
// num-index
async function as_98(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v98 = 1;
      return pair[v98];
    default:
      return pair[v98];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_98(at))); check(98, got); }
// num-index-set
async function as_99(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v99 = 1;
      return (scratch[v99] = 5);
    default:
      return (scratch[v99] = 5);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_99(at))); check(99, got); }
// num-mod
async function as_100(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v100 = 3;
      return 7 % v100;
    default:
      return 7 % v100;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_100(at))); check(100, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
