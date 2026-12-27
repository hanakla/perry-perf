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
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v388 = [10, 20, 30];
          got.push(show((() => { const q = v388[0]; return q; })()));
          break;
        default:
          got.push(show((() => { const q = v388[0]; return q; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(388, got);
}
// a-oob
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v389 = [10, 20, 30];
          got.push(show(v389[5]));
          break;
        default:
          got.push(show(v389[5]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(389, got);
}
// a-one
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v390 = [10];
          got.push(show(v390[0]));
          break;
        default:
          got.push(show(v390[0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(390, got);
}
// a-neg
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v391 = [10, -20];
          got.push(show(v391[1]! * 2));
          break;
        default:
          got.push(show(v391[1]! * 2));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(391, got);
}
// a-in-call
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v392 = [10, 20];
          got.push(show(id(v392[0])));
          break;
        default:
          got.push(show(id(v392[0])));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(392, got);
}
// a-map-var
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v393 = [10, 20, 30];
          got.push(show(pair.map((_, i) => v393[i]).join()));
          break;
        default:
          got.push(show(pair.map((_, i) => v393[i]).join()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(393, got);
}
// a-frozen
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v394 = Object.freeze([10, 20]);
          got.push(show(v394[0]));
          break;
        default:
          got.push(show(v394[0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(394, got);
}
// a-asconst
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v395 = [10, 20] as const;
          got.push(show(v395[0]));
          break;
        default:
          got.push(show(v395[0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(395, got);
}
// a-destruct-param
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v396 = [10, 20];
          got.push(show((([p]: number[]) => p)(v396)));
          break;
        default:
          got.push(show((([p]: number[]) => p)(v396)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(396, got);
}
// c-stmt
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v397 = named;
          got.push(show((() => { v397(3, 4); return 1; })()));
          break;
        default:
          got.push(show((() => { v397(3, 4); return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(397, got);
}
// c-nested
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v398 = named;
          got.push(show(v398(v398(1, 2), 3)));
          break;
        default:
          got.push(show(v398(v398(1, 2), 3)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(398, got);
}
// c-if
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v399 = named;
          got.push(show((() => { if (v399(1, 2)) return 1; return 2; })()));
          break;
        default:
          got.push(show((() => { if (v399(1, 2)) return 1; return 2; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(399, got);
}
// c-arg
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v400 = named;
          got.push(show(id(v400(3, 4))));
          break;
        default:
          got.push(show(id(v400(3, 4))));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(400, got);
}
// c-arrow-in
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v401 = named;
          got.push(show([1].map((x) => v401(x, 1))[0]));
          break;
        default:
          got.push(show([1].map((x) => v401(x, 1))[0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(401, got);
}
// c-noargs
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v402 = counting;
          got.push(show(v402()));
          break;
        default:
          got.push(show(v402()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(402, got);
}
// c-void
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v403 = empty;
          got.push(show(v403(1)));
          break;
        default:
          got.push(show(v403(1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(403, got);
}
// c-let
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          let v404 = named;
          got.push(show(v404(3, 4)));
          break;
        default:
          got.push(show(v404(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(404, got);
}
// c-paramtype
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v405 = typedAdd;
          got.push(show(v405(3, 4)));
          break;
        default:
          got.push(show(v405(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(405, got);
}
// c-typed-bool
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v406 = typedLess;
          got.push(show(v406(3, 4)));
          break;
        default:
          got.push(show(v406(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(406, got);
}
// c-typed-str
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v407 = typedStr;
          got.push(show(v407("a")));
          break;
        default:
          got.push(show(v407("a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(407, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
