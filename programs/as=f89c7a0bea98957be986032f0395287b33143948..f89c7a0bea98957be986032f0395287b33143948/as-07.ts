import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"121":"!ReferenceError|n1|!ReferenceError","122":"!ReferenceError|btrue|!ReferenceError","123":"!ReferenceError|btrue|!ReferenceError","124":"!ReferenceError|n1|!ReferenceError","125":"!ReferenceError|n1|!ReferenceError","126":"!ReferenceError|n1|!ReferenceError","127":"!ReferenceError|n1|!ReferenceError","128":"!ReferenceError|n3|!ReferenceError","129":"!ReferenceError|btrue|!ReferenceError","130":"!ReferenceError|btrue|!ReferenceError","131":"!ReferenceError|n7|!ReferenceError","132":"!ReferenceError|n3|!ReferenceError","133":"!ReferenceError|s{\"x\":1}|!ReferenceError","134":"!ReferenceError|snumber|!ReferenceError","135":"!ReferenceError|n120|!ReferenceError","136":"!ReferenceError|sx|!ReferenceError","137":"!ReferenceError|sX|!ReferenceError","138":"!ReferenceError|n2|!ReferenceError","139":"!ReferenceError|btrue|!ReferenceError","140":"!ReferenceError|snumber|!ReferenceError"};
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
// str-length
async function as_121(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v121 = "x";
      return v121.length;
    default:
      return v121.length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_121(at))); check(121, got); }
// str-eq
async function as_122(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v122 = "x";
      return v122 === "x";
    default:
      return v122 === "x";
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_122(at))); check(122, got); }
// str-ne
async function as_123(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v123 = "x";
      return (v123 as string) !== "y";
    default:
      return (v123 as string) !== "y";
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_123(at))); check(123, got); }
// str-get
async function as_124(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v124 = "x";
      return (rec as any)[v124];
    default:
      return (rec as any)[v124];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_124(at))); check(124, got); }
// str-set
async function as_125(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v125 = "x";
      return ((rec as any)[v125] = 1);
    default:
      return ((rec as any)[v125] = 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_125(at))); check(125, got); }
// str-set-new
async function as_126(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v126 = "w";
      return (({} as any)[v126] = 1);
    default:
      return (({} as any)[v126] = 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_126(at))); check(126, got); }
// str-update
async function as_127(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v127 = "x";
      return (rec as any)[v127]++;
    default:
      return (rec as any)[v127]++;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_127(at))); check(127, got); }
// str-compound
async function as_128(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v128 = "x";
      return ((rec as any)[v128] += 1);
    default:
      return ((rec as any)[v128] += 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_128(at))); check(128, got); }
// str-delete
async function as_129(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v129 = "nope";
      return delete (rec as any)[v129];
    default:
      return delete (rec as any)[v129];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_129(at))); check(129, got); }
// str-in
async function as_130(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v130 = "x";
      return v130 in rec;
    default:
      return v130 in rec;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_130(at))); check(130, got); }
// str-callkey
async function as_131(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v131 = "add";
      return (table as any)[v131](3, 4);
    default:
      return (table as any)[v131](3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_131(at))); check(131, got); }
// str-optkey
async function as_132(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v132 = "x";
      return (rec as any)?.[v132];
    default:
      return (rec as any)?.[v132];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_132(at))); check(132, got); }
// str-literal-key
async function as_133(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v133 = "x";
      return JSON.stringify({ [v133]: 1 });
    default:
      return JSON.stringify({ [v133]: 1 });
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_133(at))); check(133, got); }
// str-pattern-key
async function as_134(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v134 = "x";
      return (() => { const { [v134]: q } = rec as any; return typeof q; })();
    default:
      return (() => { const { [v134]: q } = rec as any; return typeof q; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_134(at))); check(134, got); }
// str-charcode
async function as_135(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v135 = "x";
      return v135.charCodeAt(0);
    default:
      return v135.charCodeAt(0);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_135(at))); check(135, got); }
// str-index
async function as_136(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v136 = "x";
      return v136[0];
    default:
      return v136[0];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_136(at))); check(136, got); }
// str-upper
async function as_137(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v137 = "x";
      return v137.toUpperCase();
    default:
      return v137.toUpperCase();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_137(at))); check(137, got); }
// str-spread
async function as_138(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v138 = "xy";
      return [...v138].length;
    default:
      return [...v138].length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_138(at))); check(138, got); }
// str-hasown
async function as_139(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v139 = "x";
      return Object.hasOwn(rec, v139);
    default:
      return Object.hasOwn(rec, v139);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_139(at))); check(139, got); }
// str-reflect
async function as_140(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v140 = "x";
      return typeof Reflect.get(rec, v140);
    default:
      return typeof Reflect.get(rec, v140);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_140(at))); check(140, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
