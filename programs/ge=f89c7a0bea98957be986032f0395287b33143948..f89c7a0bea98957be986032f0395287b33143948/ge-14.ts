import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"261":"!ReferenceError|n1|!ReferenceError","262":"!ReferenceError|n1|!ReferenceError","263":"!ReferenceError|n1|!ReferenceError","264":"!ReferenceError|n1|!ReferenceError","265":"!ReferenceError|n1|!ReferenceError","266":"!ReferenceError|n1|!ReferenceError","267":"!ReferenceError|n1|!ReferenceError","268":"!ReferenceError|n1|!ReferenceError","269":"!ReferenceError|n1|!ReferenceError","270":"!ReferenceError|n1|!ReferenceError","271":"!ReferenceError|n7|!ReferenceError","272":"!ReferenceError|n4|!ReferenceError","273":"!ReferenceError|n1|!ReferenceError","274":"!ReferenceError|n1|!ReferenceError","275":"!ReferenceError|n3|!ReferenceError","276":"!ReferenceError|n1|!ReferenceError","277":"!ReferenceError|n1|!ReferenceError","278":"!ReferenceError|n1|!ReferenceError","279":"!ReferenceError|bfalse|!ReferenceError","280":"!ReferenceError|n1|!ReferenceError"};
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
function* ge_261(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v261 = 3;
      yield (v261, 1);
      return;
    default:
      yield (v261, 1);
  }
}
function gr_261(at: number): any { const g = ge_261(at); g.next(); return g.next().value; }
check(261, [attempt(() => gr_261(1)), attempt(() => gr_261(0)), attempt(() => gr_261(1))]);
// comma-fn
function* ge_262(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v262 = named;
      yield (v262, 1);
      return;
    default:
      yield (v262, 1);
  }
}
function gr_262(at: number): any { const g = ge_262(at); g.next(); return g.next().value; }
check(262, [attempt(() => gr_262(1)), attempt(() => gr_262(0)), attempt(() => gr_262(1))]);
// comma-obj
function* ge_263(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v263 = { x: 1 };
      yield (v263, 1);
      return;
    default:
      yield (v263, 1);
  }
}
function gr_263(at: number): any { const g = ge_263(at); g.next(); return g.next().value; }
check(263, [attempt(() => gr_263(1)), attempt(() => gr_263(0)), attempt(() => gr_263(1))]);
// stmt
function* ge_264(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v264 = 3;
      yield (() => { v264; return 1; })();
      return;
    default:
      yield (() => { v264; return 1; })();
  }
}
function gr_264(at: number): any { const g = ge_264(at); g.next(); return g.next().value; }
check(264, [attempt(() => gr_264(1)), attempt(() => gr_264(0)), attempt(() => gr_264(1))]);
// stmt-fn
function* ge_265(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v265 = named;
      yield (() => { v265; return 1; })();
      return;
    default:
      yield (() => { v265; return 1; })();
  }
}
function gr_265(at: number): any { const g = ge_265(at); g.next(); return g.next().value; }
check(265, [attempt(() => gr_265(1)), attempt(() => gr_265(0)), attempt(() => gr_265(1))]);
// stmt-obj
function* ge_266(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v266 = { x: 1 };
      yield (() => { v266.x; return 1; })();
      return;
    default:
      yield (() => { v266.x; return 1; })();
  }
}
function gr_266(at: number): any { const g = ge_266(at); g.next(); return g.next().value; }
check(266, [attempt(() => gr_266(1)), attempt(() => gr_266(0)), attempt(() => gr_266(1))]);
// stmt-arr
function* ge_267(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v267 = [1, 2];
      yield (() => { v267.length; v267[0]; return 1; })();
      return;
    default:
      yield (() => { v267.length; v267[0]; return 1; })();
  }
}
function gr_267(at: number): any { const g = ge_267(at); g.next(); return g.next().value; }
check(267, [attempt(() => gr_267(1)), attempt(() => gr_267(0)), attempt(() => gr_267(1))]);
// stmt-unused-let
function* ge_268(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v268 = 3;
      yield (() => { const q = v268; return 1; })();
      return;
    default:
      yield (() => { const q = v268; return 1; })();
  }
}
function gr_268(at: number): any { const g = ge_268(at); g.next(); return g.next().value; }
check(268, [attempt(() => gr_268(1)), attempt(() => gr_268(0)), attempt(() => gr_268(1))]);
// stmt-unused-obj
function* ge_269(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v269 = { x: 1 };
      yield (() => { const q = v269; return 1; })();
      return;
    default:
      yield (() => { const q = v269; return 1; })();
  }
}
function gr_269(at: number): any { const g = ge_269(at); g.next(); return g.next().value; }
check(269, [attempt(() => gr_269(1)), attempt(() => gr_269(0)), attempt(() => gr_269(1))]);
// stmt-unused-fn
function* ge_270(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v270 = named;
      yield (() => { const q = v270; return 1; })();
      return;
    default:
      yield (() => { const q = v270; return 1; })();
  }
}
function gr_270(at: number): any { const g = ge_270(at); g.next(); return g.next().value; }
check(270, [attempt(() => gr_270(1)), attempt(() => gr_270(0)), attempt(() => gr_270(1))]);
// copy-call
function* ge_271(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v271 = named;
      yield (() => { const q = v271; return q(3, 4); })();
      return;
    default:
      yield (() => { const q = v271; return q(3, 4); })();
  }
}
function gr_271(at: number): any { const g = ge_271(at); g.next(); return g.next().value; }
check(271, [attempt(() => gr_271(1)), attempt(() => gr_271(0)), attempt(() => gr_271(1))]);
// copy-num
function* ge_272(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v272 = 3;
      yield (() => { const q = v272; return q + 1; })();
      return;
    default:
      yield (() => { const q = v272; return q + 1; })();
  }
}
function gr_272(at: number): any { const g = ge_272(at); g.next(); return g.next().value; }
check(272, [attempt(() => gr_272(1)), attempt(() => gr_272(0)), attempt(() => gr_272(1))]);
// lit-arr
function* ge_273(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v273 = 3;
      yield [v273].length;
      return;
    default:
      yield [v273].length;
  }
}
function gr_273(at: number): any { const g = ge_273(at); g.next(); return g.next().value; }
check(273, [attempt(() => gr_273(1)), attempt(() => gr_273(0)), attempt(() => gr_273(1))]);
// lit-arr0
function* ge_274(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v274 = 3;
      yield [v274, 1][1];
      return;
    default:
      yield [v274, 1][1];
  }
}
function gr_274(at: number): any { const g = ge_274(at); g.next(); return g.next().value; }
check(274, [attempt(() => gr_274(1)), attempt(() => gr_274(0)), attempt(() => gr_274(1))]);
// lit-obj
function* ge_275(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v275 = 3;
      yield ({ a: v275 }).a;
      return;
    default:
      yield ({ a: v275 }).a;
  }
}
function gr_275(at: number): any { const g = ge_275(at); g.next(); return g.next().value; }
check(275, [attempt(() => gr_275(1)), attempt(() => gr_275(0)), attempt(() => gr_275(1))]);
// lit-obj-other
function* ge_276(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v276 = 3;
      yield ({ a: v276, b: 1 }).b;
      return;
    default:
      yield ({ a: v276, b: 1 }).b;
  }
}
function gr_276(at: number): any { const g = ge_276(at); g.next(); return g.next().value; }
check(276, [attempt(() => gr_276(1)), attempt(() => gr_276(0)), attempt(() => gr_276(1))]);
// lit-obj-short-unused
function* ge_277(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v277 = 3;
      yield (() => { const q = { a: v277 }; return 1; })();
      return;
    default:
      yield (() => { const q = { a: v277 }; return 1; })();
  }
}
function gr_277(at: number): any { const g = ge_277(at); g.next(); return g.next().value; }
check(277, [attempt(() => gr_277(1)), attempt(() => gr_277(0)), attempt(() => gr_277(1))]);
// lit-arr-unused
function* ge_278(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v278 = 3;
      yield (() => { const q = [v278]; return 1; })();
      return;
    default:
      yield (() => { const q = [v278]; return 1; })();
  }
}
function gr_278(at: number): any { const g = ge_278(at); g.next(); return g.next().value; }
check(278, [attempt(() => gr_278(1)), attempt(() => gr_278(0)), attempt(() => gr_278(1))]);
// and-false
function* ge_279(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v279 = 3;
      yield (v279 && false);
      return;
    default:
      yield (v279 && false);
  }
}
function gr_279(at: number): any { const g = ge_279(at); g.next(); return g.next().value; }
check(279, [attempt(() => gr_279(1)), attempt(() => gr_279(0)), attempt(() => gr_279(1))]);
// tern-same
function* ge_280(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v280 = 3;
      yield (v280 ? 1 : 1);
      return;
    default:
      yield (v280 ? 1 : 1);
  }
}
function gr_280(at: number): any { const g = ge_280(at); g.next(); return g.next().value; }
check(280, [attempt(() => gr_280(1)), attempt(() => gr_280(0)), attempt(() => gr_280(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
