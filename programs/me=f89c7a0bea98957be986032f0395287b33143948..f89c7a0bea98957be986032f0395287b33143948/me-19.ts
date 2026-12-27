import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"361":"!ReferenceError|btrue|!ReferenceError","362":"!ReferenceError|sfunction|!ReferenceError","363":"!ReferenceError|n1|!ReferenceError","364":"!ReferenceError|n6|!ReferenceError","365":"!ReferenceError|n2|!ReferenceError","366":"!ReferenceError|bfalse|!ReferenceError","367":"!ReferenceError|n1|!ReferenceError","368":"!ReferenceError|n0|!ReferenceError","369":"!ReferenceError|n1|!ReferenceError","370":"!ReferenceError|n1|!ReferenceError","371":"!ReferenceError|n1|!ReferenceError","372":"!ReferenceError|n4|!ReferenceError","373":"!ReferenceError|n4|!ReferenceError","374":"!ReferenceError|n4|!ReferenceError","375":"!ReferenceError|btrue|!ReferenceError","376":"!ReferenceError|n3/1|!ReferenceError","377":"!ReferenceError|n1|!ReferenceError","378":"!ReferenceError|n1|!ReferenceError","379":"!ReferenceError|n30|!ReferenceError","380":"!ReferenceError|n2.5|!ReferenceError"};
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
// cd-value
class Me_361 {
  run(at: number): any {
    switch (at) {
      case 0:
        class v361 { x = 5; }
        return id(v361) !== null;
      default:
        return id(v361) !== null;
    }
  }
}
const me_361 = new Me_361();
check(361, [attempt(() => me_361.run(1)), attempt(() => me_361.run(0)), attempt(() => me_361.run(1))]);
// cd-proto
class Me_362 {
  run(at: number): any {
    switch (at) {
      case 0:
        class v362 { m(): number { return 5; } }
        return typeof v362.prototype.m;
      default:
        return typeof v362.prototype.m;
    }
  }
}
const me_362 = new Me_362();
check(362, [attempt(() => me_362.run(1)), attempt(() => me_362.run(0)), attempt(() => me_362.run(1))]);
// cd-unused
class Me_363 {
  run(at: number): any {
    switch (at) {
      case 0:
        class v363 { x = 5; }
        return (v363, 1);
      default:
        return (v363, 1);
    }
  }
}
const me_363 = new Me_363();
check(363, [attempt(() => me_363.run(1)), attempt(() => me_363.run(0)), attempt(() => me_363.run(1))]);
// cd-static-set
class Me_364 {
  run(at: number): any {
    switch (at) {
      case 0:
        class v364 { static s = 5; }
        return (v364.s = 6);
      default:
        return (v364.s = 6);
    }
  }
}
const me_364 = new Me_364();
check(364, [attempt(() => me_364.run(1)), attempt(() => me_364.run(0)), attempt(() => me_364.run(1))]);
// cd-spread
class Me_365 {
  run(at: number): any {
    switch (at) {
      case 0:
        class v365 { x: any; constructor(...a: any[]) { this.x = a.length; } }
        return new v365(...pair).x;
      default:
        return new v365(...pair).x;
    }
  }
}
const me_365 = new Me_365();
check(365, [attempt(() => me_365.run(1)), attempt(() => me_365.run(0)), attempt(() => me_365.run(1))]);
// cd-eq
class Me_366 {
  run(at: number): any {
    switch (at) {
      case 0:
        class v366 { x = 5; }
        return (v366 as any) === table;
      default:
        return (v366 as any) === table;
    }
  }
}
const me_366 = new Me_366();
check(366, [attempt(() => me_366.run(1)), attempt(() => me_366.run(0)), attempt(() => me_366.run(1))]);
// k-or
class Me_367 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v367 = "x";
        return ((rec as any)[v367] ||= 1);
      default:
        return ((rec as any)[v367] ||= 1);
    }
  }
}
const me_367 = new Me_367();
check(367, [attempt(() => me_367.run(1)), attempt(() => me_367.run(0)), attempt(() => me_367.run(1))]);
// k-dec
class Me_368 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v368 = "x";
        return --(rec as any)[v368];
      default:
        return --(rec as any)[v368];
    }
  }
}
const me_368 = new Me_368();
check(368, [attempt(() => me_368.run(1)), attempt(() => me_368.run(0)), attempt(() => me_368.run(1))]);
// k-num
class Me_369 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v369 = 7;
        return ((rec as any)[v369] = 1);
      default:
        return ((rec as any)[v369] = 1);
    }
  }
}
const me_369 = new Me_369();
check(369, [attempt(() => me_369.run(1)), attempt(() => me_369.run(0)), attempt(() => me_369.run(1))]);
// k-array
class Me_370 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v370 = "zz";
        return ((scratch as any)[v370] = 1);
      default:
        return ((scratch as any)[v370] = 1);
    }
  }
}
const me_370 = new Me_370();
check(370, [attempt(() => me_370.run(1)), attempt(() => me_370.run(0)), attempt(() => me_370.run(1))]);
// k-stmt
class Me_371 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v371 = "x";
        return (() => { (rec as any)[v371] = 1; return 1; })();
      default:
        return (() => { (rec as any)[v371] = 1; return 1; })();
    }
  }
}
const me_371 = new Me_371();
check(371, [attempt(() => me_371.run(1)), attempt(() => me_371.run(0)), attempt(() => me_371.run(1))]);
// k-this
class Me_372 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v372 = "x";
        return (function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 });
      default:
        return (function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 });
    }
  }
}
const me_372 = new Me_372();
check(372, [attempt(() => me_372.run(1)), attempt(() => me_372.run(0)), attempt(() => me_372.run(1))]);
// k-class
class Me_373 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v373 = "x";
        return new (class { [v373] = 4; })()["x" as never];
      default:
        return new (class { [v373] = 4; })()["x" as never];
    }
  }
}
const me_373 = new Me_373();
check(373, [attempt(() => me_373.run(1)), attempt(() => me_373.run(0)), attempt(() => me_373.run(1))]);
// k-method
class Me_374 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v374 = "x";
        return ({ [v374]() { return 4; } } as any).x();
      default:
        return ({ [v374]() { return 4; } } as any).x();
    }
  }
}
const me_374 = new Me_374();
check(374, [attempt(() => me_374.run(1)), attempt(() => me_374.run(0)), attempt(() => me_374.run(1))]);
// k-reflect-set
class Me_375 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v375 = "x";
        return Reflect.set(rec, v375, 1);
      default:
        return Reflect.set(rec, v375, 1);
    }
  }
}
const me_375 = new Me_375();
check(375, [attempt(() => me_375.run(1)), attempt(() => me_375.run(0)), attempt(() => me_375.run(1))]);
// k-value-order
class Me_376 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v376 = "x";
        return ((rec as any)[v376] = mark());
      default:
        return ((rec as any)[v376] = mark());
    }
  }
}
const me_376 = new Me_376();
check(376, [attempt(() => me_376.run(1)), attempt(() => me_376.run(0)), attempt(() => me_376.run(1))]);
// k-sym
class Me_377 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v377 = Symbol.iterator;
        return ((({} as any)[v377]) = 1);
      default:
        return ((({} as any)[v377]) = 1);
    }
  }
}
const me_377 = new Me_377();
check(377, [attempt(() => me_377.run(1)), attempt(() => me_377.run(0)), attempt(() => me_377.run(1))]);
// k-tpl
class Me_378 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v378 = `x`;
        return ((rec as any)[v378] = 1);
      default:
        return ((rec as any)[v378] = 1);
    }
  }
}
const me_378 = new Me_378();
check(378, [attempt(() => me_378.run(1)), attempt(() => me_378.run(0)), attempt(() => me_378.run(1))]);
// a-sum
class Me_379 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v379 = [10, 20, 30];
        return v379[0] + v379[1];
      default:
        return v379[0] + v379[1];
    }
  }
}
const me_379 = new Me_379();
check(379, [attempt(() => me_379.run(1)), attempt(() => me_379.run(0)), attempt(() => me_379.run(1))]);
// a-float
class Me_380 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v380 = [1.5, 2.5];
        return v380[1];
      default:
        return v380[1];
    }
  }
}
const me_380 = new Me_380();
check(380, [attempt(() => me_380.run(1)), attempt(() => me_380.run(0)), attempt(() => me_380.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
