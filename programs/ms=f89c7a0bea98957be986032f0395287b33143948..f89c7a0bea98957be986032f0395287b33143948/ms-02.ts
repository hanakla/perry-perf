import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"328":"!ReferenceError|sobject|!ReferenceError","329":"!ReferenceError|sobject|!ReferenceError","330":"!ReferenceError|sobject|!ReferenceError","331":"!ReferenceError|s1|!ReferenceError","332":"!ReferenceError|s/c|!ReferenceError","333":"!ReferenceError|s1|!ReferenceError","334":"!ReferenceError|n2|!ReferenceError","335":"!ReferenceError|sA|!ReferenceError","336":"!ReferenceError|n2|!ReferenceError","337":"!ReferenceError|sobject|!ReferenceError","338":"!ReferenceError|btrue|!ReferenceError","339":"!ReferenceError|sx|!ReferenceError","340":"!ReferenceError|btrue|!ReferenceError","341":"!ReferenceError|btrue|!ReferenceError","342":"!ReferenceError|sa/b|!ReferenceError","343":"!ReferenceError|sb|!ReferenceError","344":"!ReferenceError|n5|!ReferenceError","345":"!ReferenceError|n5|!ReferenceError","346":"!ReferenceError|bfalse|!ReferenceError","347":"!ReferenceError|sfunction|!ReferenceError"};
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
// w-headers
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v328 = globalThis.Headers;
          got.push(show(typeof new v328()));
          break;
        default:
          got.push(show(typeof new v328()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(328, got);
}
// w-request
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v329 = globalThis.Request;
          got.push(show(typeof new v329("http://a.b/")));
          break;
        default:
          got.push(show(typeof new v329("http://a.b/")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(329, got);
}
// w-response
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v330 = globalThis.Response;
          got.push(show(typeof new v330("x")));
          break;
        default:
          got.push(show(typeof new v330("x")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(330, got);
}
// w-usp
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v331 = URLSearchParams;
          got.push(show(new v331("a=1").get("a")));
          break;
        default:
          got.push(show(new v331("a=1").get("a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(331, got);
}
// w-url
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v332 = URL;
          got.push(show(new v332("http://a.b/c").pathname));
          break;
        default:
          got.push(show(new v332("http://a.b/c").pathname));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(332, got);
}
// w-gusp
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v333 = globalThis.URLSearchParams;
          got.push(show(new v333("a=1").get("a")));
          break;
        default:
          got.push(show(new v333("a=1").get("a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(333, got);
}
// w-enc
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v334 = globalThis.TextEncoder;
          got.push(show(new v334().encode("ab").length));
          break;
        default:
          got.push(show(new v334().encode("ab").length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(334, got);
}
// w-dec
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v335 = globalThis.TextDecoder;
          got.push(show(new v335().decode(new Uint8Array([65]))));
          break;
        default:
          got.push(show(new v335().decode(new Uint8Array([65]))));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(335, got);
}
// w-blob
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v336 = globalThis.Blob;
          got.push(show(new v336(["ab"]).size));
          break;
        default:
          got.push(show(new v336(["ab"]).size));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(336, got);
}
// w-json
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v337 = Response.json;
          got.push(show(typeof v337({})));
          break;
        default:
          got.push(show(typeof v337({})));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(337, got);
}
// w-url-static
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v338 = URL;
          got.push(show(v338.canParse("http://a.b")));
          break;
        default:
          got.push(show(v338.canParse("http://a.b")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(338, got);
}
// w-event
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v339 = Event;
          got.push(show(new v339("x").type));
          break;
        default:
          got.push(show(new v339("x").type));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(339, got);
}
// n-exists
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v340 = fs.existsSync;
          got.push(show(v340("/")));
          break;
        default:
          got.push(show(v340("/")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(340, got);
}
// n-fs
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v341 = fs;
          got.push(show(v341.existsSync("/")));
          break;
        default:
          got.push(show(v341.existsSync("/")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(341, got);
}
// n-join
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v342 = path.join;
          got.push(show(v342("a", "b")));
          break;
        default:
          got.push(show(v342("a", "b")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(342, got);
}
// n-path
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v343 = path;
          got.push(show(v343.basename("/a/b")));
          break;
        default:
          got.push(show(v343.basename("/a/b")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(343, got);
}
// ce-static
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v344 = class { static s = 5; };
          got.push(show(v344.s));
          break;
        default:
          got.push(show(v344.s));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(344, got);
}
// ce-static-method
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v345 = class { static m(): number { return 5; } };
          got.push(show(v345.m()));
          break;
        default:
          got.push(show(v345.m()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(345, got);
}
// ce-instanceof
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v346 = class { x = 5; };
          got.push(show(({} as any) instanceof v346));
          break;
        default:
          got.push(show(({} as any) instanceof v346));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(346, got);
}
// ce-typeof
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v347 = class { x = 5; };
          got.push(show(typeof v347));
          break;
        default:
          got.push(show(typeof v347));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(347, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
