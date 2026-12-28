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
function hf_101(): string[] {
  const early = attempt(use);
  const v101 = 3;
  function use(): any { return Math.imul(v101, 5); }
  return [early, attempt(use)];
}
check(101, hf_101());
// num-math
function hf_102(): string[] {
  const early = attempt(use);
  const v102 = 3;
  function use(): any { return Math.max(v102, 1); }
  return [early, attempt(use)];
}
check(102, hf_102());
// num-floor
function hf_103(): string[] {
  const early = attempt(use);
  const v103 = 3;
  function use(): any { return Math.floor(v103); }
  return [early, attempt(use)];
}
check(103, hf_103());
// num-abs
function hf_104(): string[] {
  const early = attempt(use);
  const v104 = 3;
  function use(): any { return Math.abs(v104); }
  return [early, attempt(use)];
}
check(104, hf_104());
// num-tofixed
function hf_105(): string[] {
  const early = attempt(use);
  const v105 = 3;
  function use(): any { return v105.toFixed(1); }
  return [early, attempt(use)];
}
check(105, hf_105());
// num-number
function hf_106(): string[] {
  const early = attempt(use);
  const v106 = 3;
  function use(): any { return Number(v106); }
  return [early, attempt(use)];
}
check(106, hf_106());
// num-string
function hf_107(): string[] {
  const early = attempt(use);
  const v107 = 3;
  function use(): any { return String(v107); }
  return [early, attempt(use)];
}
check(107, hf_107());
// num-isint
function hf_108(): string[] {
  const early = attempt(use);
  const v108 = 3;
  function use(): any { return Number.isInteger(v108); }
  return [early, attempt(use)];
}
check(108, hf_108());
// num-loop
function hf_109(): string[] {
  const early = attempt(use);
  const v109 = 3;
  function use(): any { return (() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })(); }
  return [early, attempt(use)];
}
check(109, hf_109());
// num-switch
function hf_110(): string[] {
  const early = attempt(use);
  const v110 = 3;
  function use(): any { return (() => { switch (3 as number) { case v110: return 1; default: return 2; } })(); }
  return [early, attempt(use)];
}
check(110, hf_110());
// num-switch2
function hf_111(): string[] {
  const early = attempt(use);
  const v111 = 3;
  function use(): any { return (() => { switch (v111 as number) { case 3: return 1; default: return 2; } })(); }
  return [early, attempt(use)];
}
check(111, hf_111());
// num-u8
function hf_112(): string[] {
  const early = attempt(use);
  const v112 = 1;
  function use(): any { return bytes[v112]; }
  return [early, attempt(use)];
}
check(112, hf_112());
// num-u8set
function hf_113(): string[] {
  const early = attempt(use);
  const v113 = 1;
  function use(): any { return (bytes[v113] = 9); }
  return [early, attempt(use)];
}
check(113, hf_113());
// num-newarr
function hf_114(): string[] {
  const early = attempt(use);
  const v114 = 3;
  function use(): any { return new Array(v114).length; }
  return [early, attempt(use)];
}
check(114, hf_114());
// num-newu8
function hf_115(): string[] {
  const early = attempt(use);
  const v115 = 3;
  function use(): any { return new Uint8Array(v115).length; }
  return [early, attempt(use)];
}
check(115, hf_115());
// num-pow
function hf_116(): string[] {
  const early = attempt(use);
  const v116 = 3;
  function use(): any { return 2 ** v116; }
  return [early, attempt(use)];
}
check(116, hf_116());
// str-value
function hf_117(): string[] {
  const early = attempt(use);
  const v117 = "x";
  function use(): any { return v117; }
  return [early, attempt(use)];
}
check(117, hf_117());
// str-add
function hf_118(): string[] {
  const early = attempt(use);
  const v118 = "x";
  function use(): any { return v118 + "b"; }
  return [early, attempt(use)];
}
check(118, hf_118());
// str-addl
function hf_119(): string[] {
  const early = attempt(use);
  const v119 = "x";
  function use(): any { return "b" + v119; }
  return [early, attempt(use)];
}
check(119, hf_119());
// str-tpl
function hf_120(): string[] {
  const early = attempt(use);
  const v120 = "x";
  function use(): any { return `n${v120}`; }
  return [early, attempt(use)];
}
check(120, hf_120());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
