import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"348":"!ReferenceError|n5|!ReferenceError|n5","349":"!ReferenceError|n3/1|!ReferenceError|n3/1","350":"!ReferenceError|btrue|!ReferenceError|btrue","351":"!ReferenceError|n5|!ReferenceError|n5","352":"!ReferenceError|n5|!ReferenceError|n5","353":"!ReferenceError|n2|!ReferenceError|n2","354":"!ReferenceError|n5|!ReferenceError|n5","355":"!ReferenceError|n3/1|!ReferenceError|n3/1","356":"!ReferenceError|n5|!ReferenceError|n5","357":"!ReferenceError|n5|!ReferenceError|n5","358":"!ReferenceError|sfunction|!ReferenceError|sfunction","359":"!ReferenceError|bfalse|!ReferenceError|bfalse","360":"!ReferenceError|n5|!ReferenceError|n5","361":"!ReferenceError|btrue|!ReferenceError|btrue","362":"!ReferenceError|sfunction|!ReferenceError|sfunction","363":"!ReferenceError|n1|!ReferenceError|n1","364":"!ReferenceError|n6|!ReferenceError|n6","365":"!ReferenceError|n2|!ReferenceError|n2","366":"!ReferenceError|bfalse|!ReferenceError|bfalse","367":"!ReferenceError|n1|!ReferenceError|n1"};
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
// ce-extends
function lc_348(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new (class extends v348 {})().x;
    got.push(attempt(f));
    const v348 = class { x = 5; };
    got.push(attempt(f));
  }
  return got;
}
check(348, lc_348());
// ce-args
function lc_349(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v349(mark()).x;
    got.push(attempt(f));
    const v349 = class { x: any; constructor(x: any) { this.x = x; } };
    got.push(attempt(f));
  }
  return got;
}
check(349, lc_349());
// ce-value
function lc_350(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => id(v350) !== null;
    got.push(attempt(f));
    const v350 = class { x = 5; };
    got.push(attempt(f));
  }
  return got;
}
check(350, lc_350());
// ce-named
function lc_351(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v351().x;
    got.push(attempt(f));
    const v351 = class Foo { x = 5; };
    got.push(attempt(f));
  }
  return got;
}
check(351, lc_351());
// ce-method
function lc_352(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v352().m();
    got.push(attempt(f));
    const v352 = class { m(): number { return 5; } };
    got.push(attempt(f));
  }
  return got;
}
check(352, lc_352());
// ce-spread
function lc_353(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v353(...pair).x;
    got.push(attempt(f));
    const v353 = class { x: any; constructor(...a: any[]) { this.x = a.length; } };
    got.push(attempt(f));
  }
  return got;
}
check(353, lc_353());
// cd-new
function lc_354(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v354().x;
    got.push(attempt(f));
    class v354 { x = 5; }
    got.push(attempt(f));
  }
  return got;
}
check(354, lc_354());
// cd-new-args
function lc_355(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v355(mark()).x;
    got.push(attempt(f));
    class v355 { x: any; constructor(x: any) { this.x = x; } }
    got.push(attempt(f));
  }
  return got;
}
check(355, lc_355());
// cd-static
function lc_356(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v356.s;
    got.push(attempt(f));
    class v356 { static s = 5; }
    got.push(attempt(f));
  }
  return got;
}
check(356, lc_356());
// cd-static-method
function lc_357(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v357.m();
    got.push(attempt(f));
    class v357 { static m(): number { return 5; } }
    got.push(attempt(f));
  }
  return got;
}
check(357, lc_357());
// cd-typeof
function lc_358(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v358;
    got.push(attempt(f));
    class v358 { x = 5; }
    got.push(attempt(f));
  }
  return got;
}
check(358, lc_358());
// cd-instanceof
function lc_359(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ({} as any) instanceof v359;
    got.push(attempt(f));
    class v359 { x = 5; }
    got.push(attempt(f));
  }
  return got;
}
check(359, lc_359());
// cd-extends
function lc_360(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new (class extends v360 {})().x;
    got.push(attempt(f));
    class v360 { x = 5; }
    got.push(attempt(f));
  }
  return got;
}
check(360, lc_360());
// cd-value
function lc_361(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => id(v361) !== null;
    got.push(attempt(f));
    class v361 { x = 5; }
    got.push(attempt(f));
  }
  return got;
}
check(361, lc_361());
// cd-proto
function lc_362(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v362.prototype.m;
    got.push(attempt(f));
    class v362 { m(): number { return 5; } }
    got.push(attempt(f));
  }
  return got;
}
check(362, lc_362());
// cd-unused
function lc_363(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v363, 1);
    got.push(attempt(f));
    class v363 { x = 5; }
    got.push(attempt(f));
  }
  return got;
}
check(363, lc_363());
// cd-static-set
function lc_364(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v364.s = 6);
    got.push(attempt(f));
    class v364 { static s = 5; }
    got.push(attempt(f));
  }
  return got;
}
check(364, lc_364());
// cd-spread
function lc_365(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v365(...pair).x;
    got.push(attempt(f));
    class v365 { x: any; constructor(...a: any[]) { this.x = a.length; } }
    got.push(attempt(f));
  }
  return got;
}
check(365, lc_365());
// cd-eq
function lc_366(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v366 as any) === table;
    got.push(attempt(f));
    class v366 { x = 5; }
    got.push(attempt(f));
  }
  return got;
}
check(366, lc_366());
// k-or
function lc_367(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ((rec as any)[v367] ||= 1);
    got.push(attempt(f));
    const v367 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(367, lc_367());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
