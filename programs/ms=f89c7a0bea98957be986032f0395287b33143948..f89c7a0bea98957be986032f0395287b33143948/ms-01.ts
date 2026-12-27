import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"308":"!ReferenceError|n1|!ReferenceError","309":"!ReferenceError|n1|!ReferenceError","310":"!ReferenceError|sobject|!ReferenceError","311":"!ReferenceError|sobject|!ReferenceError","312":"!ReferenceError|sobject|!ReferenceError","313":"!ReferenceError|n1|!ReferenceError","314":"!ReferenceError|sobject|!ReferenceError","315":"!ReferenceError|sobject|!ReferenceError","316":"!ReferenceError|btrue|!ReferenceError","317":"!ReferenceError|bfalse|!ReferenceError","318":"!ReferenceError|n1|!ReferenceError","319":"!ReferenceError|sobject|!ReferenceError","320":"!ReferenceError|n1|!ReferenceError","321":"!ReferenceError|n1|!ReferenceError","322":"!ReferenceError|n1|!ReferenceError","323":"!ReferenceError|n1|!ReferenceError","324":"!ReferenceError|n3|!ReferenceError","325":"!ReferenceError|n1|!ReferenceError","326":"!ReferenceError|n8|!ReferenceError","327":"!ReferenceError|n4|!ReferenceError"};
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
// o-entries
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v308 = Object.entries;
          got.push(show(v308({ a: 1 }).length));
          break;
        default:
          got.push(show(v308({ a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(308, got);
}
// o-values
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v309 = Object.values;
          got.push(show(v309({ a: 1 }).length));
          break;
        default:
          got.push(show(v309({ a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(309, got);
}
// o-create
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v310 = Object.create;
          got.push(show(typeof v310(null)));
          break;
        default:
          got.push(show(typeof v310(null)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(310, got);
}
// o-proto
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v311 = Object.getPrototypeOf;
          got.push(show(typeof v311({})));
          break;
        default:
          got.push(show(typeof v311({})));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(311, got);
}
// o-setproto
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v312 = Object.setPrototypeOf;
          got.push(show(typeof v312({}, null)));
          break;
        default:
          got.push(show(typeof v312({}, null)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(312, got);
}
// o-names
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v313 = Object.getOwnPropertyNames;
          got.push(show(v313({ a: 1 }).length));
          break;
        default:
          got.push(show(v313({ a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(313, got);
}
// o-desc
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v314 = Object.getOwnPropertyDescriptor;
          got.push(show(typeof v314({ a: 1 }, "a")));
          break;
        default:
          got.push(show(typeof v314({ a: 1 }, "a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(314, got);
}
// o-from
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v315 = Object.fromEntries;
          got.push(show(typeof v315([])));
          break;
        default:
          got.push(show(typeof v315([])));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(315, got);
}
// o-is
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v316 = Object.is;
          got.push(show(v316(1, 1)));
          break;
        default:
          got.push(show(v316(1, 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(316, got);
}
// o-frozen
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v317 = Object.isFrozen;
          got.push(show(v317({})));
          break;
        default:
          got.push(show(v317({})));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(317, got);
}
// o-args
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v318 = Object.keys;
          got.push(show(v318({ a: mark() }).length));
          break;
        default:
          got.push(show(v318({ a: mark() }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(318, got);
}
// o-spread
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v319 = Object.assign;
          got.push(show(typeof v319(...([{}, {}] as [any, any]))));
          break;
        default:
          got.push(show(typeof v319(...([{}, {}] as [any, any]))));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(319, got);
}
// o-alias2
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v320 = aliasKeys;
          got.push(show(v320({ a: 1 }).length));
          break;
        default:
          got.push(show(v320({ a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(320, got);
}
// o-call
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v321 = Object.keys;
          got.push(show(v321.call(null, { a: 1 }).length));
          break;
        default:
          got.push(show(v321.call(null, { a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(321, got);
}
// o-pass
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v322 = Object.keys;
          got.push(show(id(v322)({ a: 1 }).length));
          break;
        default:
          got.push(show(id(v322)({ a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(322, got);
}
// m-min
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v323 = Math.min;
          got.push(show(v323(1, 2)));
          break;
        default:
          got.push(show(v323(1, 2)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(323, got);
}
// m-max3
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v324 = Math.max;
          got.push(show(v324(1, 2, 3)));
          break;
        default:
          got.push(show(v324(1, 2, 3)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(324, got);
}
// m-abs
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v325 = Math.abs;
          got.push(show(v325(-1)));
          break;
        default:
          got.push(show(v325(-1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(325, got);
}
// m-pow
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v326 = Math.pow;
          got.push(show(v326(2, 3)));
          break;
        default:
          got.push(show(v326(2, 3)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(326, got);
}
// m-max-spread
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v327 = Math.max;
          got.push(show(v327(...pair)));
          break;
        default:
          got.push(show(v327(...pair)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(327, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
