import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"321":"!ReferenceError|n1|!ReferenceError","322":"!ReferenceError|n1|!ReferenceError","323":"!ReferenceError|n1|!ReferenceError","324":"!ReferenceError|n3|!ReferenceError","325":"!ReferenceError|n1|!ReferenceError","326":"!ReferenceError|n8|!ReferenceError","327":"!ReferenceError|n4|!ReferenceError","328":"!ReferenceError|sobject|!ReferenceError","329":"!ReferenceError|sobject|!ReferenceError","330":"!ReferenceError|sobject|!ReferenceError","331":"!ReferenceError|s1|!ReferenceError","332":"!ReferenceError|s/c|!ReferenceError","333":"!ReferenceError|s1|!ReferenceError","334":"!ReferenceError|n2|!ReferenceError","335":"!ReferenceError|sA|!ReferenceError","336":"!ReferenceError|n2|!ReferenceError","337":"!ReferenceError|sobject|!ReferenceError","338":"!ReferenceError|btrue|!ReferenceError","339":"!ReferenceError|sx|!ReferenceError","340":"!ReferenceError|btrue|!ReferenceError"};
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
// o-call
class Me_321 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v321 = Object.keys;
        return v321.call(null, { a: 1 }).length;
      default:
        return v321.call(null, { a: 1 }).length;
    }
  }
}
const me_321 = new Me_321();
check(321, [attempt(() => me_321.run(1)), attempt(() => me_321.run(0)), attempt(() => me_321.run(1))]);
// o-pass
class Me_322 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v322 = Object.keys;
        return id(v322)({ a: 1 }).length;
      default:
        return id(v322)({ a: 1 }).length;
    }
  }
}
const me_322 = new Me_322();
check(322, [attempt(() => me_322.run(1)), attempt(() => me_322.run(0)), attempt(() => me_322.run(1))]);
// m-min
class Me_323 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v323 = Math.min;
        return v323(1, 2);
      default:
        return v323(1, 2);
    }
  }
}
const me_323 = new Me_323();
check(323, [attempt(() => me_323.run(1)), attempt(() => me_323.run(0)), attempt(() => me_323.run(1))]);
// m-max3
class Me_324 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v324 = Math.max;
        return v324(1, 2, 3);
      default:
        return v324(1, 2, 3);
    }
  }
}
const me_324 = new Me_324();
check(324, [attempt(() => me_324.run(1)), attempt(() => me_324.run(0)), attempt(() => me_324.run(1))]);
// m-abs
class Me_325 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v325 = Math.abs;
        return v325(-1);
      default:
        return v325(-1);
    }
  }
}
const me_325 = new Me_325();
check(325, [attempt(() => me_325.run(1)), attempt(() => me_325.run(0)), attempt(() => me_325.run(1))]);
// m-pow
class Me_326 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v326 = Math.pow;
        return v326(2, 3);
      default:
        return v326(2, 3);
    }
  }
}
const me_326 = new Me_326();
check(326, [attempt(() => me_326.run(1)), attempt(() => me_326.run(0)), attempt(() => me_326.run(1))]);
// m-max-spread
class Me_327 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v327 = Math.max;
        return v327(...pair);
      default:
        return v327(...pair);
    }
  }
}
const me_327 = new Me_327();
check(327, [attempt(() => me_327.run(1)), attempt(() => me_327.run(0)), attempt(() => me_327.run(1))]);
// w-headers
class Me_328 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v328 = globalThis.Headers;
        return typeof new v328();
      default:
        return typeof new v328();
    }
  }
}
const me_328 = new Me_328();
check(328, [attempt(() => me_328.run(1)), attempt(() => me_328.run(0)), attempt(() => me_328.run(1))]);
// w-request
class Me_329 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v329 = globalThis.Request;
        return typeof new v329("http://a.b/");
      default:
        return typeof new v329("http://a.b/");
    }
  }
}
const me_329 = new Me_329();
check(329, [attempt(() => me_329.run(1)), attempt(() => me_329.run(0)), attempt(() => me_329.run(1))]);
// w-response
class Me_330 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v330 = globalThis.Response;
        return typeof new v330("x");
      default:
        return typeof new v330("x");
    }
  }
}
const me_330 = new Me_330();
check(330, [attempt(() => me_330.run(1)), attempt(() => me_330.run(0)), attempt(() => me_330.run(1))]);
// w-usp
class Me_331 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v331 = URLSearchParams;
        return new v331("a=1").get("a");
      default:
        return new v331("a=1").get("a");
    }
  }
}
const me_331 = new Me_331();
check(331, [attempt(() => me_331.run(1)), attempt(() => me_331.run(0)), attempt(() => me_331.run(1))]);
// w-url
class Me_332 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v332 = URL;
        return new v332("http://a.b/c").pathname;
      default:
        return new v332("http://a.b/c").pathname;
    }
  }
}
const me_332 = new Me_332();
check(332, [attempt(() => me_332.run(1)), attempt(() => me_332.run(0)), attempt(() => me_332.run(1))]);
// w-gusp
class Me_333 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v333 = globalThis.URLSearchParams;
        return new v333("a=1").get("a");
      default:
        return new v333("a=1").get("a");
    }
  }
}
const me_333 = new Me_333();
check(333, [attempt(() => me_333.run(1)), attempt(() => me_333.run(0)), attempt(() => me_333.run(1))]);
// w-enc
class Me_334 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v334 = globalThis.TextEncoder;
        return new v334().encode("ab").length;
      default:
        return new v334().encode("ab").length;
    }
  }
}
const me_334 = new Me_334();
check(334, [attempt(() => me_334.run(1)), attempt(() => me_334.run(0)), attempt(() => me_334.run(1))]);
// w-dec
class Me_335 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v335 = globalThis.TextDecoder;
        return new v335().decode(new Uint8Array([65]));
      default:
        return new v335().decode(new Uint8Array([65]));
    }
  }
}
const me_335 = new Me_335();
check(335, [attempt(() => me_335.run(1)), attempt(() => me_335.run(0)), attempt(() => me_335.run(1))]);
// w-blob
class Me_336 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v336 = globalThis.Blob;
        return new v336(["ab"]).size;
      default:
        return new v336(["ab"]).size;
    }
  }
}
const me_336 = new Me_336();
check(336, [attempt(() => me_336.run(1)), attempt(() => me_336.run(0)), attempt(() => me_336.run(1))]);
// w-json
class Me_337 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v337 = Response.json;
        return typeof v337({});
      default:
        return typeof v337({});
    }
  }
}
const me_337 = new Me_337();
check(337, [attempt(() => me_337.run(1)), attempt(() => me_337.run(0)), attempt(() => me_337.run(1))]);
// w-url-static
class Me_338 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v338 = URL;
        return v338.canParse("http://a.b");
      default:
        return v338.canParse("http://a.b");
    }
  }
}
const me_338 = new Me_338();
check(338, [attempt(() => me_338.run(1)), attempt(() => me_338.run(0)), attempt(() => me_338.run(1))]);
// w-event
class Me_339 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v339 = Event;
        return new v339("x").type;
      default:
        return new v339("x").type;
    }
  }
}
const me_339 = new Me_339();
check(339, [attempt(() => me_339.run(1)), attempt(() => me_339.run(0)), attempt(() => me_339.run(1))]);
// n-exists
class Me_340 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v340 = fs.existsSync;
        return v340("/");
      default:
        return v340("/");
    }
  }
}
const me_340 = new Me_340();
check(340, [attempt(() => me_340.run(1)), attempt(() => me_340.run(0)), attempt(() => me_340.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
