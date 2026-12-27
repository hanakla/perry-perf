const want: Record<number, string> = {"101":"!ReferenceError|n15","102":"!ReferenceError|n3","103":"!ReferenceError|n3","104":"!ReferenceError|n3","105":"!ReferenceError|s3.0","106":"!ReferenceError|n3","107":"!ReferenceError|s3","108":"!ReferenceError|btrue","109":"!ReferenceError|n3","110":"!ReferenceError|n1","111":"!ReferenceError|n1","112":"!ReferenceError|n2","113":"!ReferenceError|n9","114":"!ReferenceError|n3","115":"!ReferenceError|n3","116":"!ReferenceError|n8","117":"!ReferenceError|sx","118":"!ReferenceError|sxb","119":"!ReferenceError|sbx","120":"!ReferenceError|snx"};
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
// num-imul
function cl_101(): string[] {
  const f = (): any => Math.imul(v101, 5);
  const early = attempt(f);
  const v101 = 3;
  return [early, attempt(f)];
}
check(101, cl_101());
// num-math
function cl_102(): string[] {
  const f = (): any => Math.max(v102, 1);
  const early = attempt(f);
  const v102 = 3;
  return [early, attempt(f)];
}
check(102, cl_102());
// num-floor
function cl_103(): string[] {
  const f = (): any => Math.floor(v103);
  const early = attempt(f);
  const v103 = 3;
  return [early, attempt(f)];
}
check(103, cl_103());
// num-abs
function cl_104(): string[] {
  const f = (): any => Math.abs(v104);
  const early = attempt(f);
  const v104 = 3;
  return [early, attempt(f)];
}
check(104, cl_104());
// num-tofixed
function cl_105(): string[] {
  const f = (): any => v105.toFixed(1);
  const early = attempt(f);
  const v105 = 3;
  return [early, attempt(f)];
}
check(105, cl_105());
// num-number
function cl_106(): string[] {
  const f = (): any => Number(v106);
  const early = attempt(f);
  const v106 = 3;
  return [early, attempt(f)];
}
check(106, cl_106());
// num-string
function cl_107(): string[] {
  const f = (): any => String(v107);
  const early = attempt(f);
  const v107 = 3;
  return [early, attempt(f)];
}
check(107, cl_107());
// num-isint
function cl_108(): string[] {
  const f = (): any => Number.isInteger(v108);
  const early = attempt(f);
  const v108 = 3;
  return [early, attempt(f)];
}
check(108, cl_108());
// num-loop
function cl_109(): string[] {
  const f = (): any => (() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })();
  const early = attempt(f);
  const v109 = 3;
  return [early, attempt(f)];
}
check(109, cl_109());
// num-switch
function cl_110(): string[] {
  const f = (): any => (() => { switch (3 as number) { case v110: return 1; default: return 2; } })();
  const early = attempt(f);
  const v110 = 3;
  return [early, attempt(f)];
}
check(110, cl_110());
// num-switch2
function cl_111(): string[] {
  const f = (): any => (() => { switch (v111 as number) { case 3: return 1; default: return 2; } })();
  const early = attempt(f);
  const v111 = 3;
  return [early, attempt(f)];
}
check(111, cl_111());
// num-u8
function cl_112(): string[] {
  const f = (): any => bytes[v112];
  const early = attempt(f);
  const v112 = 1;
  return [early, attempt(f)];
}
check(112, cl_112());
// num-u8set
function cl_113(): string[] {
  const f = (): any => (bytes[v113] = 9);
  const early = attempt(f);
  const v113 = 1;
  return [early, attempt(f)];
}
check(113, cl_113());
// num-newarr
function cl_114(): string[] {
  const f = (): any => new Array(v114).length;
  const early = attempt(f);
  const v114 = 3;
  return [early, attempt(f)];
}
check(114, cl_114());
// num-newu8
function cl_115(): string[] {
  const f = (): any => new Uint8Array(v115).length;
  const early = attempt(f);
  const v115 = 3;
  return [early, attempt(f)];
}
check(115, cl_115());
// num-pow
function cl_116(): string[] {
  const f = (): any => 2 ** v116;
  const early = attempt(f);
  const v116 = 3;
  return [early, attempt(f)];
}
check(116, cl_116());
// str-value
function cl_117(): string[] {
  const f = (): any => v117;
  const early = attempt(f);
  const v117 = "x";
  return [early, attempt(f)];
}
check(117, cl_117());
// str-add
function cl_118(): string[] {
  const f = (): any => v118 + "b";
  const early = attempt(f);
  const v118 = "x";
  return [early, attempt(f)];
}
check(118, cl_118());
// str-addl
function cl_119(): string[] {
  const f = (): any => "b" + v119;
  const early = attempt(f);
  const v119 = "x";
  return [early, attempt(f)];
}
check(119, cl_119());
// str-tpl
function cl_120(): string[] {
  const f = (): any => `n${v120}`;
  const early = attempt(f);
  const v120 = "x";
  return [early, attempt(f)];
}
check(120, cl_120());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
