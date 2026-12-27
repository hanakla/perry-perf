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
function cl_81(): string[] {
  const f = (): any => v81 + 1;
  const early = attempt(f);
  const v81 = 3;
  return [early, attempt(f)];
}
check(81, cl_81());
// num-mul
function cl_82(): string[] {
  const f = (): any => v82 * 2;
  const early = attempt(f);
  const v82 = 3;
  return [early, attempt(f)];
}
check(82, cl_82());
// num-or0
function cl_83(): string[] {
  const f = (): any => v83 | 0;
  const early = attempt(f);
  const v83 = 3;
  return [early, attempt(f)];
}
check(83, cl_83());
// num-and
function cl_84(): string[] {
  const f = (): any => v84 & 1;
  const early = attempt(f);
  const v84 = 3;
  return [early, attempt(f)];
}
check(84, cl_84());
// num-shift
function cl_85(): string[] {
  const f = (): any => 1 << v85;
  const early = attempt(f);
  const v85 = 3;
  return [early, attempt(f)];
}
check(85, cl_85());
// num-eq
function cl_86(): string[] {
  const f = (): any => v86 === 3;
  const early = attempt(f);
  const v86 = 3;
  return [early, attempt(f)];
}
check(86, cl_86());
// num-ne
function cl_87(): string[] {
  const f = (): any => v87 !== 3;
  const early = attempt(f);
  const v87 = 3;
  return [early, attempt(f)];
}
check(87, cl_87());
// num-lt
function cl_88(): string[] {
  const f = (): any => v88 < 4;
  const early = attempt(f);
  const v88 = 3;
  return [early, attempt(f)];
}
check(88, cl_88());
// num-neg
function cl_89(): string[] {
  const f = (): any => -v89;
  const early = attempt(f);
  const v89 = 3;
  return [early, attempt(f)];
}
check(89, cl_89());
// num-not
function cl_90(): string[] {
  const f = (): any => ~v90;
  const early = attempt(f);
  const v90 = 3;
  return [early, attempt(f)];
}
check(90, cl_90());
// num-tpl
function cl_91(): string[] {
  const f = (): any => `n${v91}`;
  const early = attempt(f);
  const v91 = 3;
  return [early, attempt(f)];
}
check(91, cl_91());
// num-if
function cl_92(): string[] {
  const f = (): any => (() => { if (v92) return 1; return 2; })();
  const early = attempt(f);
  const v92 = 3;
  return [early, attempt(f)];
}
check(92, cl_92());
// num-ifcmp
function cl_93(): string[] {
  const f = (): any => (() => { if (v93 === 3) return 1; return 2; })();
  const early = attempt(f);
  const v93 = 3;
  return [early, attempt(f)];
}
check(93, cl_93());
// num-self
function cl_94(): string[] {
  const f = (): any => v94 === v94;
  const early = attempt(f);
  const v94 = 3;
  return [early, attempt(f)];
}
check(94, cl_94());
// num-sub-self
function cl_95(): string[] {
  const f = (): any => v95 - v95;
  const early = attempt(f);
  const v95 = 3;
  return [early, attempt(f)];
}
check(95, cl_95());
// num-mul0
function cl_96(): string[] {
  const f = (): any => v96 * 0;
  const early = attempt(f);
  const v96 = 3;
  return [early, attempt(f)];
}
check(96, cl_96());
// num-float
function cl_97(): string[] {
  const f = (): any => v97 + 1;
  const early = attempt(f);
  const v97 = 2.5;
  return [early, attempt(f)];
}
check(97, cl_97());
// num-index
function cl_98(): string[] {
  const f = (): any => pair[v98];
  const early = attempt(f);
  const v98 = 1;
  return [early, attempt(f)];
}
check(98, cl_98());
// num-index-set
function cl_99(): string[] {
  const f = (): any => (scratch[v99] = 5);
  const early = attempt(f);
  const v99 = 1;
  return [early, attempt(f)];
}
check(99, cl_99());
// num-mod
function cl_100(): string[] {
  const f = (): any => 7 % v100;
  const early = attempt(f);
  const v100 = 3;
  return [early, attempt(f)];
}
check(100, cl_100());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
