import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"141":"!ReferenceError|sx1ax|!ReferenceError","142":"!ReferenceError|n1|!ReferenceError","143":"!ReferenceError|btrue|!ReferenceError","144":"!ReferenceError|n4|!ReferenceError","145":"!ReferenceError|n2|!ReferenceError","146":"!ReferenceError|n2|!ReferenceError","147":"!ReferenceError|n5|!ReferenceError","148":"!ReferenceError|ssymbol|!ReferenceError","149":"!ReferenceError|sfunction|!ReferenceError","150":"!ReferenceError|bfalse|!ReferenceError","151":"!ReferenceError|n1|!ReferenceError","152":"!ReferenceError|btrue|!ReferenceError","153":"!ReferenceError|n1|!ReferenceError","154":"!ReferenceError|btrue|!ReferenceError","155":"!ReferenceError|n2|!ReferenceError","156":"!ReferenceError|n2|!ReferenceError","157":"!ReferenceError|btrue|!ReferenceError","158":"!ReferenceError|n1|!ReferenceError","159":"!ReferenceError|btrue|!ReferenceError","160":"!ReferenceError|btrue|!ReferenceError"};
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
// str-concat-chain
async function as_141(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v141 = "x";
      return v141 + 1 + "a" + v141;
    default:
      return v141 + 1 + "a" + v141;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_141(at))); check(141, got); }
// str-forin
async function as_142(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v142 = "x";
      return (() => { let n = 0; for (const c of v142) n++; return n; })();
    default:
      return (() => { let n = 0; for (const c of v142) n++; return n; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_142(at))); check(142, got); }
// str-cmp
async function as_143(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v143 = "x";
      return v143 < "y";
    default:
      return v143 < "y";
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_143(at))); check(143, got); }
// str-arrkey
async function as_144(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v144 = "1";
      return (pair as any)[v144];
    default:
      return (pair as any)[v144];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_144(at))); check(144, got); }
// str-classget
async function as_145(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v145 = "x";
      return (point as any)[v145];
    default:
      return (point as any)[v145];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_145(at))); check(145, got); }
// str-classset
async function as_146(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v146 = "x";
      return ((point as any)[v146] = 2);
    default:
      return ((point as any)[v146] = 2);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_146(at))); check(146, got); }
// str-localset
async function as_147(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v147 = "x";
      return (() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })();
    default:
      return (() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_147(at))); check(147, got); }
// sym-value
async function as_148(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v148 = Symbol.iterator;
      return typeof v148;
    default:
      return typeof v148;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_148(at))); check(148, got); }
// sym-key
async function as_149(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v149 = Symbol.iterator;
      return typeof (pair as any)[v149];
    default:
      return typeof (pair as any)[v149];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_149(at))); check(149, got); }
// bool-not
async function as_150(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v150 = true;
      return !v150;
    default:
      return !v150;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_150(at))); check(150, got); }
// bool-and
async function as_151(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v151 = true;
      return v151 && 1;
    default:
      return v151 && 1;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_151(at))); check(151, got); }
// bool-or
async function as_152(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v152 = true;
      return v152 || 1;
    default:
      return v152 || 1;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_152(at))); check(152, got); }
// bool-tern
async function as_153(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v153 = true;
      return (v153 ? 1 : 2);
    default:
      return (v153 ? 1 : 2);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_153(at))); check(153, got); }
// bool-eq
async function as_154(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v154 = true;
      return v154 === true;
    default:
      return v154 === true;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_154(at))); check(154, got); }
// bool-if
async function as_155(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v155 = false;
      return (() => { if (v155) return 1; return 2; })();
    default:
      return (() => { if (v155) return 1; return 2; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_155(at))); check(155, got); }
// bool-while
async function as_156(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v156 = false;
      return (() => { while (v156) {} return 2; })();
    default:
      return (() => { while (v156) {} return 2; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_156(at))); check(156, got); }
// null-eq
async function as_157(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v157 = null;
      return v157 === null;
    default:
      return v157 === null;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_157(at))); check(157, got); }
// null-coal
async function as_158(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v158 = null;
      return v158 ?? 1;
    default:
      return v158 ?? 1;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_158(at))); check(158, got); }
// null-loose
async function as_159(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v159 = null;
      return v159 == undefined;
    default:
      return v159 == undefined;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_159(at))); check(159, got); }
// undef-eq
async function as_160(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v160 = undefined;
      return v160 === undefined;
    default:
      return v160 === undefined;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_160(at))); check(160, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
