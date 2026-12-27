import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"261":"!ReferenceError|n1","262":"!ReferenceError|n1","263":"!ReferenceError|n1","264":"!ReferenceError|n1","265":"!ReferenceError|n1","266":"!ReferenceError|n1","267":"!ReferenceError|n1","268":"!ReferenceError|n1","269":"!ReferenceError|n1","270":"!ReferenceError|n1","271":"!ReferenceError|n1","272":"!ReferenceError|n1","273":"!ReferenceError|n1","274":"!ReferenceError|n1","275":"!ReferenceError|n1","276":"!ReferenceError|n1","277":"!ReferenceError|n1","278":"!ReferenceError|n1","279":"!ReferenceError|n1","280":"!ReferenceError|n1"};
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
// comma
function pd_261(q: any = ((v261, 1)), v261: any = 3): any { return q; }
check(261, [attempt(() => (pd_261 as any)()), attempt(() => (pd_261 as any)(1))]);
// comma-fn
function pd_262(q: any = ((v262, 1)), v262: any = named): any { return q; }
check(262, [attempt(() => (pd_262 as any)()), attempt(() => (pd_262 as any)(1))]);
// comma-obj
function pd_263(q: any = ((v263, 1)), v263: any = { x: 1 }): any { return q; }
check(263, [attempt(() => (pd_263 as any)()), attempt(() => (pd_263 as any)(1))]);
// stmt
function pd_264(q: any = ((() => { v264; return 1; })()), v264: any = 3): any { return q; }
check(264, [attempt(() => (pd_264 as any)()), attempt(() => (pd_264 as any)(1))]);
// stmt-fn
function pd_265(q: any = ((() => { v265; return 1; })()), v265: any = named): any { return q; }
check(265, [attempt(() => (pd_265 as any)()), attempt(() => (pd_265 as any)(1))]);
// stmt-obj
function pd_266(q: any = ((() => { v266.x; return 1; })()), v266: any = { x: 1 }): any { return q; }
check(266, [attempt(() => (pd_266 as any)()), attempt(() => (pd_266 as any)(1))]);
// stmt-arr
function pd_267(q: any = ((() => { v267.length; v267[0]; return 1; })()), v267: any = [1, 2]): any { return q; }
check(267, [attempt(() => (pd_267 as any)()), attempt(() => (pd_267 as any)(1))]);
// stmt-unused-let
function pd_268(q: any = ((() => { const q = v268; return 1; })()), v268: any = 3): any { return q; }
check(268, [attempt(() => (pd_268 as any)()), attempt(() => (pd_268 as any)(1))]);
// stmt-unused-obj
function pd_269(q: any = ((() => { const q = v269; return 1; })()), v269: any = { x: 1 }): any { return q; }
check(269, [attempt(() => (pd_269 as any)()), attempt(() => (pd_269 as any)(1))]);
// stmt-unused-fn
function pd_270(q: any = ((() => { const q = v270; return 1; })()), v270: any = named): any { return q; }
check(270, [attempt(() => (pd_270 as any)()), attempt(() => (pd_270 as any)(1))]);
// copy-call
function pd_271(q: any = ((() => { const q = v271; return q(3, 4); })()), v271: any = named): any { return q; }
check(271, [attempt(() => (pd_271 as any)()), attempt(() => (pd_271 as any)(1))]);
// copy-num
function pd_272(q: any = ((() => { const q = v272; return q + 1; })()), v272: any = 3): any { return q; }
check(272, [attempt(() => (pd_272 as any)()), attempt(() => (pd_272 as any)(1))]);
// lit-arr
function pd_273(q: any = ([v273].length), v273: any = 3): any { return q; }
check(273, [attempt(() => (pd_273 as any)()), attempt(() => (pd_273 as any)(1))]);
// lit-arr0
function pd_274(q: any = ([v274, 1][1]), v274: any = 3): any { return q; }
check(274, [attempt(() => (pd_274 as any)()), attempt(() => (pd_274 as any)(1))]);
// lit-obj
function pd_275(q: any = (({ a: v275 }).a), v275: any = 3): any { return q; }
check(275, [attempt(() => (pd_275 as any)()), attempt(() => (pd_275 as any)(1))]);
// lit-obj-other
function pd_276(q: any = (({ a: v276, b: 1 }).b), v276: any = 3): any { return q; }
check(276, [attempt(() => (pd_276 as any)()), attempt(() => (pd_276 as any)(1))]);
// lit-obj-short-unused
function pd_277(q: any = ((() => { const q = { a: v277 }; return 1; })()), v277: any = 3): any { return q; }
check(277, [attempt(() => (pd_277 as any)()), attempt(() => (pd_277 as any)(1))]);
// lit-arr-unused
function pd_278(q: any = ((() => { const q = [v278]; return 1; })()), v278: any = 3): any { return q; }
check(278, [attempt(() => (pd_278 as any)()), attempt(() => (pd_278 as any)(1))]);
// and-false
function pd_279(q: any = ((v279 && false)), v279: any = 3): any { return q; }
check(279, [attempt(() => (pd_279 as any)()), attempt(() => (pd_279 as any)(1))]);
// tern-same
function pd_280(q: any = ((v280 ? 1 : 1)), v280: any = 3): any { return q; }
check(280, [attempt(() => (pd_280 as any)()), attempt(() => (pd_280 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
