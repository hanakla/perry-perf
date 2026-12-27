const want: Record<number, string> = {"301":"!ReferenceError|sxy","302":"!ReferenceError|n3","303":"!ReferenceError|n1","304":"!ReferenceError|n1","305":"!ReferenceError|btrue","306":"!ReferenceError|n7","307":"!ReferenceError|n1"};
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
// let-stradd
function hf_301(): string[] {
  const early = attempt(use);
  let v301 = "x";
  function use(): any { return (v301 += "y"); }
  return [early, attempt(use)];
}
check(301, hf_301());
// let-nullish
function hf_302(): string[] {
  const early = attempt(use);
  let v302 = 3;
  function use(): any { return (v302 ??= 1); }
  return [early, attempt(use)];
}
check(302, hf_302());
// let-or
function hf_303(): string[] {
  const early = attempt(use);
  let v303 = 0;
  function use(): any { return (v303 ||= 1); }
  return [early, attempt(use)];
}
check(303, hf_303());
// let-inc-stmt
function hf_304(): string[] {
  const early = attempt(use);
  let v304 = 3;
  function use(): any { return (() => { v304++; return 1; })(); }
  return [early, attempt(use)];
}
check(304, hf_304());
// let-noinit
function hf_305(): string[] {
  const early = attempt(use);
  let v305 = undefined;
  function use(): any { return v305 === undefined; }
  return [early, attempt(use)];
}
check(305, hf_305());
// let-call
function hf_306(): string[] {
  const early = attempt(use);
  let v306 = named;
  function use(): any { return v306(3, 4); }
  return [early, attempt(use)];
}
check(306, hf_306());
// let-destruct
function hf_307(): string[] {
  const early = attempt(use);
  let v307 = 3;
  function use(): any { return (() => { [v307] = [8]; return 1; })(); }
  return [early, attempt(use)];
}
check(307, hf_307());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
