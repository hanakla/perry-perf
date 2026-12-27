import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"301":"!ReferenceError|n1","302":"!ReferenceError|n1","303":"!ReferenceError|n1","304":"!ReferenceError|n1","305":"!ReferenceError|n1","306":"!ReferenceError|n1","307":"!ReferenceError|n1","308":"!ReferenceError|n1","309":"!ReferenceError|n1","310":"!ReferenceError|n1","311":"!ReferenceError|n1","312":"!ReferenceError|n1","313":"!ReferenceError|n1","314":"!ReferenceError|n1","315":"!ReferenceError|n1","316":"!ReferenceError|n1","317":"!ReferenceError|n1","318":"!ReferenceError|n1","319":"!ReferenceError|n1","320":"!ReferenceError|n1"};
const pair: readonly [number, number] = [3, 4];
const one: any = [1];
const scratch: number[] = [1, 2, 3];
const bytes = new Uint8Array([1, 2, 3]);
const rec: any = { x: 1, y: 2 };
const table = { add(a: any, b: any): any { return a + b; } };
let marks = 0;
async function attemptAsync(f: () => Promise<any>): Promise<string> { try { return show(await f()); } catch (e) { return "!" + (e as any)?.name; } }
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
const aliasKeys = Object.keys;
function typedAdd(a: number, b: number): number { return a + b; }
function typedLess(a: number, b: number): boolean { return a < b; }
function typedStr(a: string): string { return a + "z"; }
function* genFn(): any { yield 1; }
async function asyncFn(): Promise<number> { return 1; }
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
function pd_301(q: any = ((v301 += "y")), v301: any = "x"): any { return q; }
check(301, [attempt(() => (pd_301 as any)()), attempt(() => (pd_301 as any)(1))]);
// let-nullish
function pd_302(q: any = ((v302 ??= 1)), v302: any = 3): any { return q; }
check(302, [attempt(() => (pd_302 as any)()), attempt(() => (pd_302 as any)(1))]);
// let-or
function pd_303(q: any = ((v303 ||= 1)), v303: any = 0): any { return q; }
check(303, [attempt(() => (pd_303 as any)()), attempt(() => (pd_303 as any)(1))]);
// let-inc-stmt
function pd_304(q: any = ((() => { v304++; return 1; })()), v304: any = 3): any { return q; }
check(304, [attempt(() => (pd_304 as any)()), attempt(() => (pd_304 as any)(1))]);
// let-noinit
function pd_305(q: any = (v305 === undefined), v305: any = undefined): any { return q; }
check(305, [attempt(() => (pd_305 as any)()), attempt(() => (pd_305 as any)(1))]);
// let-call
function pd_306(q: any = (v306(3, 4)), v306: any = named): any { return q; }
check(306, [attempt(() => (pd_306 as any)()), attempt(() => (pd_306 as any)(1))]);
// let-destruct
function pd_307(q: any = ((() => { [v307] = [8]; return 1; })()), v307: any = 3): any { return q; }
check(307, [attempt(() => (pd_307 as any)()), attempt(() => (pd_307 as any)(1))]);
// o-entries
function pd_308(q: any = (v308({ a: 1 }).length), v308: any = Object.entries): any { return q; }
check(308, [attempt(() => (pd_308 as any)()), attempt(() => (pd_308 as any)(1))]);
// o-values
function pd_309(q: any = (v309({ a: 1 }).length), v309: any = Object.values): any { return q; }
check(309, [attempt(() => (pd_309 as any)()), attempt(() => (pd_309 as any)(1))]);
// o-create
function pd_310(q: any = (typeof v310(null)), v310: any = Object.create): any { return q; }
check(310, [attempt(() => (pd_310 as any)()), attempt(() => (pd_310 as any)(1))]);
// o-proto
function pd_311(q: any = (typeof v311({})), v311: any = Object.getPrototypeOf): any { return q; }
check(311, [attempt(() => (pd_311 as any)()), attempt(() => (pd_311 as any)(1))]);
// o-setproto
function pd_312(q: any = (typeof v312({}, null)), v312: any = Object.setPrototypeOf): any { return q; }
check(312, [attempt(() => (pd_312 as any)()), attempt(() => (pd_312 as any)(1))]);
// o-names
function pd_313(q: any = (v313({ a: 1 }).length), v313: any = Object.getOwnPropertyNames): any { return q; }
check(313, [attempt(() => (pd_313 as any)()), attempt(() => (pd_313 as any)(1))]);
// o-desc
function pd_314(q: any = (typeof v314({ a: 1 }, "a")), v314: any = Object.getOwnPropertyDescriptor): any { return q; }
check(314, [attempt(() => (pd_314 as any)()), attempt(() => (pd_314 as any)(1))]);
// o-from
function pd_315(q: any = (typeof v315([])), v315: any = Object.fromEntries): any { return q; }
check(315, [attempt(() => (pd_315 as any)()), attempt(() => (pd_315 as any)(1))]);
// o-is
function pd_316(q: any = (v316(1, 1)), v316: any = Object.is): any { return q; }
check(316, [attempt(() => (pd_316 as any)()), attempt(() => (pd_316 as any)(1))]);
// o-frozen
function pd_317(q: any = (v317({})), v317: any = Object.isFrozen): any { return q; }
check(317, [attempt(() => (pd_317 as any)()), attempt(() => (pd_317 as any)(1))]);
// o-args
function pd_318(q: any = (v318({ a: mark() }).length), v318: any = Object.keys): any { return q; }
check(318, [attempt(() => (pd_318 as any)()), attempt(() => (pd_318 as any)(1))]);
// o-spread
function pd_319(q: any = (typeof v319(...([{}, {}] as [any, any]))), v319: any = Object.assign): any { return q; }
check(319, [attempt(() => (pd_319 as any)()), attempt(() => (pd_319 as any)(1))]);
// o-alias2
function pd_320(q: any = (v320({ a: 1 }).length), v320: any = aliasKeys): any { return q; }
check(320, [attempt(() => (pd_320 as any)()), attempt(() => (pd_320 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
