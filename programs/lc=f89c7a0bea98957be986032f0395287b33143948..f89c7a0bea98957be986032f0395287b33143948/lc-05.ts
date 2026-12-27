import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"388":"!ReferenceError|n10|!ReferenceError|n10","389":"!ReferenceError|uundefined|!ReferenceError|uundefined","390":"!ReferenceError|n10|!ReferenceError|n10","391":"!ReferenceError|n-40|!ReferenceError|n-40","392":"!ReferenceError|n10|!ReferenceError|n10","393":"!ReferenceError|s10,20|!ReferenceError|s10,20","394":"!ReferenceError|n10|!ReferenceError|n10","395":"!ReferenceError|n10|!ReferenceError|n10","396":"!ReferenceError|n10|!ReferenceError|n10","397":"!ReferenceError|n1|!ReferenceError|n1","398":"!ReferenceError|n6|!ReferenceError|n6","399":"!ReferenceError|n1|!ReferenceError|n1","400":"!ReferenceError|n7|!ReferenceError|n7","401":"!ReferenceError|n2|!ReferenceError|n2","402":"!ReferenceError|n0|!ReferenceError|n0","403":"!ReferenceError|uundefined|!ReferenceError|uundefined","404":"!ReferenceError|n7|!ReferenceError|n7","405":"!ReferenceError|n7|!ReferenceError|n7","406":"!ReferenceError|btrue|!ReferenceError|btrue","407":"!ReferenceError|saz|!ReferenceError|saz"};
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
function lc_388(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { const q = v388[0]; return q; })();
    got.push(attempt(f));
    const v388 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(388, lc_388());
// a-oob
function lc_389(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v389[5];
    got.push(attempt(f));
    const v389 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(389, lc_389());
// a-one
function lc_390(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v390[0];
    got.push(attempt(f));
    const v390 = [10];
    got.push(attempt(f));
  }
  return got;
}
check(390, lc_390());
// a-neg
function lc_391(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v391[1]! * 2;
    got.push(attempt(f));
    const v391 = [10, -20];
    got.push(attempt(f));
  }
  return got;
}
check(391, lc_391());
// a-in-call
function lc_392(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => id(v392[0]);
    got.push(attempt(f));
    const v392 = [10, 20];
    got.push(attempt(f));
  }
  return got;
}
check(392, lc_392());
// a-map-var
function lc_393(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => pair.map((_, i) => v393[i]).join();
    got.push(attempt(f));
    const v393 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(393, lc_393());
// a-frozen
function lc_394(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v394[0];
    got.push(attempt(f));
    const v394 = Object.freeze([10, 20]);
    got.push(attempt(f));
  }
  return got;
}
check(394, lc_394());
// a-asconst
function lc_395(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v395[0];
    got.push(attempt(f));
    const v395 = [10, 20] as const;
    got.push(attempt(f));
  }
  return got;
}
check(395, lc_395());
// a-destruct-param
function lc_396(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (([p]: number[]) => p)(v396);
    got.push(attempt(f));
    const v396 = [10, 20];
    got.push(attempt(f));
  }
  return got;
}
check(396, lc_396());
// c-stmt
function lc_397(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { v397(3, 4); return 1; })();
    got.push(attempt(f));
    const v397 = named;
    got.push(attempt(f));
  }
  return got;
}
check(397, lc_397());
// c-nested
function lc_398(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v398(v398(1, 2), 3);
    got.push(attempt(f));
    const v398 = named;
    got.push(attempt(f));
  }
  return got;
}
check(398, lc_398());
// c-if
function lc_399(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { if (v399(1, 2)) return 1; return 2; })();
    got.push(attempt(f));
    const v399 = named;
    got.push(attempt(f));
  }
  return got;
}
check(399, lc_399());
// c-arg
function lc_400(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => id(v400(3, 4));
    got.push(attempt(f));
    const v400 = named;
    got.push(attempt(f));
  }
  return got;
}
check(400, lc_400());
// c-arrow-in
function lc_401(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => [1].map((x) => v401(x, 1))[0];
    got.push(attempt(f));
    const v401 = named;
    got.push(attempt(f));
  }
  return got;
}
check(401, lc_401());
// c-noargs
function lc_402(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v402();
    got.push(attempt(f));
    const v402 = counting;
    got.push(attempt(f));
  }
  return got;
}
check(402, lc_402());
// c-void
function lc_403(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v403(1);
    got.push(attempt(f));
    const v403 = empty;
    got.push(attempt(f));
  }
  return got;
}
check(403, lc_403());
// c-let
function lc_404(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v404(3, 4);
    got.push(attempt(f));
    let v404 = named;
    got.push(attempt(f));
  }
  return got;
}
check(404, lc_404());
// c-paramtype
function lc_405(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v405(3, 4);
    got.push(attempt(f));
    const v405 = typedAdd;
    got.push(attempt(f));
  }
  return got;
}
check(405, lc_405());
// c-typed-bool
function lc_406(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v406(3, 4);
    got.push(attempt(f));
    const v406 = typedLess;
    got.push(attempt(f));
  }
  return got;
}
check(406, lc_406());
// c-typed-str
function lc_407(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v407("a");
    got.push(attempt(f));
    const v407 = typedStr;
    got.push(attempt(f));
  }
  return got;
}
check(407, lc_407());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
