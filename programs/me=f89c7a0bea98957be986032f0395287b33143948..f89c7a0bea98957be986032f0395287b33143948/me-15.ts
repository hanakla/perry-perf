import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"281":"!ReferenceError|n3|!ReferenceError","282":"!ReferenceError|n1|!ReferenceError","283":"!ReferenceError|n7|!ReferenceError","284":"!ReferenceError|n3|!ReferenceError","285":"!ReferenceError|n3|!ReferenceError","286":"!ReferenceError|n1|!ReferenceError","287":"!ReferenceError|n7|!ReferenceError","288":"!ReferenceError|n3|!ReferenceError","289":"!ReferenceError|!RangeError|!ReferenceError","290":"!ReferenceError|n7|!ReferenceError","291":"!ReferenceError|n7|!ReferenceError","292":"!ReferenceError|n7|!ReferenceError","293":"!ReferenceError|n7|!ReferenceError","294":"!ReferenceError|n7|!ReferenceError","295":"!ReferenceError|n7|!ReferenceError","296":"!ReferenceError|n5|!ReferenceError","297":"!ReferenceError|n3|!ReferenceError","298":"!ReferenceError|n4|!ReferenceError","299":"!ReferenceError|n4|!ReferenceError","300":"!ReferenceError|n4|!ReferenceError"};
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
// default-param
class Me_281 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v281 = 3;
        return ((a: any = v281) => a)();
      default:
        return ((a: any = v281) => a)();
    }
  }
}
const me_281 = new Me_281();
check(281, [attempt(() => me_281.run(1)), attempt(() => me_281.run(0)), attempt(() => me_281.run(1))]);
// default-param-unused
class Me_282 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v282 = 3;
        return ((a: any = v282) => 1)();
      default:
        return ((a: any = v282) => 1)();
    }
  }
}
const me_282 = new Me_282();
check(282, [attempt(() => me_282.run(1)), attempt(() => me_282.run(0)), attempt(() => me_282.run(1))]);
// default-fn
class Me_283 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v283 = named;
        return ((f: any = v283) => f(3, 4))();
      default:
        return ((f: any = v283) => f(3, 4))();
    }
  }
}
const me_283 = new Me_283();
check(283, [attempt(() => me_283.run(1)), attempt(() => me_283.run(0)), attempt(() => me_283.run(1))]);
// default-pattern
class Me_284 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v284 = 3;
        return (() => { const { a = v284 } = {} as any; return a; })();
      default:
        return (() => { const { a = v284 } = {} as any; return a; })();
    }
  }
}
const me_284 = new Me_284();
check(284, [attempt(() => me_284.run(1)), attempt(() => me_284.run(0)), attempt(() => me_284.run(1))]);
// default-pattern-arr
class Me_285 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v285 = 3;
        return (() => { const [a = v285] = [] as any[]; return a; })();
      default:
        return (() => { const [a = v285] = [] as any[]; return a; })();
    }
  }
}
const me_285 = new Me_285();
check(285, [attempt(() => me_285.run(1)), attempt(() => me_285.run(0)), attempt(() => me_285.run(1))]);
// error-cause
class Me_286 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v286 = { cause: 1 };
        return new Error("x", v286).cause;
      default:
        return new Error("x", v286).cause;
    }
  }
}
const me_286 = new Me_286();
check(286, [attempt(() => me_286.run(1)), attempt(() => me_286.run(0)), attempt(() => me_286.run(1))]);
// json-opt
class Me_287 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v287 = 2;
        return JSON.stringify([1], null, v287).length;
      default:
        return JSON.stringify([1], null, v287).length;
    }
  }
}
const me_287 = new Me_287();
check(287, [attempt(() => me_287.run(1)), attempt(() => me_287.run(0)), attempt(() => me_287.run(1))]);
// gen
class Me_288 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v288 = 3;
        return [...(function* () { yield v288; })()][0];
      default:
        return [...(function* () { yield v288; })()][0];
    }
  }
}
const me_288 = new Me_288();
check(288, [attempt(() => me_288.run(1)), attempt(() => me_288.run(0)), attempt(() => me_288.run(1))]);
// throw
class Me_289 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v289 = new RangeError("m");
        return (() => { throw v289; })();
      default:
        return (() => { throw v289; })();
    }
  }
}
const me_289 = new Me_289();
check(289, [attempt(() => me_289.run(1)), attempt(() => me_289.run(0)), attempt(() => me_289.run(1))]);
// paren-call
class Me_290 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v290 = named;
        return (v290)(3, 4);
      default:
        return (v290)(3, 4);
    }
  }
}
const me_290 = new Me_290();
check(290, [attempt(() => me_290.run(1)), attempt(() => me_290.run(0)), attempt(() => me_290.run(1))]);
// seq-call
class Me_291 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v291 = named;
        return (0, v291)(3, 4);
      default:
        return (0, v291)(3, 4);
    }
  }
}
const me_291 = new Me_291();
check(291, [attempt(() => me_291.run(1)), attempt(() => me_291.run(0)), attempt(() => me_291.run(1))]);
// tern-call
class Me_292 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v292 = named;
        return (one ? v292 : id)(3, 4);
      default:
        return (one ? v292 : id)(3, 4);
    }
  }
}
const me_292 = new Me_292();
check(292, [attempt(() => me_292.run(1)), attempt(() => me_292.run(0)), attempt(() => me_292.run(1))]);
// as-call
class Me_293 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v293 = named;
        return (v293 as any)(3, 4);
      default:
        return (v293 as any)(3, 4);
    }
  }
}
const me_293 = new Me_293();
check(293, [attempt(() => me_293.run(1)), attempt(() => me_293.run(0)), attempt(() => me_293.run(1))]);
// fn-prop
class Me_294 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v294 = { f: named };
        return v294.f(3, 4);
      default:
        return v294.f(3, 4);
    }
  }
}
const me_294 = new Me_294();
check(294, [attempt(() => me_294.run(1)), attempt(() => me_294.run(0)), attempt(() => me_294.run(1))]);
// fn-prop-spread
class Me_295 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v295 = { f: named };
        return v295.f(...pair);
      default:
        return v295.f(...pair);
    }
  }
}
const me_295 = new Me_295();
check(295, [attempt(() => me_295.run(1)), attempt(() => me_295.run(0)), attempt(() => me_295.run(1))]);
// let-set
class Me_296 {
  run(at: number): any {
    switch (at) {
      case 0:
        let v296 = 3;
        return (v296 = 5);
      default:
        return (v296 = 5);
    }
  }
}
const me_296 = new Me_296();
check(296, [attempt(() => me_296.run(1)), attempt(() => me_296.run(0)), attempt(() => me_296.run(1))]);
// let-inc
class Me_297 {
  run(at: number): any {
    switch (at) {
      case 0:
        let v297 = 3;
        return v297++;
      default:
        return v297++;
    }
  }
}
const me_297 = new Me_297();
check(297, [attempt(() => me_297.run(1)), attempt(() => me_297.run(0)), attempt(() => me_297.run(1))]);
// let-preinc
class Me_298 {
  run(at: number): any {
    switch (at) {
      case 0:
        let v298 = 3;
        return ++v298;
      default:
        return ++v298;
    }
  }
}
const me_298 = new Me_298();
check(298, [attempt(() => me_298.run(1)), attempt(() => me_298.run(0)), attempt(() => me_298.run(1))]);
// let-add
class Me_299 {
  run(at: number): any {
    switch (at) {
      case 0:
        let v299 = 3;
        return (v299 += 1);
      default:
        return (v299 += 1);
    }
  }
}
const me_299 = new Me_299();
check(299, [attempt(() => me_299.run(1)), attempt(() => me_299.run(0)), attempt(() => me_299.run(1))]);
// let-read
class Me_300 {
  run(at: number): any {
    switch (at) {
      case 0:
        let v300 = 3;
        return v300 + 1;
      default:
        return v300 + 1;
    }
  }
}
const me_300 = new Me_300();
check(300, [attempt(() => me_300.run(1)), attempt(() => me_300.run(0)), attempt(() => me_300.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
