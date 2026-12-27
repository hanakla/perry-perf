const want: Record<number, string> = {"261":"!ReferenceError|n1","262":"!ReferenceError|n1","263":"!ReferenceError|n1","264":"!ReferenceError|n1","265":"!ReferenceError|n1","266":"!ReferenceError|n1","267":"!ReferenceError|n1","268":"!ReferenceError|n1","269":"!ReferenceError|n1","270":"!ReferenceError|n1","271":"!ReferenceError|n7","272":"!ReferenceError|n4","273":"!ReferenceError|n1","274":"!ReferenceError|n1","275":"!ReferenceError|n3","276":"!ReferenceError|n1","277":"!ReferenceError|n1","278":"!ReferenceError|n1","279":"!ReferenceError|bfalse","280":"!ReferenceError|n1"};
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
// comma
const early_261 = attempt(use_261);
const v261 = 3;
function use_261(): any { return (v261, 1); }
check(261, [early_261, attempt(use_261)]);
// comma-fn
const early_262 = attempt(use_262);
const v262 = named;
function use_262(): any { return (v262, 1); }
check(262, [early_262, attempt(use_262)]);
// comma-obj
const early_263 = attempt(use_263);
const v263 = { x: 1 };
function use_263(): any { return (v263, 1); }
check(263, [early_263, attempt(use_263)]);
// stmt
const early_264 = attempt(use_264);
const v264 = 3;
function use_264(): any { return (() => { v264; return 1; })(); }
check(264, [early_264, attempt(use_264)]);
// stmt-fn
const early_265 = attempt(use_265);
const v265 = named;
function use_265(): any { return (() => { v265; return 1; })(); }
check(265, [early_265, attempt(use_265)]);
// stmt-obj
const early_266 = attempt(use_266);
const v266 = { x: 1 };
function use_266(): any { return (() => { v266.x; return 1; })(); }
check(266, [early_266, attempt(use_266)]);
// stmt-arr
const early_267 = attempt(use_267);
const v267 = [1, 2];
function use_267(): any { return (() => { v267.length; v267[0]; return 1; })(); }
check(267, [early_267, attempt(use_267)]);
// stmt-unused-let
const early_268 = attempt(use_268);
const v268 = 3;
function use_268(): any { return (() => { const q = v268; return 1; })(); }
check(268, [early_268, attempt(use_268)]);
// stmt-unused-obj
const early_269 = attempt(use_269);
const v269 = { x: 1 };
function use_269(): any { return (() => { const q = v269; return 1; })(); }
check(269, [early_269, attempt(use_269)]);
// stmt-unused-fn
const early_270 = attempt(use_270);
const v270 = named;
function use_270(): any { return (() => { const q = v270; return 1; })(); }
check(270, [early_270, attempt(use_270)]);
// copy-call
const early_271 = attempt(use_271);
const v271 = named;
function use_271(): any { return (() => { const q = v271; return q(3, 4); })(); }
check(271, [early_271, attempt(use_271)]);
// copy-num
const early_272 = attempt(use_272);
const v272 = 3;
function use_272(): any { return (() => { const q = v272; return q + 1; })(); }
check(272, [early_272, attempt(use_272)]);
// lit-arr
const early_273 = attempt(use_273);
const v273 = 3;
function use_273(): any { return [v273].length; }
check(273, [early_273, attempt(use_273)]);
// lit-arr0
const early_274 = attempt(use_274);
const v274 = 3;
function use_274(): any { return [v274, 1][1]; }
check(274, [early_274, attempt(use_274)]);
// lit-obj
const early_275 = attempt(use_275);
const v275 = 3;
function use_275(): any { return ({ a: v275 }).a; }
check(275, [early_275, attempt(use_275)]);
// lit-obj-other
const early_276 = attempt(use_276);
const v276 = 3;
function use_276(): any { return ({ a: v276, b: 1 }).b; }
check(276, [early_276, attempt(use_276)]);
// lit-obj-short-unused
const early_277 = attempt(use_277);
const v277 = 3;
function use_277(): any { return (() => { const q = { a: v277 }; return 1; })(); }
check(277, [early_277, attempt(use_277)]);
// lit-arr-unused
const early_278 = attempt(use_278);
const v278 = 3;
function use_278(): any { return (() => { const q = [v278]; return 1; })(); }
check(278, [early_278, attempt(use_278)]);
// and-false
const early_279 = attempt(use_279);
const v279 = 3;
function use_279(): any { return (v279 && false); }
check(279, [early_279, attempt(use_279)]);
// tern-same
const early_280 = attempt(use_280);
const v280 = 3;
function use_280(): any { return (v280 ? 1 : 1); }
check(280, [early_280, attempt(use_280)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
