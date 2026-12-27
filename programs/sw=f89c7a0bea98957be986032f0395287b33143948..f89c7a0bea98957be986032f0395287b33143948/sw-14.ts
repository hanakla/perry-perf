const want: Record<number, string> = {"261":"!ReferenceError|n1|!ReferenceError","262":"!ReferenceError|n1|!ReferenceError","263":"!ReferenceError|n1|!ReferenceError","264":"!ReferenceError|n1|!ReferenceError","265":"!ReferenceError|n1|!ReferenceError","266":"!ReferenceError|n1|!ReferenceError","267":"!ReferenceError|n1|!ReferenceError","268":"!ReferenceError|n1|!ReferenceError","269":"!ReferenceError|n1|!ReferenceError","270":"!ReferenceError|n1|!ReferenceError","271":"!ReferenceError|n7|!ReferenceError","272":"!ReferenceError|n4|!ReferenceError","273":"!ReferenceError|n1|!ReferenceError","274":"!ReferenceError|n1|!ReferenceError","275":"!ReferenceError|n3|!ReferenceError","276":"!ReferenceError|n1|!ReferenceError","277":"!ReferenceError|n1|!ReferenceError","278":"!ReferenceError|n1|!ReferenceError","279":"!ReferenceError|bfalse|!ReferenceError","280":"!ReferenceError|n1|!ReferenceError"};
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
function sw_261(at: number): any {
  switch (at) {
    case 0:
      const v261 = 3;
      return (v261, 1);
    default:
      return (v261, 1);
  }
}
check(261, [attempt(() => sw_261(1)), attempt(() => sw_261(0)), attempt(() => sw_261(1))]);
// comma-fn
function sw_262(at: number): any {
  switch (at) {
    case 0:
      const v262 = named;
      return (v262, 1);
    default:
      return (v262, 1);
  }
}
check(262, [attempt(() => sw_262(1)), attempt(() => sw_262(0)), attempt(() => sw_262(1))]);
// comma-obj
function sw_263(at: number): any {
  switch (at) {
    case 0:
      const v263 = { x: 1 };
      return (v263, 1);
    default:
      return (v263, 1);
  }
}
check(263, [attempt(() => sw_263(1)), attempt(() => sw_263(0)), attempt(() => sw_263(1))]);
// stmt
function sw_264(at: number): any {
  switch (at) {
    case 0:
      const v264 = 3;
      return (() => { v264; return 1; })();
    default:
      return (() => { v264; return 1; })();
  }
}
check(264, [attempt(() => sw_264(1)), attempt(() => sw_264(0)), attempt(() => sw_264(1))]);
// stmt-fn
function sw_265(at: number): any {
  switch (at) {
    case 0:
      const v265 = named;
      return (() => { v265; return 1; })();
    default:
      return (() => { v265; return 1; })();
  }
}
check(265, [attempt(() => sw_265(1)), attempt(() => sw_265(0)), attempt(() => sw_265(1))]);
// stmt-obj
function sw_266(at: number): any {
  switch (at) {
    case 0:
      const v266 = { x: 1 };
      return (() => { v266.x; return 1; })();
    default:
      return (() => { v266.x; return 1; })();
  }
}
check(266, [attempt(() => sw_266(1)), attempt(() => sw_266(0)), attempt(() => sw_266(1))]);
// stmt-arr
function sw_267(at: number): any {
  switch (at) {
    case 0:
      const v267 = [1, 2];
      return (() => { v267.length; v267[0]; return 1; })();
    default:
      return (() => { v267.length; v267[0]; return 1; })();
  }
}
check(267, [attempt(() => sw_267(1)), attempt(() => sw_267(0)), attempt(() => sw_267(1))]);
// stmt-unused-let
function sw_268(at: number): any {
  switch (at) {
    case 0:
      const v268 = 3;
      return (() => { const q = v268; return 1; })();
    default:
      return (() => { const q = v268; return 1; })();
  }
}
check(268, [attempt(() => sw_268(1)), attempt(() => sw_268(0)), attempt(() => sw_268(1))]);
// stmt-unused-obj
function sw_269(at: number): any {
  switch (at) {
    case 0:
      const v269 = { x: 1 };
      return (() => { const q = v269; return 1; })();
    default:
      return (() => { const q = v269; return 1; })();
  }
}
check(269, [attempt(() => sw_269(1)), attempt(() => sw_269(0)), attempt(() => sw_269(1))]);
// stmt-unused-fn
function sw_270(at: number): any {
  switch (at) {
    case 0:
      const v270 = named;
      return (() => { const q = v270; return 1; })();
    default:
      return (() => { const q = v270; return 1; })();
  }
}
check(270, [attempt(() => sw_270(1)), attempt(() => sw_270(0)), attempt(() => sw_270(1))]);
// copy-call
function sw_271(at: number): any {
  switch (at) {
    case 0:
      const v271 = named;
      return (() => { const q = v271; return q(3, 4); })();
    default:
      return (() => { const q = v271; return q(3, 4); })();
  }
}
check(271, [attempt(() => sw_271(1)), attempt(() => sw_271(0)), attempt(() => sw_271(1))]);
// copy-num
function sw_272(at: number): any {
  switch (at) {
    case 0:
      const v272 = 3;
      return (() => { const q = v272; return q + 1; })();
    default:
      return (() => { const q = v272; return q + 1; })();
  }
}
check(272, [attempt(() => sw_272(1)), attempt(() => sw_272(0)), attempt(() => sw_272(1))]);
// lit-arr
function sw_273(at: number): any {
  switch (at) {
    case 0:
      const v273 = 3;
      return [v273].length;
    default:
      return [v273].length;
  }
}
check(273, [attempt(() => sw_273(1)), attempt(() => sw_273(0)), attempt(() => sw_273(1))]);
// lit-arr0
function sw_274(at: number): any {
  switch (at) {
    case 0:
      const v274 = 3;
      return [v274, 1][1];
    default:
      return [v274, 1][1];
  }
}
check(274, [attempt(() => sw_274(1)), attempt(() => sw_274(0)), attempt(() => sw_274(1))]);
// lit-obj
function sw_275(at: number): any {
  switch (at) {
    case 0:
      const v275 = 3;
      return ({ a: v275 }).a;
    default:
      return ({ a: v275 }).a;
  }
}
check(275, [attempt(() => sw_275(1)), attempt(() => sw_275(0)), attempt(() => sw_275(1))]);
// lit-obj-other
function sw_276(at: number): any {
  switch (at) {
    case 0:
      const v276 = 3;
      return ({ a: v276, b: 1 }).b;
    default:
      return ({ a: v276, b: 1 }).b;
  }
}
check(276, [attempt(() => sw_276(1)), attempt(() => sw_276(0)), attempt(() => sw_276(1))]);
// lit-obj-short-unused
function sw_277(at: number): any {
  switch (at) {
    case 0:
      const v277 = 3;
      return (() => { const q = { a: v277 }; return 1; })();
    default:
      return (() => { const q = { a: v277 }; return 1; })();
  }
}
check(277, [attempt(() => sw_277(1)), attempt(() => sw_277(0)), attempt(() => sw_277(1))]);
// lit-arr-unused
function sw_278(at: number): any {
  switch (at) {
    case 0:
      const v278 = 3;
      return (() => { const q = [v278]; return 1; })();
    default:
      return (() => { const q = [v278]; return 1; })();
  }
}
check(278, [attempt(() => sw_278(1)), attempt(() => sw_278(0)), attempt(() => sw_278(1))]);
// and-false
function sw_279(at: number): any {
  switch (at) {
    case 0:
      const v279 = 3;
      return (v279 && false);
    default:
      return (v279 && false);
  }
}
check(279, [attempt(() => sw_279(1)), attempt(() => sw_279(0)), attempt(() => sw_279(1))]);
// tern-same
function sw_280(at: number): any {
  switch (at) {
    case 0:
      const v280 = 3;
      return (v280 ? 1 : 1);
    default:
      return (v280 ? 1 : 1);
  }
}
check(280, [attempt(() => sw_280(1)), attempt(() => sw_280(0)), attempt(() => sw_280(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
