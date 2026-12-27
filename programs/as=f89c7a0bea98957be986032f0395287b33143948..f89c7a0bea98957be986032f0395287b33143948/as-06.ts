import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"101":"!ReferenceError|n15|!ReferenceError","102":"!ReferenceError|n3|!ReferenceError","103":"!ReferenceError|n3|!ReferenceError","104":"!ReferenceError|n3|!ReferenceError","105":"!ReferenceError|s3.0|!ReferenceError","106":"!ReferenceError|n3|!ReferenceError","107":"!ReferenceError|s3|!ReferenceError","108":"!ReferenceError|btrue|!ReferenceError","109":"!ReferenceError|n3|!ReferenceError","110":"!ReferenceError|n1|!ReferenceError","111":"!ReferenceError|n1|!ReferenceError","112":"!ReferenceError|n2|!ReferenceError","113":"!ReferenceError|n9|!ReferenceError","114":"!ReferenceError|n3|!ReferenceError","115":"!ReferenceError|n3|!ReferenceError","116":"!ReferenceError|n8|!ReferenceError","117":"!ReferenceError|sx|!ReferenceError","118":"!ReferenceError|sxb|!ReferenceError","119":"!ReferenceError|sbx|!ReferenceError","120":"!ReferenceError|snx|!ReferenceError"};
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
// num-imul
async function as_101(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v101 = 3;
      return Math.imul(v101, 5);
    default:
      return Math.imul(v101, 5);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_101(at))); check(101, got); }
// num-math
async function as_102(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v102 = 3;
      return Math.max(v102, 1);
    default:
      return Math.max(v102, 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_102(at))); check(102, got); }
// num-floor
async function as_103(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v103 = 3;
      return Math.floor(v103);
    default:
      return Math.floor(v103);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_103(at))); check(103, got); }
// num-abs
async function as_104(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v104 = 3;
      return Math.abs(v104);
    default:
      return Math.abs(v104);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_104(at))); check(104, got); }
// num-tofixed
async function as_105(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v105 = 3;
      return v105.toFixed(1);
    default:
      return v105.toFixed(1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_105(at))); check(105, got); }
// num-number
async function as_106(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v106 = 3;
      return Number(v106);
    default:
      return Number(v106);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_106(at))); check(106, got); }
// num-string
async function as_107(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v107 = 3;
      return String(v107);
    default:
      return String(v107);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_107(at))); check(107, got); }
// num-isint
async function as_108(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v108 = 3;
      return Number.isInteger(v108);
    default:
      return Number.isInteger(v108);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_108(at))); check(108, got); }
// num-loop
async function as_109(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v109 = 3;
      return (() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })();
    default:
      return (() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_109(at))); check(109, got); }
// num-switch
async function as_110(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v110 = 3;
      return (() => { switch (3 as number) { case v110: return 1; default: return 2; } })();
    default:
      return (() => { switch (3 as number) { case v110: return 1; default: return 2; } })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_110(at))); check(110, got); }
// num-switch2
async function as_111(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v111 = 3;
      return (() => { switch (v111 as number) { case 3: return 1; default: return 2; } })();
    default:
      return (() => { switch (v111 as number) { case 3: return 1; default: return 2; } })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_111(at))); check(111, got); }
// num-u8
async function as_112(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v112 = 1;
      return bytes[v112];
    default:
      return bytes[v112];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_112(at))); check(112, got); }
// num-u8set
async function as_113(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v113 = 1;
      return (bytes[v113] = 9);
    default:
      return (bytes[v113] = 9);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_113(at))); check(113, got); }
// num-newarr
async function as_114(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v114 = 3;
      return new Array(v114).length;
    default:
      return new Array(v114).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_114(at))); check(114, got); }
// num-newu8
async function as_115(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v115 = 3;
      return new Uint8Array(v115).length;
    default:
      return new Uint8Array(v115).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_115(at))); check(115, got); }
// num-pow
async function as_116(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v116 = 3;
      return 2 ** v116;
    default:
      return 2 ** v116;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_116(at))); check(116, got); }
// str-value
async function as_117(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v117 = "x";
      return v117;
    default:
      return v117;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_117(at))); check(117, got); }
// str-add
async function as_118(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v118 = "x";
      return v118 + "b";
    default:
      return v118 + "b";
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_118(at))); check(118, got); }
// str-addl
async function as_119(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v119 = "x";
      return "b" + v119;
    default:
      return "b" + v119;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_119(at))); check(119, got); }
// str-tpl
async function as_120(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v120 = "x";
      return `n${v120}`;
    default:
      return `n${v120}`;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_120(at))); check(120, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
