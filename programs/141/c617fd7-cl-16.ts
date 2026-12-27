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
function cl_301(): string[] {
  const f = (): any => (v301 += "y");
  const early = attempt(f);
  let v301 = "x";
  return [early, attempt(f)];
}
check(301, cl_301());
// let-nullish
function cl_302(): string[] {
  const f = (): any => (v302 ??= 1);
  const early = attempt(f);
  let v302 = 3;
  return [early, attempt(f)];
}
check(302, cl_302());
// let-or
function cl_303(): string[] {
  const f = (): any => (v303 ||= 1);
  const early = attempt(f);
  let v303 = 0;
  return [early, attempt(f)];
}
check(303, cl_303());
// let-inc-stmt
function cl_304(): string[] {
  const f = (): any => (() => { v304++; return 1; })();
  const early = attempt(f);
  let v304 = 3;
  return [early, attempt(f)];
}
check(304, cl_304());
// let-noinit
function cl_305(): string[] {
  const f = (): any => v305 === undefined;
  const early = attempt(f);
  let v305 = undefined;
  return [early, attempt(f)];
}
check(305, cl_305());
// let-call
function cl_306(): string[] {
  const f = (): any => v306(3, 4);
  const early = attempt(f);
  let v306 = named;
  return [early, attempt(f)];
}
check(306, cl_306());
// let-destruct
function cl_307(): string[] {
  const f = (): any => (() => { [v307] = [8]; return 1; })();
  const early = attempt(f);
  let v307 = 3;
  return [early, attempt(f)];
}
check(307, cl_307());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
