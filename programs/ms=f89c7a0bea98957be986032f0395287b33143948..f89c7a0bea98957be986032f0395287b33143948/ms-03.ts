import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"348":"!ReferenceError|n5|!ReferenceError","349":"!ReferenceError|n3|!ReferenceError","350":"!ReferenceError|btrue|!ReferenceError","351":"!ReferenceError|n5|!ReferenceError","352":"!ReferenceError|n5|!ReferenceError","353":"!ReferenceError|n2|!ReferenceError","354":"!ReferenceError|n5|!ReferenceError","355":"!ReferenceError|n3|!ReferenceError","356":"!ReferenceError|n5|!ReferenceError","357":"!ReferenceError|n5|!ReferenceError","358":"!ReferenceError|sfunction|!ReferenceError","359":"!ReferenceError|bfalse|!ReferenceError","360":"!ReferenceError|n5|!ReferenceError","361":"!ReferenceError|btrue|!ReferenceError","362":"!ReferenceError|sfunction|!ReferenceError","363":"!ReferenceError|n1|!ReferenceError","364":"!ReferenceError|n6|!ReferenceError","365":"!ReferenceError|n2|!ReferenceError","366":"!ReferenceError|bfalse|!ReferenceError","367":"!ReferenceError|n1|!ReferenceError"};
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
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v348 = class { x = 5; };
          got.push(show(new (class extends v348 {})().x));
          break;
        default:
          got.push(show(new (class extends v348 {})().x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(348, got);
}
// ce-args
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v349 = class { x: any; constructor(x: any) { this.x = x; } };
          got.push(show(new v349(mark()).x));
          break;
        default:
          got.push(show(new v349(mark()).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(349, got);
}
// ce-value
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v350 = class { x = 5; };
          got.push(show(id(v350) !== null));
          break;
        default:
          got.push(show(id(v350) !== null));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(350, got);
}
// ce-named
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v351 = class Foo { x = 5; };
          got.push(show(new v351().x));
          break;
        default:
          got.push(show(new v351().x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(351, got);
}
// ce-method
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v352 = class { m(): number { return 5; } };
          got.push(show(new v352().m()));
          break;
        default:
          got.push(show(new v352().m()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(352, got);
}
// ce-spread
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v353 = class { x: any; constructor(...a: any[]) { this.x = a.length; } };
          got.push(show(new v353(...pair).x));
          break;
        default:
          got.push(show(new v353(...pair).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(353, got);
}
// cd-new
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          class v354 { x = 5; }
          got.push(show(new v354().x));
          break;
        default:
          got.push(show(new v354().x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(354, got);
}
// cd-new-args
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          class v355 { x: any; constructor(x: any) { this.x = x; } }
          got.push(show(new v355(mark()).x));
          break;
        default:
          got.push(show(new v355(mark()).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(355, got);
}
// cd-static
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          class v356 { static s = 5; }
          got.push(show(v356.s));
          break;
        default:
          got.push(show(v356.s));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(356, got);
}
// cd-static-method
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          class v357 { static m(): number { return 5; } }
          got.push(show(v357.m()));
          break;
        default:
          got.push(show(v357.m()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(357, got);
}
// cd-typeof
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          class v358 { x = 5; }
          got.push(show(typeof v358));
          break;
        default:
          got.push(show(typeof v358));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(358, got);
}
// cd-instanceof
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          class v359 { x = 5; }
          got.push(show(({} as any) instanceof v359));
          break;
        default:
          got.push(show(({} as any) instanceof v359));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(359, got);
}
// cd-extends
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          class v360 { x = 5; }
          got.push(show(new (class extends v360 {})().x));
          break;
        default:
          got.push(show(new (class extends v360 {})().x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(360, got);
}
// cd-value
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          class v361 { x = 5; }
          got.push(show(id(v361) !== null));
          break;
        default:
          got.push(show(id(v361) !== null));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(361, got);
}
// cd-proto
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          class v362 { m(): number { return 5; } }
          got.push(show(typeof v362.prototype.m));
          break;
        default:
          got.push(show(typeof v362.prototype.m));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(362, got);
}
// cd-unused
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          class v363 { x = 5; }
          got.push(show((v363, 1)));
          break;
        default:
          got.push(show((v363, 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(363, got);
}
// cd-static-set
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          class v364 { static s = 5; }
          got.push(show((v364.s = 6)));
          break;
        default:
          got.push(show((v364.s = 6)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(364, got);
}
// cd-spread
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          class v365 { x: any; constructor(...a: any[]) { this.x = a.length; } }
          got.push(show(new v365(...pair).x));
          break;
        default:
          got.push(show(new v365(...pair).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(365, got);
}
// cd-eq
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          class v366 { x = 5; }
          got.push(show((v366 as any) === table));
          break;
        default:
          got.push(show((v366 as any) === table));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(366, got);
}
// k-or
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v367 = "x";
          got.push(show(((rec as any)[v367] ||= 1)));
          break;
        default:
          got.push(show(((rec as any)[v367] ||= 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(367, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
