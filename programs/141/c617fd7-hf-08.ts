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
function hf_141(): string[] {
  const early = attempt(use);
  const v141 = "x";
  function use(): any { return v141 + 1 + "a" + v141; }
  return [early, attempt(use)];
}
check(141, hf_141());
// str-forin
function hf_142(): string[] {
  const early = attempt(use);
  const v142 = "x";
  function use(): any { return (() => { let n = 0; for (const c of v142) n++; return n; })(); }
  return [early, attempt(use)];
}
check(142, hf_142());
// str-cmp
function hf_143(): string[] {
  const early = attempt(use);
  const v143 = "x";
  function use(): any { return v143 < "y"; }
  return [early, attempt(use)];
}
check(143, hf_143());
// str-arrkey
function hf_144(): string[] {
  const early = attempt(use);
  const v144 = "1";
  function use(): any { return (pair as any)[v144]; }
  return [early, attempt(use)];
}
check(144, hf_144());
// str-classget
function hf_145(): string[] {
  const early = attempt(use);
  const v145 = "x";
  function use(): any { return (point as any)[v145]; }
  return [early, attempt(use)];
}
check(145, hf_145());
// str-classset
function hf_146(): string[] {
  const early = attempt(use);
  const v146 = "x";
  function use(): any { return ((point as any)[v146] = 2); }
  return [early, attempt(use)];
}
check(146, hf_146());
// str-localset
function hf_147(): string[] {
  const early = attempt(use);
  const v147 = "x";
  function use(): any { return (() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })(); }
  return [early, attempt(use)];
}
check(147, hf_147());
// sym-value
function hf_148(): string[] {
  const early = attempt(use);
  const v148 = Symbol.iterator;
  function use(): any { return typeof v148; }
  return [early, attempt(use)];
}
check(148, hf_148());
// sym-key
function hf_149(): string[] {
  const early = attempt(use);
  const v149 = Symbol.iterator;
  function use(): any { return typeof (pair as any)[v149]; }
  return [early, attempt(use)];
}
check(149, hf_149());
// bool-not
function hf_150(): string[] {
  const early = attempt(use);
  const v150 = true;
  function use(): any { return !v150; }
  return [early, attempt(use)];
}
check(150, hf_150());
// bool-and
function hf_151(): string[] {
  const early = attempt(use);
  const v151 = true;
  function use(): any { return v151 && 1; }
  return [early, attempt(use)];
}
check(151, hf_151());
// bool-or
function hf_152(): string[] {
  const early = attempt(use);
  const v152 = true;
  function use(): any { return v152 || 1; }
  return [early, attempt(use)];
}
check(152, hf_152());
// bool-tern
function hf_153(): string[] {
  const early = attempt(use);
  const v153 = true;
  function use(): any { return (v153 ? 1 : 2); }
  return [early, attempt(use)];
}
check(153, hf_153());
// bool-eq
function hf_154(): string[] {
  const early = attempt(use);
  const v154 = true;
  function use(): any { return v154 === true; }
  return [early, attempt(use)];
}
check(154, hf_154());
// bool-if
function hf_155(): string[] {
  const early = attempt(use);
  const v155 = false;
  function use(): any { return (() => { if (v155) return 1; return 2; })(); }
  return [early, attempt(use)];
}
check(155, hf_155());
// bool-while
function hf_156(): string[] {
  const early = attempt(use);
  const v156 = false;
  function use(): any { return (() => { while (v156) {} return 2; })(); }
  return [early, attempt(use)];
}
check(156, hf_156());
// null-eq
function hf_157(): string[] {
  const early = attempt(use);
  const v157 = null;
  function use(): any { return v157 === null; }
  return [early, attempt(use)];
}
check(157, hf_157());
// null-coal
function hf_158(): string[] {
  const early = attempt(use);
  const v158 = null;
  function use(): any { return v158 ?? 1; }
  return [early, attempt(use)];
}
check(158, hf_158());
// null-loose
function hf_159(): string[] {
  const early = attempt(use);
  const v159 = null;
  function use(): any { return v159 == undefined; }
  return [early, attempt(use)];
}
check(159, hf_159());
// undef-eq
function hf_160(): string[] {
  const early = attempt(use);
  const v160 = undefined;
  function use(): any { return v160 === undefined; }
  return [early, attempt(use)];
}
check(160, hf_160());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
