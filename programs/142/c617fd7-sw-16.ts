const want: Record<number, string> = {"301":"!ReferenceError|sxy|!ReferenceError","302":"!ReferenceError|n3|!ReferenceError","303":"!ReferenceError|n1|!ReferenceError","304":"!ReferenceError|n1|!ReferenceError","305":"!ReferenceError|btrue|!ReferenceError","306":"!ReferenceError|n7|!ReferenceError","307":"!ReferenceError|n1|!ReferenceError"};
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
function sw_301(at: number): any {
  switch (at) {
    case 0:
      let v301 = "x";
      return (v301 += "y");
    default:
      return (v301 += "y");
  }
}
check(301, [attempt(() => sw_301(1)), attempt(() => sw_301(0)), attempt(() => sw_301(1))]);
// let-nullish
function sw_302(at: number): any {
  switch (at) {
    case 0:
      let v302 = 3;
      return (v302 ??= 1);
    default:
      return (v302 ??= 1);
  }
}
check(302, [attempt(() => sw_302(1)), attempt(() => sw_302(0)), attempt(() => sw_302(1))]);
// let-or
function sw_303(at: number): any {
  switch (at) {
    case 0:
      let v303 = 0;
      return (v303 ||= 1);
    default:
      return (v303 ||= 1);
  }
}
check(303, [attempt(() => sw_303(1)), attempt(() => sw_303(0)), attempt(() => sw_303(1))]);
// let-inc-stmt
function sw_304(at: number): any {
  switch (at) {
    case 0:
      let v304 = 3;
      return (() => { v304++; return 1; })();
    default:
      return (() => { v304++; return 1; })();
  }
}
check(304, [attempt(() => sw_304(1)), attempt(() => sw_304(0)), attempt(() => sw_304(1))]);
// let-noinit
function sw_305(at: number): any {
  switch (at) {
    case 0:
      let v305 = undefined;
      return v305 === undefined;
    default:
      return v305 === undefined;
  }
}
check(305, [attempt(() => sw_305(1)), attempt(() => sw_305(0)), attempt(() => sw_305(1))]);
// let-call
function sw_306(at: number): any {
  switch (at) {
    case 0:
      let v306 = named;
      return v306(3, 4);
    default:
      return v306(3, 4);
  }
}
check(306, [attempt(() => sw_306(1)), attempt(() => sw_306(0)), attempt(() => sw_306(1))]);
// let-destruct
function sw_307(at: number): any {
  switch (at) {
    case 0:
      let v307 = 3;
      return (() => { [v307] = [8]; return 1; })();
    default:
      return (() => { [v307] = [8]; return 1; })();
  }
}
check(307, [attempt(() => sw_307(1)), attempt(() => sw_307(0)), attempt(() => sw_307(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
