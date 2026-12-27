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
function cl_141(): string[] {
  const f = (): any => v141 + 1 + "a" + v141;
  const early = attempt(f);
  const v141 = "x";
  return [early, attempt(f)];
}
check(141, cl_141());
// str-forin
function cl_142(): string[] {
  const f = (): any => (() => { let n = 0; for (const c of v142) n++; return n; })();
  const early = attempt(f);
  const v142 = "x";
  return [early, attempt(f)];
}
check(142, cl_142());
// str-cmp
function cl_143(): string[] {
  const f = (): any => v143 < "y";
  const early = attempt(f);
  const v143 = "x";
  return [early, attempt(f)];
}
check(143, cl_143());
// str-arrkey
function cl_144(): string[] {
  const f = (): any => (pair as any)[v144];
  const early = attempt(f);
  const v144 = "1";
  return [early, attempt(f)];
}
check(144, cl_144());
// str-classget
function cl_145(): string[] {
  const f = (): any => (point as any)[v145];
  const early = attempt(f);
  const v145 = "x";
  return [early, attempt(f)];
}
check(145, cl_145());
// str-classset
function cl_146(): string[] {
  const f = (): any => ((point as any)[v146] = 2);
  const early = attempt(f);
  const v146 = "x";
  return [early, attempt(f)];
}
check(146, cl_146());
// str-localset
function cl_147(): string[] {
  const f = (): any => (() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })();
  const early = attempt(f);
  const v147 = "x";
  return [early, attempt(f)];
}
check(147, cl_147());
// sym-value
function cl_148(): string[] {
  const f = (): any => typeof v148;
  const early = attempt(f);
  const v148 = Symbol.iterator;
  return [early, attempt(f)];
}
check(148, cl_148());
// sym-key
function cl_149(): string[] {
  const f = (): any => typeof (pair as any)[v149];
  const early = attempt(f);
  const v149 = Symbol.iterator;
  return [early, attempt(f)];
}
check(149, cl_149());
// bool-not
function cl_150(): string[] {
  const f = (): any => !v150;
  const early = attempt(f);
  const v150 = true;
  return [early, attempt(f)];
}
check(150, cl_150());
// bool-and
function cl_151(): string[] {
  const f = (): any => v151 && 1;
  const early = attempt(f);
  const v151 = true;
  return [early, attempt(f)];
}
check(151, cl_151());
// bool-or
function cl_152(): string[] {
  const f = (): any => v152 || 1;
  const early = attempt(f);
  const v152 = true;
  return [early, attempt(f)];
}
check(152, cl_152());
// bool-tern
function cl_153(): string[] {
  const f = (): any => (v153 ? 1 : 2);
  const early = attempt(f);
  const v153 = true;
  return [early, attempt(f)];
}
check(153, cl_153());
// bool-eq
function cl_154(): string[] {
  const f = (): any => v154 === true;
  const early = attempt(f);
  const v154 = true;
  return [early, attempt(f)];
}
check(154, cl_154());
// bool-if
function cl_155(): string[] {
  const f = (): any => (() => { if (v155) return 1; return 2; })();
  const early = attempt(f);
  const v155 = false;
  return [early, attempt(f)];
}
check(155, cl_155());
// bool-while
function cl_156(): string[] {
  const f = (): any => (() => { while (v156) {} return 2; })();
  const early = attempt(f);
  const v156 = false;
  return [early, attempt(f)];
}
check(156, cl_156());
// null-eq
function cl_157(): string[] {
  const f = (): any => v157 === null;
  const early = attempt(f);
  const v157 = null;
  return [early, attempt(f)];
}
check(157, cl_157());
// null-coal
function cl_158(): string[] {
  const f = (): any => v158 ?? 1;
  const early = attempt(f);
  const v158 = null;
  return [early, attempt(f)];
}
check(158, cl_158());
// null-loose
function cl_159(): string[] {
  const f = (): any => v159 == undefined;
  const early = attempt(f);
  const v159 = null;
  return [early, attempt(f)];
}
check(159, cl_159());
// undef-eq
function cl_160(): string[] {
  const f = (): any => v160 === undefined;
  const early = attempt(f);
  const v160 = undefined;
  return [early, attempt(f)];
}
check(160, cl_160());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
