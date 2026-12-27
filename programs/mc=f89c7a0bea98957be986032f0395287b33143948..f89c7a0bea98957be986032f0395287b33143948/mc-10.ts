import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"181":"!ReferenceError|!ReferenceError|s10-20-30|s10-20-30","182":"!ReferenceError|!ReferenceError|n30|n30","183":"!ReferenceError|!ReferenceError|n7|n7","184":"!ReferenceError|!ReferenceError|n2|n2","185":"!ReferenceError|!ReferenceError|n0|n0","186":"!ReferenceError|!ReferenceError|sb|sb","187":"!ReferenceError|!ReferenceError|n1|n1","188":"!ReferenceError|!ReferenceError|n2|n2","189":"!ReferenceError|!ReferenceError|n7|n7","190":"!ReferenceError|!ReferenceError|n2|n2","191":"!ReferenceError|!ReferenceError|n0|n0","192":"!ReferenceError|!ReferenceError|n2|n2","193":"!ReferenceError|!ReferenceError|n2|n2","194":"!ReferenceError|!ReferenceError|n1|n1","195":"!ReferenceError|!ReferenceError|btrue|btrue","196":"!ReferenceError|!ReferenceError|n3|n3","197":"!ReferenceError|!ReferenceError|n3|n3","198":"!ReferenceError|!ReferenceError|n1|n1","199":"!ReferenceError|!ReferenceError|btrue|btrue","200":"!ReferenceError|!ReferenceError|n2|n2"};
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
class Mc_181 { m(): any { return v181.join("-"); } static s(): any { return v181.join("-"); } }
const mc_181 = new Mc_181();
const mearly_181 = [attempt(() => mc_181.m()), attempt(() => Mc_181.s())];
const v181 = [10, 20, 30];
check(181, [...mearly_181, attempt(() => mc_181.m()), attempt(() => Mc_181.s())]);
// arr-mathmax
class Mc_182 { m(): any { return Math.max(...v182); } static s(): any { return Math.max(...v182); } }
const mc_182 = new Mc_182();
const mearly_182 = [attempt(() => mc_182.m()), attempt(() => Mc_182.s())];
const v182 = [10, 20, 30];
check(182, [...mearly_182, attempt(() => mc_182.m()), attempt(() => Mc_182.s())]);
// arr-callspread
class Mc_183 { m(): any { return named(...(v183 as [number, number])); } static s(): any { return named(...(v183 as [number, number])); } }
const mc_183 = new Mc_183();
const mearly_183 = [attempt(() => mc_183.m()), attempt(() => Mc_183.s())];
const v183 = [3, 4];
check(183, [...mearly_183, attempt(() => mc_183.m()), attempt(() => Mc_183.s())]);
// arr-pushspread
class Mc_184 { m(): any { return (() => { const q: number[] = []; q.push(...v184); return q.length; })(); } static s(): any { return (() => { const q: number[] = []; q.push(...v184); return q.length; })(); } }
const mc_184 = new Mc_184();
const mearly_184 = [attempt(() => mc_184.m()), attempt(() => Mc_184.s())];
const v184 = [3, 4];
check(184, [...mearly_184, attempt(() => mc_184.m()), attempt(() => Mc_184.s())]);
// arr-empty
class Mc_185 { m(): any { return v185.length; } static s(): any { return v185.length; } }
const mc_185 = new Mc_185();
const mearly_185 = [attempt(() => mc_185.m()), attempt(() => Mc_185.s())];
const v185 = [] as any[];
check(185, [...mearly_185, attempt(() => mc_185.m()), attempt(() => Mc_185.s())]);
// arr-strings
class Mc_186 { m(): any { return v186[1]; } static s(): any { return v186[1]; } }
const mc_186 = new Mc_186();
const mearly_186 = [attempt(() => mc_186.m()), attempt(() => Mc_186.s())];
const v186 = ["a", "b"];
check(186, [...mearly_186, attempt(() => mc_186.m()), attempt(() => Mc_186.s())]);
// u8-0
class Mc_187 { m(): any { return v187[0]; } static s(): any { return v187[0]; } }
const mc_187 = new Mc_187();
const mearly_187 = [attempt(() => mc_187.m()), attempt(() => Mc_187.s())];
const v187 = new Uint8Array([1, 2]);
check(187, [...mearly_187, attempt(() => mc_187.m()), attempt(() => Mc_187.s())]);
// u8-length
class Mc_188 { m(): any { return v188.length; } static s(): any { return v188.length; } }
const mc_188 = new Mc_188();
const mearly_188 = [attempt(() => mc_188.m()), attempt(() => Mc_188.s())];
const v188 = new Uint8Array([1, 2]);
check(188, [...mearly_188, attempt(() => mc_188.m()), attempt(() => Mc_188.s())]);
// u8-set
class Mc_189 { m(): any { return (v189[0] = 7); } static s(): any { return (v189[0] = 7); } }
const mc_189 = new Mc_189();
const mearly_189 = [attempt(() => mc_189.m()), attempt(() => Mc_189.s())];
const v189 = new Uint8Array([1, 2]);
check(189, [...mearly_189, attempt(() => mc_189.m()), attempt(() => Mc_189.s())]);
// u8-bytelen
class Mc_190 { m(): any { return v190.byteLength; } static s(): any { return v190.byteLength; } }
const mc_190 = new Mc_190();
const mearly_190 = [attempt(() => mc_190.m()), attempt(() => Mc_190.s())];
const v190 = new Uint8Array([1, 2]);
check(190, [...mearly_190, attempt(() => mc_190.m()), attempt(() => Mc_190.s())]);
// f64-0
class Mc_191 { m(): any { return v191[0]; } static s(): any { return v191[0]; } }
const mc_191 = new Mc_191();
const mearly_191 = [attempt(() => mc_191.m()), attempt(() => Mc_191.s())];
const v191 = new Float64Array(2);
check(191, [...mearly_191, attempt(() => mc_191.m()), attempt(() => Mc_191.s())]);
// map-get
class Mc_192 { m(): any { return v192.get(1); } static s(): any { return v192.get(1); } }
const mc_192 = new Mc_192();
const mearly_192 = [attempt(() => mc_192.m()), attempt(() => Mc_192.s())];
const v192 = new Map([[1, 2]]);
check(192, [...mearly_192, attempt(() => mc_192.m()), attempt(() => Mc_192.s())]);
// map-set
class Mc_193 { m(): any { return v193.set(3, 4).size; } static s(): any { return v193.set(3, 4).size; } }
const mc_193 = new Mc_193();
const mearly_193 = [attempt(() => mc_193.m()), attempt(() => Mc_193.s())];
const v193 = new Map([[1, 2]]);
check(193, [...mearly_193, attempt(() => mc_193.m()), attempt(() => Mc_193.s())]);
// map-size
class Mc_194 { m(): any { return v194.size; } static s(): any { return v194.size; } }
const mc_194 = new Mc_194();
const mearly_194 = [attempt(() => mc_194.m()), attempt(() => Mc_194.s())];
const v194 = new Map([[1, 2]]);
check(194, [...mearly_194, attempt(() => mc_194.m()), attempt(() => Mc_194.s())]);
// map-has
class Mc_195 { m(): any { return v195.has(1); } static s(): any { return v195.has(1); } }
const mc_195 = new Mc_195();
const mearly_195 = [attempt(() => mc_195.m()), attempt(() => Mc_195.s())];
const v195 = new Map([[1, 2]]);
check(195, [...mearly_195, attempt(() => mc_195.m()), attempt(() => Mc_195.s())]);
// map-forof
class Mc_196 { m(): any { return (() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })(); } static s(): any { return (() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })(); } }
const mc_196 = new Mc_196();
const mearly_196 = [attempt(() => mc_196.m()), attempt(() => Mc_196.s())];
const v196 = new Map([[1, 2]]);
check(196, [...mearly_196, attempt(() => mc_196.m()), attempt(() => Mc_196.s())]);
// map-foreach
class Mc_197 { m(): any { return (() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })(); } static s(): any { return (() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })(); } }
const mc_197 = new Mc_197();
const mearly_197 = [attempt(() => mc_197.m()), attempt(() => Mc_197.s())];
const v197 = new Map([[1, 2]]);
check(197, [...mearly_197, attempt(() => mc_197.m()), attempt(() => Mc_197.s())]);
// map-clear
class Mc_198 { m(): any { return (v198.clear(), 1); } static s(): any { return (v198.clear(), 1); } }
const mc_198 = new Mc_198();
const mearly_198 = [attempt(() => mc_198.m()), attempt(() => Mc_198.s())];
const v198 = new Map([[1, 2]]);
check(198, [...mearly_198, attempt(() => mc_198.m()), attempt(() => Mc_198.s())]);
// set-has
class Mc_199 { m(): any { return v199.has(1); } static s(): any { return v199.has(1); } }
const mc_199 = new Mc_199();
const mearly_199 = [attempt(() => mc_199.m()), attempt(() => Mc_199.s())];
const v199 = new Set([1]);
check(199, [...mearly_199, attempt(() => mc_199.m()), attempt(() => Mc_199.s())]);
// set-add
class Mc_200 { m(): any { return v200.add(2).size; } static s(): any { return v200.add(2).size; } }
const mc_200 = new Mc_200();
const mearly_200 = [attempt(() => mc_200.m()), attempt(() => Mc_200.s())];
const v200 = new Set([1]);
check(200, [...mearly_200, attempt(() => mc_200.m()), attempt(() => Mc_200.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
