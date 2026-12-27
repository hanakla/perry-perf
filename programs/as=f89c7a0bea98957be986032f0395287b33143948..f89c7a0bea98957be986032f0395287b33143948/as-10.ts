import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"181":"!ReferenceError|s10-20-30|!ReferenceError","182":"!ReferenceError|n30|!ReferenceError","183":"!ReferenceError|n7|!ReferenceError","184":"!ReferenceError|n2|!ReferenceError","185":"!ReferenceError|n0|!ReferenceError","186":"!ReferenceError|sb|!ReferenceError","187":"!ReferenceError|n1|!ReferenceError","188":"!ReferenceError|n2|!ReferenceError","189":"!ReferenceError|n7|!ReferenceError","190":"!ReferenceError|n2|!ReferenceError","191":"!ReferenceError|n0|!ReferenceError","192":"!ReferenceError|n2|!ReferenceError","193":"!ReferenceError|n2|!ReferenceError","194":"!ReferenceError|n1|!ReferenceError","195":"!ReferenceError|btrue|!ReferenceError","196":"!ReferenceError|n3|!ReferenceError","197":"!ReferenceError|n3|!ReferenceError","198":"!ReferenceError|n1|!ReferenceError","199":"!ReferenceError|btrue|!ReferenceError","200":"!ReferenceError|n2|!ReferenceError"};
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
// arr-join
async function as_181(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v181 = [10, 20, 30];
      return v181.join("-");
    default:
      return v181.join("-");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_181(at))); check(181, got); }
// arr-mathmax
async function as_182(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v182 = [10, 20, 30];
      return Math.max(...v182);
    default:
      return Math.max(...v182);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_182(at))); check(182, got); }
// arr-callspread
async function as_183(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v183 = [3, 4];
      return named(...(v183 as [number, number]));
    default:
      return named(...(v183 as [number, number]));
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_183(at))); check(183, got); }
// arr-pushspread
async function as_184(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v184 = [3, 4];
      return (() => { const q: number[] = []; q.push(...v184); return q.length; })();
    default:
      return (() => { const q: number[] = []; q.push(...v184); return q.length; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_184(at))); check(184, got); }
// arr-empty
async function as_185(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v185 = [] as any[];
      return v185.length;
    default:
      return v185.length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_185(at))); check(185, got); }
// arr-strings
async function as_186(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v186 = ["a", "b"];
      return v186[1];
    default:
      return v186[1];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_186(at))); check(186, got); }
// u8-0
async function as_187(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v187 = new Uint8Array([1, 2]);
      return v187[0];
    default:
      return v187[0];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_187(at))); check(187, got); }
// u8-length
async function as_188(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v188 = new Uint8Array([1, 2]);
      return v188.length;
    default:
      return v188.length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_188(at))); check(188, got); }
// u8-set
async function as_189(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v189 = new Uint8Array([1, 2]);
      return (v189[0] = 7);
    default:
      return (v189[0] = 7);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_189(at))); check(189, got); }
// u8-bytelen
async function as_190(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v190 = new Uint8Array([1, 2]);
      return v190.byteLength;
    default:
      return v190.byteLength;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_190(at))); check(190, got); }
// f64-0
async function as_191(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v191 = new Float64Array(2);
      return v191[0];
    default:
      return v191[0];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_191(at))); check(191, got); }
// map-get
async function as_192(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v192 = new Map([[1, 2]]);
      return v192.get(1);
    default:
      return v192.get(1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_192(at))); check(192, got); }
// map-set
async function as_193(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v193 = new Map([[1, 2]]);
      return v193.set(3, 4).size;
    default:
      return v193.set(3, 4).size;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_193(at))); check(193, got); }
// map-size
async function as_194(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v194 = new Map([[1, 2]]);
      return v194.size;
    default:
      return v194.size;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_194(at))); check(194, got); }
// map-has
async function as_195(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v195 = new Map([[1, 2]]);
      return v195.has(1);
    default:
      return v195.has(1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_195(at))); check(195, got); }
// map-forof
async function as_196(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v196 = new Map([[1, 2]]);
      return (() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })();
    default:
      return (() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_196(at))); check(196, got); }
// map-foreach
async function as_197(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v197 = new Map([[1, 2]]);
      return (() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })();
    default:
      return (() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_197(at))); check(197, got); }
// map-clear
async function as_198(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v198 = new Map([[1, 2]]);
      return (v198.clear(), 1);
    default:
      return (v198.clear(), 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_198(at))); check(198, got); }
// set-has
async function as_199(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v199 = new Set([1]);
      return v199.has(1);
    default:
      return v199.has(1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_199(at))); check(199, got); }
// set-add
async function as_200(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v200 = new Set([1]);
      return v200.add(2).size;
    default:
      return v200.add(2).size;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_200(at))); check(200, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
