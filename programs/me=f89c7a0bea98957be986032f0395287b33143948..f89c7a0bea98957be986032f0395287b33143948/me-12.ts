import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"221":"!ReferenceError|n2|!ReferenceError","222":"!ReferenceError|n1|!ReferenceError","223":"!ReferenceError|n12|!ReferenceError","224":"!ReferenceError|n12|!ReferenceError","225":"!ReferenceError|s12|!ReferenceError","226":"!ReferenceError|s[1]|!ReferenceError","227":"!ReferenceError|sobject|!ReferenceError","228":"!ReferenceError|n2|!ReferenceError","229":"!ReferenceError|n2|!ReferenceError","230":"!ReferenceError|btrue|!ReferenceError","231":"!ReferenceError|s[1]|!ReferenceError","232":"!ReferenceError|n1|!ReferenceError","233":"!ReferenceError|btrue|!ReferenceError","234":"!ReferenceError|n0|!ReferenceError","235":"!ReferenceError|n3|!ReferenceError","236":"!ReferenceError|sm|!ReferenceError","237":"!ReferenceError|n3|!ReferenceError","238":"!ReferenceError|s/c|!ReferenceError","239":"!ReferenceError|n5|!ReferenceError","240":"!ReferenceError|n2|!ReferenceError"};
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
// b-max
class Me_221 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v221 = Math.max;
        return v221(1, 2);
      default:
        return v221(1, 2);
    }
  }
}
const me_221 = new Me_221();
check(221, [attempt(() => me_221.run(1)), attempt(() => me_221.run(0)), attempt(() => me_221.run(1))]);
// b-floor
class Me_222 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v222 = Math.floor;
        return v222(1.5);
      default:
        return v222(1.5);
    }
  }
}
const me_222 = new Me_222();
check(222, [attempt(() => me_222.run(1)), attempt(() => me_222.run(0)), attempt(() => me_222.run(1))]);
// b-parseint
class Me_223 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v223 = parseInt;
        return v223("12");
      default:
        return v223("12");
    }
  }
}
const me_223 = new Me_223();
check(223, [attempt(() => me_223.run(1)), attempt(() => me_223.run(0)), attempt(() => me_223.run(1))]);
// b-number
class Me_224 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v224 = Number;
        return v224("12");
      default:
        return v224("12");
    }
  }
}
const me_224 = new Me_224();
check(224, [attempt(() => me_224.run(1)), attempt(() => me_224.run(0)), attempt(() => me_224.run(1))]);
// b-string
class Me_225 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v225 = String;
        return v225(12);
      default:
        return v225(12);
    }
  }
}
const me_225 = new Me_225();
check(225, [attempt(() => me_225.run(1)), attempt(() => me_225.run(0)), attempt(() => me_225.run(1))]);
// b-stringify
class Me_226 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v226 = JSON.stringify;
        return v226([1]);
      default:
        return v226([1]);
    }
  }
}
const me_226 = new Me_226();
check(226, [attempt(() => me_226.run(1)), attempt(() => me_226.run(0)), attempt(() => me_226.run(1))]);
// b-global
class Me_227 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v227 = globalThis;
        return typeof v227.Math;
      default:
        return typeof v227.Math;
    }
  }
}
const me_227 = new Me_227();
check(227, [attempt(() => me_227.run(1)), attempt(() => me_227.run(0)), attempt(() => me_227.run(1))]);
// b-global-max
class Me_228 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v228 = globalThis;
        return (v228 as any).Math.max(1, 2);
      default:
        return (v228 as any).Math.max(1, 2);
    }
  }
}
const me_228 = new Me_228();
check(228, [attempt(() => me_228.run(1)), attempt(() => me_228.run(0)), attempt(() => me_228.run(1))]);
// b-math
class Me_229 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v229 = Math;
        return v229.max(1, 2);
      default:
        return v229.max(1, 2);
    }
  }
}
const me_229 = new Me_229();
check(229, [attempt(() => me_229.run(1)), attempt(() => me_229.run(0)), attempt(() => me_229.run(1))]);
// b-math-pi
class Me_230 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v230 = Math;
        return v230.PI > 3;
      default:
        return v230.PI > 3;
    }
  }
}
const me_230 = new Me_230();
check(230, [attempt(() => me_230.run(1)), attempt(() => me_230.run(0)), attempt(() => me_230.run(1))]);
// b-json
class Me_231 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v231 = JSON;
        return v231.stringify([1]);
      default:
        return v231.stringify([1]);
    }
  }
}
const me_231 = new Me_231();
check(231, [attempt(() => me_231.run(1)), attempt(() => me_231.run(0)), attempt(() => me_231.run(1))]);
// b-object
class Me_232 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v232 = Object;
        return v232.keys({ a: 1 }).length;
      default:
        return v232.keys({ a: 1 }).length;
    }
  }
}
const me_232 = new Me_232();
check(232, [attempt(() => me_232.run(1)), attempt(() => me_232.run(0)), attempt(() => me_232.run(1))]);
// b-array
class Me_233 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v233 = Array;
        return v233.isArray([]);
      default:
        return v233.isArray([]);
    }
  }
}
const me_233 = new Me_233();
check(233, [attempt(() => me_233.run(1)), attempt(() => me_233.run(0)), attempt(() => me_233.run(1))]);
// b-newmap
class Me_234 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v234 = Map;
        return new v234().size;
      default:
        return new v234().size;
    }
  }
}
const me_234 = new Me_234();
check(234, [attempt(() => me_234.run(1)), attempt(() => me_234.run(0)), attempt(() => me_234.run(1))]);
// b-newarr
class Me_235 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v235 = Array;
        return new v235(3).length;
      default:
        return new v235(3).length;
    }
  }
}
const me_235 = new Me_235();
check(235, [attempt(() => me_235.run(1)), attempt(() => me_235.run(0)), attempt(() => me_235.run(1))]);
// b-newerr
class Me_236 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v236 = Error;
        return new v236("m").message;
      default:
        return new v236("m").message;
    }
  }
}
const me_236 = new Me_236();
check(236, [attempt(() => me_236.run(1)), attempt(() => me_236.run(0)), attempt(() => me_236.run(1))]);
// b-newu8
class Me_237 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v237 = Uint8Array;
        return new v237(3).length;
      default:
        return new v237(3).length;
    }
  }
}
const me_237 = new Me_237();
check(237, [attempt(() => me_237.run(1)), attempt(() => me_237.run(0)), attempt(() => me_237.run(1))]);
// b-newurl
class Me_238 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v238 = globalThis.URL;
        return new v238("http://a.b/c").pathname;
      default:
        return new v238("http://a.b/c").pathname;
    }
  }
}
const me_238 = new Me_238();
check(238, [attempt(() => me_238.run(1)), attempt(() => me_238.run(0)), attempt(() => me_238.run(1))]);
// b-newdate
class Me_239 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v239 = Date;
        return new v239(5).getTime();
      default:
        return new v239(5).getTime();
    }
  }
}
const me_239 = new Me_239();
check(239, [attempt(() => me_239.run(1)), attempt(() => me_239.run(0)), attempt(() => me_239.run(1))]);
// b-slice
class Me_240 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v240 = Array.prototype.slice;
        return v240.call(pair).length;
      default:
        return v240.call(pair).length;
    }
  }
}
const me_240 = new Me_240();
check(240, [attempt(() => me_240.run(1)), attempt(() => me_240.run(0)), attempt(() => me_240.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
