import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"388":"!ReferenceError|n10|!ReferenceError","389":"!ReferenceError|uundefined|!ReferenceError","390":"!ReferenceError|n10|!ReferenceError","391":"!ReferenceError|n-40|!ReferenceError","392":"!ReferenceError|n10|!ReferenceError","393":"!ReferenceError|s10,20|!ReferenceError","394":"!ReferenceError|n10|!ReferenceError","395":"!ReferenceError|n10|!ReferenceError","396":"!ReferenceError|n10|!ReferenceError","397":"!ReferenceError|n1|!ReferenceError","398":"!ReferenceError|n6|!ReferenceError","399":"!ReferenceError|n1|!ReferenceError","400":"!ReferenceError|n7|!ReferenceError","401":"!ReferenceError|n2|!ReferenceError","402":"!ReferenceError|n0|!ReferenceError","403":"!ReferenceError|uundefined|!ReferenceError","404":"!ReferenceError|n7|!ReferenceError","405":"!ReferenceError|n7|!ReferenceError","406":"!ReferenceError|btrue|!ReferenceError","407":"!ReferenceError|saz|!ReferenceError"};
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
// a-stmt
function sw_388(at: number): any {
  switch (at) {
    case 0:
      const v388 = [10, 20, 30];
      return (() => { const q = v388[0]; return q; })();
    default:
      return (() => { const q = v388[0]; return q; })();
  }
}
check(388, [attempt(() => sw_388(1)), attempt(() => sw_388(0)), attempt(() => sw_388(1))]);
// a-oob
function sw_389(at: number): any {
  switch (at) {
    case 0:
      const v389 = [10, 20, 30];
      return v389[5];
    default:
      return v389[5];
  }
}
check(389, [attempt(() => sw_389(1)), attempt(() => sw_389(0)), attempt(() => sw_389(1))]);
// a-one
function sw_390(at: number): any {
  switch (at) {
    case 0:
      const v390 = [10];
      return v390[0];
    default:
      return v390[0];
  }
}
check(390, [attempt(() => sw_390(1)), attempt(() => sw_390(0)), attempt(() => sw_390(1))]);
// a-neg
function sw_391(at: number): any {
  switch (at) {
    case 0:
      const v391 = [10, -20];
      return v391[1]! * 2;
    default:
      return v391[1]! * 2;
  }
}
check(391, [attempt(() => sw_391(1)), attempt(() => sw_391(0)), attempt(() => sw_391(1))]);
// a-in-call
function sw_392(at: number): any {
  switch (at) {
    case 0:
      const v392 = [10, 20];
      return id(v392[0]);
    default:
      return id(v392[0]);
  }
}
check(392, [attempt(() => sw_392(1)), attempt(() => sw_392(0)), attempt(() => sw_392(1))]);
// a-map-var
function sw_393(at: number): any {
  switch (at) {
    case 0:
      const v393 = [10, 20, 30];
      return pair.map((_, i) => v393[i]).join();
    default:
      return pair.map((_, i) => v393[i]).join();
  }
}
check(393, [attempt(() => sw_393(1)), attempt(() => sw_393(0)), attempt(() => sw_393(1))]);
// a-frozen
function sw_394(at: number): any {
  switch (at) {
    case 0:
      const v394 = Object.freeze([10, 20]);
      return v394[0];
    default:
      return v394[0];
  }
}
check(394, [attempt(() => sw_394(1)), attempt(() => sw_394(0)), attempt(() => sw_394(1))]);
// a-asconst
function sw_395(at: number): any {
  switch (at) {
    case 0:
      const v395 = [10, 20] as const;
      return v395[0];
    default:
      return v395[0];
  }
}
check(395, [attempt(() => sw_395(1)), attempt(() => sw_395(0)), attempt(() => sw_395(1))]);
// a-destruct-param
function sw_396(at: number): any {
  switch (at) {
    case 0:
      const v396 = [10, 20];
      return (([p]: number[]) => p)(v396);
    default:
      return (([p]: number[]) => p)(v396);
  }
}
check(396, [attempt(() => sw_396(1)), attempt(() => sw_396(0)), attempt(() => sw_396(1))]);
// c-stmt
function sw_397(at: number): any {
  switch (at) {
    case 0:
      const v397 = named;
      return (() => { v397(3, 4); return 1; })();
    default:
      return (() => { v397(3, 4); return 1; })();
  }
}
check(397, [attempt(() => sw_397(1)), attempt(() => sw_397(0)), attempt(() => sw_397(1))]);
// c-nested
function sw_398(at: number): any {
  switch (at) {
    case 0:
      const v398 = named;
      return v398(v398(1, 2), 3);
    default:
      return v398(v398(1, 2), 3);
  }
}
check(398, [attempt(() => sw_398(1)), attempt(() => sw_398(0)), attempt(() => sw_398(1))]);
// c-if
function sw_399(at: number): any {
  switch (at) {
    case 0:
      const v399 = named;
      return (() => { if (v399(1, 2)) return 1; return 2; })();
    default:
      return (() => { if (v399(1, 2)) return 1; return 2; })();
  }
}
check(399, [attempt(() => sw_399(1)), attempt(() => sw_399(0)), attempt(() => sw_399(1))]);
// c-arg
function sw_400(at: number): any {
  switch (at) {
    case 0:
      const v400 = named;
      return id(v400(3, 4));
    default:
      return id(v400(3, 4));
  }
}
check(400, [attempt(() => sw_400(1)), attempt(() => sw_400(0)), attempt(() => sw_400(1))]);
// c-arrow-in
function sw_401(at: number): any {
  switch (at) {
    case 0:
      const v401 = named;
      return [1].map((x) => v401(x, 1))[0];
    default:
      return [1].map((x) => v401(x, 1))[0];
  }
}
check(401, [attempt(() => sw_401(1)), attempt(() => sw_401(0)), attempt(() => sw_401(1))]);
// c-noargs
function sw_402(at: number): any {
  switch (at) {
    case 0:
      const v402 = counting;
      return v402();
    default:
      return v402();
  }
}
check(402, [attempt(() => sw_402(1)), attempt(() => sw_402(0)), attempt(() => sw_402(1))]);
// c-void
function sw_403(at: number): any {
  switch (at) {
    case 0:
      const v403 = empty;
      return v403(1);
    default:
      return v403(1);
  }
}
check(403, [attempt(() => sw_403(1)), attempt(() => sw_403(0)), attempt(() => sw_403(1))]);
// c-let
function sw_404(at: number): any {
  switch (at) {
    case 0:
      let v404 = named;
      return v404(3, 4);
    default:
      return v404(3, 4);
  }
}
check(404, [attempt(() => sw_404(1)), attempt(() => sw_404(0)), attempt(() => sw_404(1))]);
// c-paramtype
function sw_405(at: number): any {
  switch (at) {
    case 0:
      const v405 = typedAdd;
      return v405(3, 4);
    default:
      return v405(3, 4);
  }
}
check(405, [attempt(() => sw_405(1)), attempt(() => sw_405(0)), attempt(() => sw_405(1))]);
// c-typed-bool
function sw_406(at: number): any {
  switch (at) {
    case 0:
      const v406 = typedLess;
      return v406(3, 4);
    default:
      return v406(3, 4);
  }
}
check(406, [attempt(() => sw_406(1)), attempt(() => sw_406(0)), attempt(() => sw_406(1))]);
// c-typed-str
function sw_407(at: number): any {
  switch (at) {
    case 0:
      const v407 = typedStr;
      return v407("a");
    default:
      return v407("a");
  }
}
check(407, [attempt(() => sw_407(1)), attempt(() => sw_407(0)), attempt(() => sw_407(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
