const want: Record<number, string> = {"81":"!ReferenceError|n4","82":"!ReferenceError|n6","83":"!ReferenceError|n3","84":"!ReferenceError|n1","85":"!ReferenceError|n8","86":"!ReferenceError|btrue","87":"!ReferenceError|bfalse","88":"!ReferenceError|btrue","89":"!ReferenceError|n-3","90":"!ReferenceError|n-4","91":"!ReferenceError|sn3","92":"!ReferenceError|n1","93":"!ReferenceError|n1","94":"!ReferenceError|btrue","95":"!ReferenceError|n0","96":"!ReferenceError|n0","97":"!ReferenceError|n3.5","98":"!ReferenceError|n4","99":"!ReferenceError|n5","100":"!ReferenceError|n1"};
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
// num-add
function hf_81(): string[] {
  const early = attempt(use);
  const v81 = 3;
  function use(): any { return v81 + 1; }
  return [early, attempt(use)];
}
check(81, hf_81());
// num-mul
function hf_82(): string[] {
  const early = attempt(use);
  const v82 = 3;
  function use(): any { return v82 * 2; }
  return [early, attempt(use)];
}
check(82, hf_82());
// num-or0
function hf_83(): string[] {
  const early = attempt(use);
  const v83 = 3;
  function use(): any { return v83 | 0; }
  return [early, attempt(use)];
}
check(83, hf_83());
// num-and
function hf_84(): string[] {
  const early = attempt(use);
  const v84 = 3;
  function use(): any { return v84 & 1; }
  return [early, attempt(use)];
}
check(84, hf_84());
// num-shift
function hf_85(): string[] {
  const early = attempt(use);
  const v85 = 3;
  function use(): any { return 1 << v85; }
  return [early, attempt(use)];
}
check(85, hf_85());
// num-eq
function hf_86(): string[] {
  const early = attempt(use);
  const v86 = 3;
  function use(): any { return v86 === 3; }
  return [early, attempt(use)];
}
check(86, hf_86());
// num-ne
function hf_87(): string[] {
  const early = attempt(use);
  const v87 = 3;
  function use(): any { return v87 !== 3; }
  return [early, attempt(use)];
}
check(87, hf_87());
// num-lt
function hf_88(): string[] {
  const early = attempt(use);
  const v88 = 3;
  function use(): any { return v88 < 4; }
  return [early, attempt(use)];
}
check(88, hf_88());
// num-neg
function hf_89(): string[] {
  const early = attempt(use);
  const v89 = 3;
  function use(): any { return -v89; }
  return [early, attempt(use)];
}
check(89, hf_89());
// num-not
function hf_90(): string[] {
  const early = attempt(use);
  const v90 = 3;
  function use(): any { return ~v90; }
  return [early, attempt(use)];
}
check(90, hf_90());
// num-tpl
function hf_91(): string[] {
  const early = attempt(use);
  const v91 = 3;
  function use(): any { return `n${v91}`; }
  return [early, attempt(use)];
}
check(91, hf_91());
// num-if
function hf_92(): string[] {
  const early = attempt(use);
  const v92 = 3;
  function use(): any { return (() => { if (v92) return 1; return 2; })(); }
  return [early, attempt(use)];
}
check(92, hf_92());
// num-ifcmp
function hf_93(): string[] {
  const early = attempt(use);
  const v93 = 3;
  function use(): any { return (() => { if (v93 === 3) return 1; return 2; })(); }
  return [early, attempt(use)];
}
check(93, hf_93());
// num-self
function hf_94(): string[] {
  const early = attempt(use);
  const v94 = 3;
  function use(): any { return v94 === v94; }
  return [early, attempt(use)];
}
check(94, hf_94());
// num-sub-self
function hf_95(): string[] {
  const early = attempt(use);
  const v95 = 3;
  function use(): any { return v95 - v95; }
  return [early, attempt(use)];
}
check(95, hf_95());
// num-mul0
function hf_96(): string[] {
  const early = attempt(use);
  const v96 = 3;
  function use(): any { return v96 * 0; }
  return [early, attempt(use)];
}
check(96, hf_96());
// num-float
function hf_97(): string[] {
  const early = attempt(use);
  const v97 = 2.5;
  function use(): any { return v97 + 1; }
  return [early, attempt(use)];
}
check(97, hf_97());
// num-index
function hf_98(): string[] {
  const early = attempt(use);
  const v98 = 1;
  function use(): any { return pair[v98]; }
  return [early, attempt(use)];
}
check(98, hf_98());
// num-index-set
function hf_99(): string[] {
  const early = attempt(use);
  const v99 = 1;
  function use(): any { return (scratch[v99] = 5); }
  return [early, attempt(use)];
}
check(99, hf_99());
// num-mod
function hf_100(): string[] {
  const early = attempt(use);
  const v100 = 3;
  function use(): any { return 7 % v100; }
  return [early, attempt(use)];
}
check(100, hf_100());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
