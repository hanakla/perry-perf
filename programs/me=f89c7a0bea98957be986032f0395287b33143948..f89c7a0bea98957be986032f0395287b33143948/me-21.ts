import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"401":"!ReferenceError|n2|!ReferenceError","402":"!ReferenceError|n0|!ReferenceError","403":"!ReferenceError|uundefined|!ReferenceError","404":"!ReferenceError|n7|!ReferenceError","405":"!ReferenceError|n7|!ReferenceError","406":"!ReferenceError|btrue|!ReferenceError","407":"!ReferenceError|saz|!ReferenceError","408":"!ReferenceError|sobject|!ReferenceError","409":"!ReferenceError|sobject|!ReferenceError","410":"!ReferenceError|n3|!ReferenceError","411":"!ReferenceError|sobject|!ReferenceError"};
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
// c-arrow-in
class Me_401 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v401 = named;
        return [1].map((x) => v401(x, 1))[0];
      default:
        return [1].map((x) => v401(x, 1))[0];
    }
  }
}
const me_401 = new Me_401();
check(401, [attempt(() => me_401.run(1)), attempt(() => me_401.run(0)), attempt(() => me_401.run(1))]);
// c-noargs
class Me_402 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v402 = counting;
        return v402();
      default:
        return v402();
    }
  }
}
const me_402 = new Me_402();
check(402, [attempt(() => me_402.run(1)), attempt(() => me_402.run(0)), attempt(() => me_402.run(1))]);
// c-void
class Me_403 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v403 = empty;
        return v403(1);
      default:
        return v403(1);
    }
  }
}
const me_403 = new Me_403();
check(403, [attempt(() => me_403.run(1)), attempt(() => me_403.run(0)), attempt(() => me_403.run(1))]);
// c-let
class Me_404 {
  run(at: number): any {
    switch (at) {
      case 0:
        let v404 = named;
        return v404(3, 4);
      default:
        return v404(3, 4);
    }
  }
}
const me_404 = new Me_404();
check(404, [attempt(() => me_404.run(1)), attempt(() => me_404.run(0)), attempt(() => me_404.run(1))]);
// c-paramtype
class Me_405 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v405 = typedAdd;
        return v405(3, 4);
      default:
        return v405(3, 4);
    }
  }
}
const me_405 = new Me_405();
check(405, [attempt(() => me_405.run(1)), attempt(() => me_405.run(0)), attempt(() => me_405.run(1))]);
// c-typed-bool
class Me_406 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v406 = typedLess;
        return v406(3, 4);
      default:
        return v406(3, 4);
    }
  }
}
const me_406 = new Me_406();
check(406, [attempt(() => me_406.run(1)), attempt(() => me_406.run(0)), attempt(() => me_406.run(1))]);
// c-typed-str
class Me_407 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v407 = typedStr;
        return v407("a");
      default:
        return v407("a");
    }
  }
}
const me_407 = new Me_407();
check(407, [attempt(() => me_407.run(1)), attempt(() => me_407.run(0)), attempt(() => me_407.run(1))]);
// c-gen
class Me_408 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v408 = genFn;
        return typeof v408();
      default:
        return typeof v408();
    }
  }
}
const me_408 = new Me_408();
check(408, [attempt(() => me_408.run(1)), attempt(() => me_408.run(0)), attempt(() => me_408.run(1))]);
// c-async
class Me_409 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v409 = asyncFn;
        return typeof v409();
      default:
        return typeof v409();
    }
  }
}
const me_409 = new Me_409();
check(409, [attempt(() => me_409.run(1)), attempt(() => me_409.run(0)), attempt(() => me_409.run(1))]);
// c-tag-member
class Me_410 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v410 = { t: tagger };
        return v410.t`a${1}b`;
      default:
        return v410.t`a${1}b`;
    }
  }
}
const me_410 = new Me_410();
check(410, [attempt(() => me_410.run(1)), attempt(() => me_410.run(0)), attempt(() => me_410.run(1))]);
// c-new-fn
class Me_411 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v411 = OldPoint;
        return typeof new (v411 as any)(1);
      default:
        return typeof new (v411 as any)(1);
    }
  }
}
const me_411 = new Me_411();
check(411, [attempt(() => me_411.run(1)), attempt(() => me_411.run(0)), attempt(() => me_411.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
