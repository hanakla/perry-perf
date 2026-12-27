import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"161":"!ReferenceError|n2|!ReferenceError","162":"!ReferenceError|n1|!ReferenceError","163":"!ReferenceError|btrue|!ReferenceError","164":"!ReferenceError|uundefined|!ReferenceError","165":"!ReferenceError|n10|!ReferenceError","166":"!ReferenceError|n30|!ReferenceError","167":"!ReferenceError|n3|!ReferenceError","168":"!ReferenceError|n5|!ReferenceError","169":"!ReferenceError|n4|!ReferenceError","170":"!ReferenceError|n30|!ReferenceError","171":"!ReferenceError|n3|!ReferenceError","172":"!ReferenceError|s11,21,31|!ReferenceError","173":"!ReferenceError|n60|!ReferenceError","174":"!ReferenceError|n60|!ReferenceError","175":"!ReferenceError|n60|!ReferenceError","176":"!ReferenceError|n30|!ReferenceError","177":"!ReferenceError|btrue|!ReferenceError","178":"!ReferenceError|n20|!ReferenceError","179":"!ReferenceError|n3|!ReferenceError","180":"!ReferenceError|btrue|!ReferenceError"};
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
// undef-if
async function as_161(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v161 = undefined;
      return (() => { if (v161) return 1; return 2; })();
    default:
      return (() => { if (v161) return 1; return 2; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_161(at))); check(161, got); }
// undef-coal
async function as_162(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v162 = undefined;
      return v162 ?? 1;
    default:
      return v162 ?? 1;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_162(at))); check(162, got); }
// undef-not
async function as_163(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v163 = undefined;
      return !v163;
    default:
      return !v163;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_163(at))); check(163, got); }
// null-opt
async function as_164(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v164 = null as any;
      return v164?.x;
    default:
      return v164?.x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_164(at))); check(164, got); }
// arr-0
async function as_165(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v165 = [10, 20, 30];
      return v165[0];
    default:
      return v165[0];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_165(at))); check(165, got); }
// arr-2
async function as_166(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v166 = [10, 20, 30];
      return v166[2];
    default:
      return v166[2];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_166(at))); check(166, got); }
// arr-length
async function as_167(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v167 = [10, 20, 30];
      return v167.length;
    default:
      return v167.length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_167(at))); check(167, got); }
// arr-set
async function as_168(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v168 = [10, 20, 30];
      return (v168[1] = 5);
    default:
      return (v168[1] = 5);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_168(at))); check(168, got); }
// arr-push
async function as_169(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v169 = [10, 20, 30];
      return v169.push(4);
    default:
      return v169.push(4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_169(at))); check(169, got); }
// arr-pop
async function as_170(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v170 = [10, 20, 30];
      return v170.pop();
    default:
      return v170.pop();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_170(at))); check(170, got); }
// arr-spread
async function as_171(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v171 = [10, 20, 30];
      return [...v171].length;
    default:
      return [...v171].length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_171(at))); check(171, got); }
// arr-map
async function as_172(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v172 = [10, 20, 30];
      return v172.map((x) => x + 1).join();
    default:
      return v172.map((x) => x + 1).join();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_172(at))); check(172, got); }
// arr-foreach
async function as_173(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v173 = [10, 20, 30];
      return (() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })();
    default:
      return (() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_173(at))); check(173, got); }
// arr-forof
async function as_174(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v174 = [10, 20, 30];
      return (() => { let s = 0; for (const x of v174) s += x; return s; })();
    default:
      return (() => { let s = 0; for (const x of v174) s += x; return s; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_174(at))); check(174, got); }
// arr-for
async function as_175(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v175 = [10, 20, 30];
      return (() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })();
    default:
      return (() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_175(at))); check(175, got); }
// arr-destruct
async function as_176(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v176 = [10, 20, 30];
      return (() => { const [a, b] = v176; return a + b; })();
    default:
      return (() => { const [a, b] = v176; return a + b; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_176(at))); check(176, got); }
// arr-includes
async function as_177(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v177 = [10, 20, 30];
      return v177.includes(20);
    default:
      return v177.includes(20);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_177(at))); check(177, got); }
// arr-var-index
async function as_178(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v178 = [10, 20, 30];
      return v178[one[0]];
    default:
      return v178[one[0]];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_178(at))); check(178, got); }
// arr-2d
async function as_179(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v179 = [[1, 2], [3, 4]];
      return v179[1][0];
    default:
      return v179[1][0];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_179(at))); check(179, got); }
// arr-isarray
async function as_180(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v180 = [10, 20, 30];
      return Array.isArray(v180);
    default:
      return Array.isArray(v180);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_180(at))); check(180, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
