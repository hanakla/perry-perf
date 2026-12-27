import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"141":"!ReferenceError|!ReferenceError|sx1ax|sx1ax","142":"!ReferenceError|!ReferenceError|n1|n1","143":"!ReferenceError|!ReferenceError|btrue|btrue","144":"!ReferenceError|!ReferenceError|n4|n4","145":"!ReferenceError|!ReferenceError|n2|n2","146":"!ReferenceError|!ReferenceError|n2|n2","147":"!ReferenceError|!ReferenceError|n5|n5","148":"!ReferenceError|!ReferenceError|ssymbol|ssymbol","149":"!ReferenceError|!ReferenceError|sfunction|sfunction","150":"!ReferenceError|!ReferenceError|bfalse|bfalse","151":"!ReferenceError|!ReferenceError|n1|n1","152":"!ReferenceError|!ReferenceError|btrue|btrue","153":"!ReferenceError|!ReferenceError|n1|n1","154":"!ReferenceError|!ReferenceError|btrue|btrue","155":"!ReferenceError|!ReferenceError|n2|n2","156":"!ReferenceError|!ReferenceError|n2|n2","157":"!ReferenceError|!ReferenceError|btrue|btrue","158":"!ReferenceError|!ReferenceError|n1|n1","159":"!ReferenceError|!ReferenceError|btrue|btrue","160":"!ReferenceError|!ReferenceError|btrue|btrue"};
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
class Mc_141 { m(): any { return v141 + 1 + "a" + v141; } static s(): any { return v141 + 1 + "a" + v141; } }
const mc_141 = new Mc_141();
const mearly_141 = [attempt(() => mc_141.m()), attempt(() => Mc_141.s())];
const v141 = "x";
check(141, [...mearly_141, attempt(() => mc_141.m()), attempt(() => Mc_141.s())]);
// str-forin
class Mc_142 { m(): any { return (() => { let n = 0; for (const c of v142) n++; return n; })(); } static s(): any { return (() => { let n = 0; for (const c of v142) n++; return n; })(); } }
const mc_142 = new Mc_142();
const mearly_142 = [attempt(() => mc_142.m()), attempt(() => Mc_142.s())];
const v142 = "x";
check(142, [...mearly_142, attempt(() => mc_142.m()), attempt(() => Mc_142.s())]);
// str-cmp
class Mc_143 { m(): any { return v143 < "y"; } static s(): any { return v143 < "y"; } }
const mc_143 = new Mc_143();
const mearly_143 = [attempt(() => mc_143.m()), attempt(() => Mc_143.s())];
const v143 = "x";
check(143, [...mearly_143, attempt(() => mc_143.m()), attempt(() => Mc_143.s())]);
// str-arrkey
class Mc_144 { m(): any { return (pair as any)[v144]; } static s(): any { return (pair as any)[v144]; } }
const mc_144 = new Mc_144();
const mearly_144 = [attempt(() => mc_144.m()), attempt(() => Mc_144.s())];
const v144 = "1";
check(144, [...mearly_144, attempt(() => mc_144.m()), attempt(() => Mc_144.s())]);
// str-classget
class Mc_145 { m(): any { return (point as any)[v145]; } static s(): any { return (point as any)[v145]; } }
const mc_145 = new Mc_145();
const mearly_145 = [attempt(() => mc_145.m()), attempt(() => Mc_145.s())];
const v145 = "x";
check(145, [...mearly_145, attempt(() => mc_145.m()), attempt(() => Mc_145.s())]);
// str-classset
class Mc_146 { m(): any { return ((point as any)[v146] = 2); } static s(): any { return ((point as any)[v146] = 2); } }
const mc_146 = new Mc_146();
const mearly_146 = [attempt(() => mc_146.m()), attempt(() => Mc_146.s())];
const v146 = "x";
check(146, [...mearly_146, attempt(() => mc_146.m()), attempt(() => Mc_146.s())]);
// str-localset
class Mc_147 { m(): any { return (() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })(); } static s(): any { return (() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })(); } }
const mc_147 = new Mc_147();
const mearly_147 = [attempt(() => mc_147.m()), attempt(() => Mc_147.s())];
const v147 = "x";
check(147, [...mearly_147, attempt(() => mc_147.m()), attempt(() => Mc_147.s())]);
// sym-value
class Mc_148 { m(): any { return typeof v148; } static s(): any { return typeof v148; } }
const mc_148 = new Mc_148();
const mearly_148 = [attempt(() => mc_148.m()), attempt(() => Mc_148.s())];
const v148 = Symbol.iterator;
check(148, [...mearly_148, attempt(() => mc_148.m()), attempt(() => Mc_148.s())]);
// sym-key
class Mc_149 { m(): any { return typeof (pair as any)[v149]; } static s(): any { return typeof (pair as any)[v149]; } }
const mc_149 = new Mc_149();
const mearly_149 = [attempt(() => mc_149.m()), attempt(() => Mc_149.s())];
const v149 = Symbol.iterator;
check(149, [...mearly_149, attempt(() => mc_149.m()), attempt(() => Mc_149.s())]);
// bool-not
class Mc_150 { m(): any { return !v150; } static s(): any { return !v150; } }
const mc_150 = new Mc_150();
const mearly_150 = [attempt(() => mc_150.m()), attempt(() => Mc_150.s())];
const v150 = true;
check(150, [...mearly_150, attempt(() => mc_150.m()), attempt(() => Mc_150.s())]);
// bool-and
class Mc_151 { m(): any { return v151 && 1; } static s(): any { return v151 && 1; } }
const mc_151 = new Mc_151();
const mearly_151 = [attempt(() => mc_151.m()), attempt(() => Mc_151.s())];
const v151 = true;
check(151, [...mearly_151, attempt(() => mc_151.m()), attempt(() => Mc_151.s())]);
// bool-or
class Mc_152 { m(): any { return v152 || 1; } static s(): any { return v152 || 1; } }
const mc_152 = new Mc_152();
const mearly_152 = [attempt(() => mc_152.m()), attempt(() => Mc_152.s())];
const v152 = true;
check(152, [...mearly_152, attempt(() => mc_152.m()), attempt(() => Mc_152.s())]);
// bool-tern
class Mc_153 { m(): any { return (v153 ? 1 : 2); } static s(): any { return (v153 ? 1 : 2); } }
const mc_153 = new Mc_153();
const mearly_153 = [attempt(() => mc_153.m()), attempt(() => Mc_153.s())];
const v153 = true;
check(153, [...mearly_153, attempt(() => mc_153.m()), attempt(() => Mc_153.s())]);
// bool-eq
class Mc_154 { m(): any { return v154 === true; } static s(): any { return v154 === true; } }
const mc_154 = new Mc_154();
const mearly_154 = [attempt(() => mc_154.m()), attempt(() => Mc_154.s())];
const v154 = true;
check(154, [...mearly_154, attempt(() => mc_154.m()), attempt(() => Mc_154.s())]);
// bool-if
class Mc_155 { m(): any { return (() => { if (v155) return 1; return 2; })(); } static s(): any { return (() => { if (v155) return 1; return 2; })(); } }
const mc_155 = new Mc_155();
const mearly_155 = [attempt(() => mc_155.m()), attempt(() => Mc_155.s())];
const v155 = false;
check(155, [...mearly_155, attempt(() => mc_155.m()), attempt(() => Mc_155.s())]);
// bool-while
class Mc_156 { m(): any { return (() => { while (v156) {} return 2; })(); } static s(): any { return (() => { while (v156) {} return 2; })(); } }
const mc_156 = new Mc_156();
const mearly_156 = [attempt(() => mc_156.m()), attempt(() => Mc_156.s())];
const v156 = false;
check(156, [...mearly_156, attempt(() => mc_156.m()), attempt(() => Mc_156.s())]);
// null-eq
class Mc_157 { m(): any { return v157 === null; } static s(): any { return v157 === null; } }
const mc_157 = new Mc_157();
const mearly_157 = [attempt(() => mc_157.m()), attempt(() => Mc_157.s())];
const v157 = null;
check(157, [...mearly_157, attempt(() => mc_157.m()), attempt(() => Mc_157.s())]);
// null-coal
class Mc_158 { m(): any { return v158 ?? 1; } static s(): any { return v158 ?? 1; } }
const mc_158 = new Mc_158();
const mearly_158 = [attempt(() => mc_158.m()), attempt(() => Mc_158.s())];
const v158 = null;
check(158, [...mearly_158, attempt(() => mc_158.m()), attempt(() => Mc_158.s())]);
// null-loose
class Mc_159 { m(): any { return v159 == undefined; } static s(): any { return v159 == undefined; } }
const mc_159 = new Mc_159();
const mearly_159 = [attempt(() => mc_159.m()), attempt(() => Mc_159.s())];
const v159 = null;
check(159, [...mearly_159, attempt(() => mc_159.m()), attempt(() => Mc_159.s())]);
// undef-eq
class Mc_160 { m(): any { return v160 === undefined; } static s(): any { return v160 === undefined; } }
const mc_160 = new Mc_160();
const mearly_160 = [attempt(() => mc_160.m()), attempt(() => Mc_160.s())];
const v160 = undefined;
check(160, [...mearly_160, attempt(() => mc_160.m()), attempt(() => Mc_160.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
