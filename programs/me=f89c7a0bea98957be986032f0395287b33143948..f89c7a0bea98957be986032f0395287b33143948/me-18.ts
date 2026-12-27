import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"341":"!ReferenceError|btrue|!ReferenceError","342":"!ReferenceError|sa/b|!ReferenceError","343":"!ReferenceError|sb|!ReferenceError","344":"!ReferenceError|n5|!ReferenceError","345":"!ReferenceError|n5|!ReferenceError","346":"!ReferenceError|bfalse|!ReferenceError","347":"!ReferenceError|sfunction|!ReferenceError","348":"!ReferenceError|n5|!ReferenceError","349":"!ReferenceError|n3/1|!ReferenceError","350":"!ReferenceError|btrue|!ReferenceError","351":"!ReferenceError|n5|!ReferenceError","352":"!ReferenceError|n5|!ReferenceError","353":"!ReferenceError|n2|!ReferenceError","354":"!ReferenceError|n5|!ReferenceError","355":"!ReferenceError|n3/1|!ReferenceError","356":"!ReferenceError|n5|!ReferenceError","357":"!ReferenceError|n5|!ReferenceError","358":"!ReferenceError|sfunction|!ReferenceError","359":"!ReferenceError|bfalse|!ReferenceError","360":"!ReferenceError|n5|!ReferenceError"};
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
// n-fs
class Me_341 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v341 = fs;
        return v341.existsSync("/");
      default:
        return v341.existsSync("/");
    }
  }
}
const me_341 = new Me_341();
check(341, [attempt(() => me_341.run(1)), attempt(() => me_341.run(0)), attempt(() => me_341.run(1))]);
// n-join
class Me_342 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v342 = path.join;
        return v342("a", "b");
      default:
        return v342("a", "b");
    }
  }
}
const me_342 = new Me_342();
check(342, [attempt(() => me_342.run(1)), attempt(() => me_342.run(0)), attempt(() => me_342.run(1))]);
// n-path
class Me_343 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v343 = path;
        return v343.basename("/a/b");
      default:
        return v343.basename("/a/b");
    }
  }
}
const me_343 = new Me_343();
check(343, [attempt(() => me_343.run(1)), attempt(() => me_343.run(0)), attempt(() => me_343.run(1))]);
// ce-static
class Me_344 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v344 = class { static s = 5; };
        return v344.s;
      default:
        return v344.s;
    }
  }
}
const me_344 = new Me_344();
check(344, [attempt(() => me_344.run(1)), attempt(() => me_344.run(0)), attempt(() => me_344.run(1))]);
// ce-static-method
class Me_345 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v345 = class { static m(): number { return 5; } };
        return v345.m();
      default:
        return v345.m();
    }
  }
}
const me_345 = new Me_345();
check(345, [attempt(() => me_345.run(1)), attempt(() => me_345.run(0)), attempt(() => me_345.run(1))]);
// ce-instanceof
class Me_346 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v346 = class { x = 5; };
        return ({} as any) instanceof v346;
      default:
        return ({} as any) instanceof v346;
    }
  }
}
const me_346 = new Me_346();
check(346, [attempt(() => me_346.run(1)), attempt(() => me_346.run(0)), attempt(() => me_346.run(1))]);
// ce-typeof
class Me_347 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v347 = class { x = 5; };
        return typeof v347;
      default:
        return typeof v347;
    }
  }
}
const me_347 = new Me_347();
check(347, [attempt(() => me_347.run(1)), attempt(() => me_347.run(0)), attempt(() => me_347.run(1))]);
// ce-extends
class Me_348 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v348 = class { x = 5; };
        return new (class extends v348 {})().x;
      default:
        return new (class extends v348 {})().x;
    }
  }
}
const me_348 = new Me_348();
check(348, [attempt(() => me_348.run(1)), attempt(() => me_348.run(0)), attempt(() => me_348.run(1))]);
// ce-args
class Me_349 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v349 = class { x: any; constructor(x: any) { this.x = x; } };
        return new v349(mark()).x;
      default:
        return new v349(mark()).x;
    }
  }
}
const me_349 = new Me_349();
check(349, [attempt(() => me_349.run(1)), attempt(() => me_349.run(0)), attempt(() => me_349.run(1))]);
// ce-value
class Me_350 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v350 = class { x = 5; };
        return id(v350) !== null;
      default:
        return id(v350) !== null;
    }
  }
}
const me_350 = new Me_350();
check(350, [attempt(() => me_350.run(1)), attempt(() => me_350.run(0)), attempt(() => me_350.run(1))]);
// ce-named
class Me_351 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v351 = class Foo { x = 5; };
        return new v351().x;
      default:
        return new v351().x;
    }
  }
}
const me_351 = new Me_351();
check(351, [attempt(() => me_351.run(1)), attempt(() => me_351.run(0)), attempt(() => me_351.run(1))]);
// ce-method
class Me_352 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v352 = class { m(): number { return 5; } };
        return new v352().m();
      default:
        return new v352().m();
    }
  }
}
const me_352 = new Me_352();
check(352, [attempt(() => me_352.run(1)), attempt(() => me_352.run(0)), attempt(() => me_352.run(1))]);
// ce-spread
class Me_353 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v353 = class { x: any; constructor(...a: any[]) { this.x = a.length; } };
        return new v353(...pair).x;
      default:
        return new v353(...pair).x;
    }
  }
}
const me_353 = new Me_353();
check(353, [attempt(() => me_353.run(1)), attempt(() => me_353.run(0)), attempt(() => me_353.run(1))]);
// cd-new
class Me_354 {
  run(at: number): any {
    switch (at) {
      case 0:
        class v354 { x = 5; }
        return new v354().x;
      default:
        return new v354().x;
    }
  }
}
const me_354 = new Me_354();
check(354, [attempt(() => me_354.run(1)), attempt(() => me_354.run(0)), attempt(() => me_354.run(1))]);
// cd-new-args
class Me_355 {
  run(at: number): any {
    switch (at) {
      case 0:
        class v355 { x: any; constructor(x: any) { this.x = x; } }
        return new v355(mark()).x;
      default:
        return new v355(mark()).x;
    }
  }
}
const me_355 = new Me_355();
check(355, [attempt(() => me_355.run(1)), attempt(() => me_355.run(0)), attempt(() => me_355.run(1))]);
// cd-static
class Me_356 {
  run(at: number): any {
    switch (at) {
      case 0:
        class v356 { static s = 5; }
        return v356.s;
      default:
        return v356.s;
    }
  }
}
const me_356 = new Me_356();
check(356, [attempt(() => me_356.run(1)), attempt(() => me_356.run(0)), attempt(() => me_356.run(1))]);
// cd-static-method
class Me_357 {
  run(at: number): any {
    switch (at) {
      case 0:
        class v357 { static m(): number { return 5; } }
        return v357.m();
      default:
        return v357.m();
    }
  }
}
const me_357 = new Me_357();
check(357, [attempt(() => me_357.run(1)), attempt(() => me_357.run(0)), attempt(() => me_357.run(1))]);
// cd-typeof
class Me_358 {
  run(at: number): any {
    switch (at) {
      case 0:
        class v358 { x = 5; }
        return typeof v358;
      default:
        return typeof v358;
    }
  }
}
const me_358 = new Me_358();
check(358, [attempt(() => me_358.run(1)), attempt(() => me_358.run(0)), attempt(() => me_358.run(1))]);
// cd-instanceof
class Me_359 {
  run(at: number): any {
    switch (at) {
      case 0:
        class v359 { x = 5; }
        return ({} as any) instanceof v359;
      default:
        return ({} as any) instanceof v359;
    }
  }
}
const me_359 = new Me_359();
check(359, [attempt(() => me_359.run(1)), attempt(() => me_359.run(0)), attempt(() => me_359.run(1))]);
// cd-extends
class Me_360 {
  run(at: number): any {
    switch (at) {
      case 0:
        class v360 { x = 5; }
        return new (class extends v360 {})().x;
      default:
        return new (class extends v360 {})().x;
    }
  }
}
const me_360 = new Me_360();
check(360, [attempt(() => me_360.run(1)), attempt(() => me_360.run(0)), attempt(() => me_360.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
