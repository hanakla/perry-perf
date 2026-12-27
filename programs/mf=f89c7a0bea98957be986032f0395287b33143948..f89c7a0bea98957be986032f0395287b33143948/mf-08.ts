const want: Record<number, string> = {"141":"!ReferenceError|sx1ax","142":"!ReferenceError|n1","143":"!ReferenceError|btrue","144":"!ReferenceError|n4","145":"!ReferenceError|n2","146":"!ReferenceError|n2","147":"!ReferenceError|n5","148":"!ReferenceError|ssymbol","149":"!ReferenceError|sfunction","150":"!ReferenceError|bfalse","151":"!ReferenceError|n1","152":"!ReferenceError|btrue","153":"!ReferenceError|n1","154":"!ReferenceError|btrue","155":"!ReferenceError|n2","156":"!ReferenceError|n2","157":"!ReferenceError|btrue","158":"!ReferenceError|n1","159":"!ReferenceError|btrue","160":"!ReferenceError|btrue"};
const pair: readonly [number, number] = [3, 4];
const one: any = [1];
const scratch: number[] = [1, 2, 3];
const bytes = new Uint8Array([1, 2, 3]);
const rec: any = { x: 1, y: 2 };
const table = { add(a: any, b: any): any { return a + b; } };
let marks = 0;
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
const early_141 = attempt(use_141);
const v141 = "x";
function use_141(): any { return v141 + 1 + "a" + v141; }
check(141, [early_141, attempt(use_141)]);
// str-forin
const early_142 = attempt(use_142);
const v142 = "x";
function use_142(): any { return (() => { let n = 0; for (const c of v142) n++; return n; })(); }
check(142, [early_142, attempt(use_142)]);
// str-cmp
const early_143 = attempt(use_143);
const v143 = "x";
function use_143(): any { return v143 < "y"; }
check(143, [early_143, attempt(use_143)]);
// str-arrkey
const early_144 = attempt(use_144);
const v144 = "1";
function use_144(): any { return (pair as any)[v144]; }
check(144, [early_144, attempt(use_144)]);
// str-classget
const early_145 = attempt(use_145);
const v145 = "x";
function use_145(): any { return (point as any)[v145]; }
check(145, [early_145, attempt(use_145)]);
// str-classset
const early_146 = attempt(use_146);
const v146 = "x";
function use_146(): any { return ((point as any)[v146] = 2); }
check(146, [early_146, attempt(use_146)]);
// str-localset
const early_147 = attempt(use_147);
const v147 = "x";
function use_147(): any { return (() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })(); }
check(147, [early_147, attempt(use_147)]);
// sym-value
const early_148 = attempt(use_148);
const v148 = Symbol.iterator;
function use_148(): any { return typeof v148; }
check(148, [early_148, attempt(use_148)]);
// sym-key
const early_149 = attempt(use_149);
const v149 = Symbol.iterator;
function use_149(): any { return typeof (pair as any)[v149]; }
check(149, [early_149, attempt(use_149)]);
// bool-not
const early_150 = attempt(use_150);
const v150 = true;
function use_150(): any { return !v150; }
check(150, [early_150, attempt(use_150)]);
// bool-and
const early_151 = attempt(use_151);
const v151 = true;
function use_151(): any { return v151 && 1; }
check(151, [early_151, attempt(use_151)]);
// bool-or
const early_152 = attempt(use_152);
const v152 = true;
function use_152(): any { return v152 || 1; }
check(152, [early_152, attempt(use_152)]);
// bool-tern
const early_153 = attempt(use_153);
const v153 = true;
function use_153(): any { return (v153 ? 1 : 2); }
check(153, [early_153, attempt(use_153)]);
// bool-eq
const early_154 = attempt(use_154);
const v154 = true;
function use_154(): any { return v154 === true; }
check(154, [early_154, attempt(use_154)]);
// bool-if
const early_155 = attempt(use_155);
const v155 = false;
function use_155(): any { return (() => { if (v155) return 1; return 2; })(); }
check(155, [early_155, attempt(use_155)]);
// bool-while
const early_156 = attempt(use_156);
const v156 = false;
function use_156(): any { return (() => { while (v156) {} return 2; })(); }
check(156, [early_156, attempt(use_156)]);
// null-eq
const early_157 = attempt(use_157);
const v157 = null;
function use_157(): any { return v157 === null; }
check(157, [early_157, attempt(use_157)]);
// null-coal
const early_158 = attempt(use_158);
const v158 = null;
function use_158(): any { return v158 ?? 1; }
check(158, [early_158, attempt(use_158)]);
// null-loose
const early_159 = attempt(use_159);
const v159 = null;
function use_159(): any { return v159 == undefined; }
check(159, [early_159, attempt(use_159)]);
// undef-eq
const early_160 = attempt(use_160);
const v160 = undefined;
function use_160(): any { return v160 === undefined; }
check(160, [early_160, attempt(use_160)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
