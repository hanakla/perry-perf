import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"241":"!ReferenceError|btrue|!ReferenceError","242":"!ReferenceError|s[object Number]|!ReferenceError","243":"!ReferenceError|sA|!ReferenceError","244":"!ReferenceError|sfunction|!ReferenceError","245":"!ReferenceError|sobject|!ReferenceError","246":"!ReferenceError|ssymbol|!ReferenceError","247":"!ReferenceError|sfunction|!ReferenceError","248":"!ReferenceError|n2|!ReferenceError","249":"!ReferenceError|sfunction|!ReferenceError","250":"!ReferenceError|n3|!ReferenceError","251":"!ReferenceError|n1|!ReferenceError","252":"!ReferenceError|n1|!ReferenceError","253":"!ReferenceError|n1|!ReferenceError","254":"!ReferenceError|n1|!ReferenceError","255":"!ReferenceError|n1|!ReferenceError","256":"!ReferenceError|n1|!ReferenceError","257":"!ReferenceError|n1|!ReferenceError","258":"!ReferenceError|n11|!ReferenceError","259":"!ReferenceError|n5|!ReferenceError","260":"!ReferenceError|uundefined|!ReferenceError"};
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
// b-hop
class Me_241 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v241 = Object.prototype.hasOwnProperty;
        return v241.call({ a: 1 }, "a");
      default:
        return v241.call({ a: 1 }, "a");
    }
  }
}
const me_241 = new Me_241();
check(241, [attempt(() => me_241.run(1)), attempt(() => me_241.run(0)), attempt(() => me_241.run(1))]);
// b-tostr
class Me_242 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v242 = Object.prototype.toString;
        return v242.call(1);
      default:
        return v242.call(1);
    }
  }
}
const me_242 = new Me_242();
check(242, [attempt(() => me_242.run(1)), attempt(() => me_242.run(0)), attempt(() => me_242.run(1))]);
// b-fromcc
class Me_243 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v243 = String.fromCharCode;
        return v243(65);
      default:
        return v243(65);
    }
  }
}
const me_243 = new Me_243();
check(243, [attempt(() => me_243.run(1)), attempt(() => me_243.run(0)), attempt(() => me_243.run(1))]);
// b-log
class Me_244 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v244 = console;
        return typeof v244.log;
      default:
        return typeof v244.log;
    }
  }
}
const me_244 = new Me_244();
check(244, [attempt(() => me_244.run(1)), attempt(() => me_244.run(0)), attempt(() => me_244.run(1))]);
// b-promise
class Me_245 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v245 = Promise;
        return typeof v245.resolve(1);
      default:
        return typeof v245.resolve(1);
    }
  }
}
const me_245 = new Me_245();
check(245, [attempt(() => me_245.run(1)), attempt(() => me_245.run(0)), attempt(() => me_245.run(1))]);
// b-symbol
class Me_246 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v246 = Symbol;
        return typeof v246("a");
      default:
        return typeof v246("a");
    }
  }
}
const me_246 = new Me_246();
check(246, [attempt(() => me_246.run(1)), attempt(() => me_246.run(0)), attempt(() => me_246.run(1))]);
// p-proto-method
class Me_247 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v247 = Point.prototype;
        return typeof v247.get;
      default:
        return typeof v247.get;
    }
  }
}
const me_247 = new Me_247();
check(247, [attempt(() => me_247.run(1)), attempt(() => me_247.run(0)), attempt(() => me_247.run(1))]);
// p-proto-call
class Me_248 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v248 = Point.prototype.get;
        return v248.call(point);
      default:
        return v248.call(point);
    }
  }
}
const me_248 = new Me_248();
check(248, [attempt(() => me_248.run(1)), attempt(() => me_248.run(0)), attempt(() => me_248.run(1))]);
// p-arr-proto
class Me_249 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v249 = Array.prototype;
        return typeof v249.map;
      default:
        return typeof v249.map;
    }
  }
}
const me_249 = new Me_249();
check(249, [attempt(() => me_249.run(1)), attempt(() => me_249.run(0)), attempt(() => me_249.run(1))]);
// pass-id
class Me_250 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v250 = 3;
        return id(v250);
      default:
        return id(v250);
    }
  }
}
const me_250 = new Me_250();
check(250, [attempt(() => me_250.run(1)), attempt(() => me_250.run(0)), attempt(() => me_250.run(1))]);
// pass-ignored
class Me_251 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v251 = 3;
        return ignore(v251);
      default:
        return ignore(v251);
    }
  }
}
const me_251 = new Me_251();
check(251, [attempt(() => me_251.run(1)), attempt(() => me_251.run(0)), attempt(() => me_251.run(1))]);
// pass-ignored-obj
class Me_252 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v252 = { x: 1 };
        return ignore(v252);
      default:
        return ignore(v252);
    }
  }
}
const me_252 = new Me_252();
check(252, [attempt(() => me_252.run(1)), attempt(() => me_252.run(0)), attempt(() => me_252.run(1))]);
// pass-ignored-fn
class Me_253 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v253 = named;
        return ignore(v253);
      default:
        return ignore(v253);
    }
  }
}
const me_253 = new Me_253();
check(253, [attempt(() => me_253.run(1)), attempt(() => me_253.run(0)), attempt(() => me_253.run(1))]);
// pass-ignored-2
class Me_254 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v254 = 3;
        return second(v254, 1);
      default:
        return second(v254, 1);
    }
  }
}
const me_254 = new Me_254();
check(254, [attempt(() => me_254.run(1)), attempt(() => me_254.run(0)), attempt(() => me_254.run(1))]);
// pass-const-arrow
class Me_255 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v255 = 3;
        return ignoreArrow(v255);
      default:
        return ignoreArrow(v255);
    }
  }
}
const me_255 = new Me_255();
check(255, [attempt(() => me_255.run(1)), attempt(() => me_255.run(0)), attempt(() => me_255.run(1))]);
// pass-method
class Me_256 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v256 = 3;
        return point.ignore(v256);
      default:
        return point.ignore(v256);
    }
  }
}
const me_256 = new Me_256();
check(256, [attempt(() => me_256.run(1)), attempt(() => me_256.run(0)), attempt(() => me_256.run(1))]);
// pass-empty
class Me_257 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v257 = 3;
        return (empty(v257), 1);
      default:
        return (empty(v257), 1);
    }
  }
}
const me_257 = new Me_257();
check(257, [attempt(() => me_257.run(1)), attempt(() => me_257.run(0)), attempt(() => me_257.run(1))]);
// pass-default
class Me_258 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v258 = 3;
        return defaulted(1, v258);
      default:
        return defaulted(1, v258);
    }
  }
}
const me_258 = new Me_258();
check(258, [attempt(() => me_258.run(1)), attempt(() => me_258.run(0)), attempt(() => me_258.run(1))]);
// pass-ctor
class Me_259 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v259 = 3;
        return new Point(v259).five();
      default:
        return new Point(v259).five();
    }
  }
}
const me_259 = new Me_259();
check(259, [attempt(() => me_259.run(1)), attempt(() => me_259.run(0)), attempt(() => me_259.run(1))]);
// void
class Me_260 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v260 = 3;
        return void v260;
      default:
        return void v260;
    }
  }
}
const me_260 = new Me_260();
check(260, [attempt(() => me_260.run(1)), attempt(() => me_260.run(0)), attempt(() => me_260.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
