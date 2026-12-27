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
function hf_261(): string[] {
  const early = attempt(use);
  const v261 = 3;
  function use(): any { return (v261, 1); }
  return [early, attempt(use)];
}
check(261, hf_261());
// comma-fn
function hf_262(): string[] {
  const early = attempt(use);
  const v262 = named;
  function use(): any { return (v262, 1); }
  return [early, attempt(use)];
}
check(262, hf_262());
// comma-obj
function hf_263(): string[] {
  const early = attempt(use);
  const v263 = { x: 1 };
  function use(): any { return (v263, 1); }
  return [early, attempt(use)];
}
check(263, hf_263());
// stmt
function hf_264(): string[] {
  const early = attempt(use);
  const v264 = 3;
  function use(): any { return (() => { v264; return 1; })(); }
  return [early, attempt(use)];
}
check(264, hf_264());
// stmt-fn
function hf_265(): string[] {
  const early = attempt(use);
  const v265 = named;
  function use(): any { return (() => { v265; return 1; })(); }
  return [early, attempt(use)];
}
check(265, hf_265());
// stmt-obj
function hf_266(): string[] {
  const early = attempt(use);
  const v266 = { x: 1 };
  function use(): any { return (() => { v266.x; return 1; })(); }
  return [early, attempt(use)];
}
check(266, hf_266());
// stmt-arr
function hf_267(): string[] {
  const early = attempt(use);
  const v267 = [1, 2];
  function use(): any { return (() => { v267.length; v267[0]; return 1; })(); }
  return [early, attempt(use)];
}
check(267, hf_267());
// stmt-unused-let
function hf_268(): string[] {
  const early = attempt(use);
  const v268 = 3;
  function use(): any { return (() => { const q = v268; return 1; })(); }
  return [early, attempt(use)];
}
check(268, hf_268());
// stmt-unused-obj
function hf_269(): string[] {
  const early = attempt(use);
  const v269 = { x: 1 };
  function use(): any { return (() => { const q = v269; return 1; })(); }
  return [early, attempt(use)];
}
check(269, hf_269());
// stmt-unused-fn
function hf_270(): string[] {
  const early = attempt(use);
  const v270 = named;
  function use(): any { return (() => { const q = v270; return 1; })(); }
  return [early, attempt(use)];
}
check(270, hf_270());
// copy-call
function hf_271(): string[] {
  const early = attempt(use);
  const v271 = named;
  function use(): any { return (() => { const q = v271; return q(3, 4); })(); }
  return [early, attempt(use)];
}
check(271, hf_271());
// copy-num
function hf_272(): string[] {
  const early = attempt(use);
  const v272 = 3;
  function use(): any { return (() => { const q = v272; return q + 1; })(); }
  return [early, attempt(use)];
}
check(272, hf_272());
// lit-arr
function hf_273(): string[] {
  const early = attempt(use);
  const v273 = 3;
  function use(): any { return [v273].length; }
  return [early, attempt(use)];
}
check(273, hf_273());
// lit-arr0
function hf_274(): string[] {
  const early = attempt(use);
  const v274 = 3;
  function use(): any { return [v274, 1][1]; }
  return [early, attempt(use)];
}
check(274, hf_274());
// lit-obj
function hf_275(): string[] {
  const early = attempt(use);
  const v275 = 3;
  function use(): any { return ({ a: v275 }).a; }
  return [early, attempt(use)];
}
check(275, hf_275());
// lit-obj-other
function hf_276(): string[] {
  const early = attempt(use);
  const v276 = 3;
  function use(): any { return ({ a: v276, b: 1 }).b; }
  return [early, attempt(use)];
}
check(276, hf_276());
// lit-obj-short-unused
function hf_277(): string[] {
  const early = attempt(use);
  const v277 = 3;
  function use(): any { return (() => { const q = { a: v277 }; return 1; })(); }
  return [early, attempt(use)];
}
check(277, hf_277());
// lit-arr-unused
function hf_278(): string[] {
  const early = attempt(use);
  const v278 = 3;
  function use(): any { return (() => { const q = [v278]; return 1; })(); }
  return [early, attempt(use)];
}
check(278, hf_278());
// and-false
function hf_279(): string[] {
  const early = attempt(use);
  const v279 = 3;
  function use(): any { return (v279 && false); }
  return [early, attempt(use)];
}
check(279, hf_279());
// tern-same
function hf_280(): string[] {
  const early = attempt(use);
  const v280 = 3;
  function use(): any { return (v280 ? 1 : 1); }
  return [early, attempt(use)];
}
check(280, hf_280());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
