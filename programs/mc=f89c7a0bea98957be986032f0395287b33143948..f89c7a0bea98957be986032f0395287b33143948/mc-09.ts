import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"161":"!ReferenceError|!ReferenceError|n2|n2","162":"!ReferenceError|!ReferenceError|n1|n1","163":"!ReferenceError|!ReferenceError|btrue|btrue","164":"!ReferenceError|!ReferenceError|uundefined|uundefined","165":"!ReferenceError|!ReferenceError|n10|n10","166":"!ReferenceError|!ReferenceError|n30|n30","167":"!ReferenceError|!ReferenceError|n3|n3","168":"!ReferenceError|!ReferenceError|n5|n5","169":"!ReferenceError|!ReferenceError|n4|n5","170":"!ReferenceError|!ReferenceError|n30|n20","171":"!ReferenceError|!ReferenceError|n3|n3","172":"!ReferenceError|!ReferenceError|s11,21,31|s11,21,31","173":"!ReferenceError|!ReferenceError|n60|n60","174":"!ReferenceError|!ReferenceError|n60|n60","175":"!ReferenceError|!ReferenceError|n60|n60","176":"!ReferenceError|!ReferenceError|n30|n30","177":"!ReferenceError|!ReferenceError|btrue|btrue","178":"!ReferenceError|!ReferenceError|n20|n20","179":"!ReferenceError|!ReferenceError|n3|n3","180":"!ReferenceError|!ReferenceError|btrue|btrue"};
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
class Mc_161 { m(): any { return (() => { if (v161) return 1; return 2; })(); } static s(): any { return (() => { if (v161) return 1; return 2; })(); } }
const mc_161 = new Mc_161();
const mearly_161 = [attempt(() => mc_161.m()), attempt(() => Mc_161.s())];
const v161 = undefined;
check(161, [...mearly_161, attempt(() => mc_161.m()), attempt(() => Mc_161.s())]);
// undef-coal
class Mc_162 { m(): any { return v162 ?? 1; } static s(): any { return v162 ?? 1; } }
const mc_162 = new Mc_162();
const mearly_162 = [attempt(() => mc_162.m()), attempt(() => Mc_162.s())];
const v162 = undefined;
check(162, [...mearly_162, attempt(() => mc_162.m()), attempt(() => Mc_162.s())]);
// undef-not
class Mc_163 { m(): any { return !v163; } static s(): any { return !v163; } }
const mc_163 = new Mc_163();
const mearly_163 = [attempt(() => mc_163.m()), attempt(() => Mc_163.s())];
const v163 = undefined;
check(163, [...mearly_163, attempt(() => mc_163.m()), attempt(() => Mc_163.s())]);
// null-opt
class Mc_164 { m(): any { return v164?.x; } static s(): any { return v164?.x; } }
const mc_164 = new Mc_164();
const mearly_164 = [attempt(() => mc_164.m()), attempt(() => Mc_164.s())];
const v164 = null as any;
check(164, [...mearly_164, attempt(() => mc_164.m()), attempt(() => Mc_164.s())]);
// arr-0
class Mc_165 { m(): any { return v165[0]; } static s(): any { return v165[0]; } }
const mc_165 = new Mc_165();
const mearly_165 = [attempt(() => mc_165.m()), attempt(() => Mc_165.s())];
const v165 = [10, 20, 30];
check(165, [...mearly_165, attempt(() => mc_165.m()), attempt(() => Mc_165.s())]);
// arr-2
class Mc_166 { m(): any { return v166[2]; } static s(): any { return v166[2]; } }
const mc_166 = new Mc_166();
const mearly_166 = [attempt(() => mc_166.m()), attempt(() => Mc_166.s())];
const v166 = [10, 20, 30];
check(166, [...mearly_166, attempt(() => mc_166.m()), attempt(() => Mc_166.s())]);
// arr-length
class Mc_167 { m(): any { return v167.length; } static s(): any { return v167.length; } }
const mc_167 = new Mc_167();
const mearly_167 = [attempt(() => mc_167.m()), attempt(() => Mc_167.s())];
const v167 = [10, 20, 30];
check(167, [...mearly_167, attempt(() => mc_167.m()), attempt(() => Mc_167.s())]);
// arr-set
class Mc_168 { m(): any { return (v168[1] = 5); } static s(): any { return (v168[1] = 5); } }
const mc_168 = new Mc_168();
const mearly_168 = [attempt(() => mc_168.m()), attempt(() => Mc_168.s())];
const v168 = [10, 20, 30];
check(168, [...mearly_168, attempt(() => mc_168.m()), attempt(() => Mc_168.s())]);
// arr-push
class Mc_169 { m(): any { return v169.push(4); } static s(): any { return v169.push(4); } }
const mc_169 = new Mc_169();
const mearly_169 = [attempt(() => mc_169.m()), attempt(() => Mc_169.s())];
const v169 = [10, 20, 30];
check(169, [...mearly_169, attempt(() => mc_169.m()), attempt(() => Mc_169.s())]);
// arr-pop
class Mc_170 { m(): any { return v170.pop(); } static s(): any { return v170.pop(); } }
const mc_170 = new Mc_170();
const mearly_170 = [attempt(() => mc_170.m()), attempt(() => Mc_170.s())];
const v170 = [10, 20, 30];
check(170, [...mearly_170, attempt(() => mc_170.m()), attempt(() => Mc_170.s())]);
// arr-spread
class Mc_171 { m(): any { return [...v171].length; } static s(): any { return [...v171].length; } }
const mc_171 = new Mc_171();
const mearly_171 = [attempt(() => mc_171.m()), attempt(() => Mc_171.s())];
const v171 = [10, 20, 30];
check(171, [...mearly_171, attempt(() => mc_171.m()), attempt(() => Mc_171.s())]);
// arr-map
class Mc_172 { m(): any { return v172.map((x) => x + 1).join(); } static s(): any { return v172.map((x) => x + 1).join(); } }
const mc_172 = new Mc_172();
const mearly_172 = [attempt(() => mc_172.m()), attempt(() => Mc_172.s())];
const v172 = [10, 20, 30];
check(172, [...mearly_172, attempt(() => mc_172.m()), attempt(() => Mc_172.s())]);
// arr-foreach
class Mc_173 { m(): any { return (() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })(); } static s(): any { return (() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })(); } }
const mc_173 = new Mc_173();
const mearly_173 = [attempt(() => mc_173.m()), attempt(() => Mc_173.s())];
const v173 = [10, 20, 30];
check(173, [...mearly_173, attempt(() => mc_173.m()), attempt(() => Mc_173.s())]);
// arr-forof
class Mc_174 { m(): any { return (() => { let s = 0; for (const x of v174) s += x; return s; })(); } static s(): any { return (() => { let s = 0; for (const x of v174) s += x; return s; })(); } }
const mc_174 = new Mc_174();
const mearly_174 = [attempt(() => mc_174.m()), attempt(() => Mc_174.s())];
const v174 = [10, 20, 30];
check(174, [...mearly_174, attempt(() => mc_174.m()), attempt(() => Mc_174.s())]);
// arr-for
class Mc_175 { m(): any { return (() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })(); } static s(): any { return (() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })(); } }
const mc_175 = new Mc_175();
const mearly_175 = [attempt(() => mc_175.m()), attempt(() => Mc_175.s())];
const v175 = [10, 20, 30];
check(175, [...mearly_175, attempt(() => mc_175.m()), attempt(() => Mc_175.s())]);
// arr-destruct
class Mc_176 { m(): any { return (() => { const [a, b] = v176; return a + b; })(); } static s(): any { return (() => { const [a, b] = v176; return a + b; })(); } }
const mc_176 = new Mc_176();
const mearly_176 = [attempt(() => mc_176.m()), attempt(() => Mc_176.s())];
const v176 = [10, 20, 30];
check(176, [...mearly_176, attempt(() => mc_176.m()), attempt(() => Mc_176.s())]);
// arr-includes
class Mc_177 { m(): any { return v177.includes(20); } static s(): any { return v177.includes(20); } }
const mc_177 = new Mc_177();
const mearly_177 = [attempt(() => mc_177.m()), attempt(() => Mc_177.s())];
const v177 = [10, 20, 30];
check(177, [...mearly_177, attempt(() => mc_177.m()), attempt(() => Mc_177.s())]);
// arr-var-index
class Mc_178 { m(): any { return v178[one[0]]; } static s(): any { return v178[one[0]]; } }
const mc_178 = new Mc_178();
const mearly_178 = [attempt(() => mc_178.m()), attempt(() => Mc_178.s())];
const v178 = [10, 20, 30];
check(178, [...mearly_178, attempt(() => mc_178.m()), attempt(() => Mc_178.s())]);
// arr-2d
class Mc_179 { m(): any { return v179[1][0]; } static s(): any { return v179[1][0]; } }
const mc_179 = new Mc_179();
const mearly_179 = [attempt(() => mc_179.m()), attempt(() => Mc_179.s())];
const v179 = [[1, 2], [3, 4]];
check(179, [...mearly_179, attempt(() => mc_179.m()), attempt(() => Mc_179.s())]);
// arr-isarray
class Mc_180 { m(): any { return Array.isArray(v180); } static s(): any { return Array.isArray(v180); } }
const mc_180 = new Mc_180();
const mearly_180 = [attempt(() => mc_180.m()), attempt(() => Mc_180.s())];
const v180 = [10, 20, 30];
check(180, [...mearly_180, attempt(() => mc_180.m()), attempt(() => Mc_180.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
