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
function cl_261(): string[] {
  const f = (): any => (v261, 1);
  const early = attempt(f);
  const v261 = 3;
  return [early, attempt(f)];
}
check(261, cl_261());
// comma-fn
function cl_262(): string[] {
  const f = (): any => (v262, 1);
  const early = attempt(f);
  const v262 = named;
  return [early, attempt(f)];
}
check(262, cl_262());
// comma-obj
function cl_263(): string[] {
  const f = (): any => (v263, 1);
  const early = attempt(f);
  const v263 = { x: 1 };
  return [early, attempt(f)];
}
check(263, cl_263());
// stmt
function cl_264(): string[] {
  const f = (): any => (() => { v264; return 1; })();
  const early = attempt(f);
  const v264 = 3;
  return [early, attempt(f)];
}
check(264, cl_264());
// stmt-fn
function cl_265(): string[] {
  const f = (): any => (() => { v265; return 1; })();
  const early = attempt(f);
  const v265 = named;
  return [early, attempt(f)];
}
check(265, cl_265());
// stmt-obj
function cl_266(): string[] {
  const f = (): any => (() => { v266.x; return 1; })();
  const early = attempt(f);
  const v266 = { x: 1 };
  return [early, attempt(f)];
}
check(266, cl_266());
// stmt-arr
function cl_267(): string[] {
  const f = (): any => (() => { v267.length; v267[0]; return 1; })();
  const early = attempt(f);
  const v267 = [1, 2];
  return [early, attempt(f)];
}
check(267, cl_267());
// stmt-unused-let
function cl_268(): string[] {
  const f = (): any => (() => { const q = v268; return 1; })();
  const early = attempt(f);
  const v268 = 3;
  return [early, attempt(f)];
}
check(268, cl_268());
// stmt-unused-obj
function cl_269(): string[] {
  const f = (): any => (() => { const q = v269; return 1; })();
  const early = attempt(f);
  const v269 = { x: 1 };
  return [early, attempt(f)];
}
check(269, cl_269());
// stmt-unused-fn
function cl_270(): string[] {
  const f = (): any => (() => { const q = v270; return 1; })();
  const early = attempt(f);
  const v270 = named;
  return [early, attempt(f)];
}
check(270, cl_270());
// copy-call
function cl_271(): string[] {
  const f = (): any => (() => { const q = v271; return q(3, 4); })();
  const early = attempt(f);
  const v271 = named;
  return [early, attempt(f)];
}
check(271, cl_271());
// copy-num
function cl_272(): string[] {
  const f = (): any => (() => { const q = v272; return q + 1; })();
  const early = attempt(f);
  const v272 = 3;
  return [early, attempt(f)];
}
check(272, cl_272());
// lit-arr
function cl_273(): string[] {
  const f = (): any => [v273].length;
  const early = attempt(f);
  const v273 = 3;
  return [early, attempt(f)];
}
check(273, cl_273());
// lit-arr0
function cl_274(): string[] {
  const f = (): any => [v274, 1][1];
  const early = attempt(f);
  const v274 = 3;
  return [early, attempt(f)];
}
check(274, cl_274());
// lit-obj
function cl_275(): string[] {
  const f = (): any => ({ a: v275 }).a;
  const early = attempt(f);
  const v275 = 3;
  return [early, attempt(f)];
}
check(275, cl_275());
// lit-obj-other
function cl_276(): string[] {
  const f = (): any => ({ a: v276, b: 1 }).b;
  const early = attempt(f);
  const v276 = 3;
  return [early, attempt(f)];
}
check(276, cl_276());
// lit-obj-short-unused
function cl_277(): string[] {
  const f = (): any => (() => { const q = { a: v277 }; return 1; })();
  const early = attempt(f);
  const v277 = 3;
  return [early, attempt(f)];
}
check(277, cl_277());
// lit-arr-unused
function cl_278(): string[] {
  const f = (): any => (() => { const q = [v278]; return 1; })();
  const early = attempt(f);
  const v278 = 3;
  return [early, attempt(f)];
}
check(278, cl_278());
// and-false
function cl_279(): string[] {
  const f = (): any => (v279 && false);
  const early = attempt(f);
  const v279 = 3;
  return [early, attempt(f)];
}
check(279, cl_279());
// tern-same
function cl_280(): string[] {
  const f = (): any => (v280 ? 1 : 1);
  const early = attempt(f);
  const v280 = 3;
  return [early, attempt(f)];
}
check(280, cl_280());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
