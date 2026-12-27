import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"201":"!ReferenceError|n1|!ReferenceError","202":"!ReferenceError|bfalse|!ReferenceError","203":"!ReferenceError|n6|!ReferenceError","204":"!ReferenceError|btrue|!ReferenceError","205":"!ReferenceError|n5|!ReferenceError","206":"!ReferenceError|btrue|!ReferenceError","207":"!ReferenceError|n1|!ReferenceError","208":"!ReferenceError|scut|!ReferenceError","209":"!ReferenceError|sa|!ReferenceError","210":"!ReferenceError|n5|!ReferenceError","211":"!ReferenceError|sm|!ReferenceError","212":"!ReferenceError|n1|!ReferenceError","213":"!ReferenceError|sobject|!ReferenceError","214":"!ReferenceError|n1|!ReferenceError","215":"!ReferenceError|btrue|!ReferenceError","216":"!ReferenceError|sobject|!ReferenceError","217":"!ReferenceError|sobject|!ReferenceError","218":"!ReferenceError|sobject|!ReferenceError","219":"!ReferenceError|btrue|!ReferenceError","220":"!ReferenceError|n2|!ReferenceError"};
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
// set-size
class Me_201 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v201 = new Set([1]);
        return v201.size;
      default:
        return v201.size;
    }
  }
}
const me_201 = new Me_201();
check(201, [attempt(() => me_201.run(1)), attempt(() => me_201.run(0)), attempt(() => me_201.run(1))]);
// weakmap
class Me_202 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v202 = new WeakMap();
        return v202.has({});
      default:
        return v202.has({});
    }
  }
}
const me_202 = new Me_202();
check(202, [attempt(() => me_202.run(1)), attempt(() => me_202.run(0)), attempt(() => me_202.run(1))]);
// big-add
class Me_203 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v203 = 5n;
        return v203 + 1n;
      default:
        return v203 + 1n;
    }
  }
}
const me_203 = new Me_203();
check(203, [attempt(() => me_203.run(1)), attempt(() => me_203.run(0)), attempt(() => me_203.run(1))]);
// big-eq
class Me_204 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v204 = 5n;
        return v204 === 5n;
      default:
        return v204 === 5n;
    }
  }
}
const me_204 = new Me_204();
check(204, [attempt(() => me_204.run(1)), attempt(() => me_204.run(0)), attempt(() => me_204.run(1))]);
// big-value
class Me_205 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v205 = 5n;
        return v205;
      default:
        return v205;
    }
  }
}
const me_205 = new Me_205();
check(205, [attempt(() => me_205.run(1)), attempt(() => me_205.run(0)), attempt(() => me_205.run(1))]);
// re-test
class Me_206 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v206 = /a/;
        return v206.test("a");
      default:
        return v206.test("a");
    }
  }
}
const me_206 = new Me_206();
check(206, [attempt(() => me_206.run(1)), attempt(() => me_206.run(0)), attempt(() => me_206.run(1))]);
// re-exec
class Me_207 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v207 = /a/;
        return v207.exec("a")!.length;
      default:
        return v207.exec("a")!.length;
    }
  }
}
const me_207 = new Me_207();
check(207, [attempt(() => me_207.run(1)), attempt(() => me_207.run(0)), attempt(() => me_207.run(1))]);
// re-replace
class Me_208 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v208 = /a/;
        return "cat".replace(v208, "u");
      default:
        return "cat".replace(v208, "u");
    }
  }
}
const me_208 = new Me_208();
check(208, [attempt(() => me_208.run(1)), attempt(() => me_208.run(0)), attempt(() => me_208.run(1))]);
// re-source
class Me_209 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v209 = /a/;
        return v209.source;
      default:
        return v209.source;
    }
  }
}
const me_209 = new Me_209();
check(209, [attempt(() => me_209.run(1)), attempt(() => me_209.run(0)), attempt(() => me_209.run(1))]);
// date
class Me_210 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v210 = new Date(5);
        return v210.getTime();
      default:
        return v210.getTime();
    }
  }
}
const me_210 = new Me_210();
check(210, [attempt(() => me_210.run(1)), attempt(() => me_210.run(0)), attempt(() => me_210.run(1))]);
// err
class Me_211 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v211 = new Error("m");
        return v211.message;
      default:
        return v211.message;
    }
  }
}
const me_211 = new Me_211();
check(211, [attempt(() => me_211.run(1)), attempt(() => me_211.run(0)), attempt(() => me_211.run(1))]);
// proxy
class Me_212 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v212 = new Proxy({ x: 1 }, {});
        return v212.x;
      default:
        return v212.x;
    }
  }
}
const me_212 = new Me_212();
check(212, [attempt(() => me_212.run(1)), attempt(() => me_212.run(0)), attempt(() => me_212.run(1))]);
// weakref
class Me_213 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v213 = new WeakRef(table);
        return typeof v213.deref();
      default:
        return typeof v213.deref();
    }
  }
}
const me_213 = new Me_213();
check(213, [attempt(() => me_213.run(1)), attempt(() => me_213.run(0)), attempt(() => me_213.run(1))]);
// b-keys
class Me_214 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v214 = Object.keys;
        return v214({ a: 1 }).length;
      default:
        return v214({ a: 1 }).length;
    }
  }
}
const me_214 = new Me_214();
check(214, [attempt(() => me_214.run(1)), attempt(() => me_214.run(0)), attempt(() => me_214.run(1))]);
// b-hasown
class Me_215 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v215 = Object.hasOwn;
        return v215({ a: 1 }, "a");
      default:
        return v215({ a: 1 }, "a");
    }
  }
}
const me_215 = new Me_215();
check(215, [attempt(() => me_215.run(1)), attempt(() => me_215.run(0)), attempt(() => me_215.run(1))]);
// b-defprop
class Me_216 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v216 = Object.defineProperty;
        return typeof v216({}, "a", { value: 1 });
      default:
        return typeof v216({}, "a", { value: 1 });
    }
  }
}
const me_216 = new Me_216();
check(216, [attempt(() => me_216.run(1)), attempt(() => me_216.run(0)), attempt(() => me_216.run(1))]);
// b-freeze
class Me_217 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v217 = Object.freeze;
        return typeof v217({});
      default:
        return typeof v217({});
    }
  }
}
const me_217 = new Me_217();
check(217, [attempt(() => me_217.run(1)), attempt(() => me_217.run(0)), attempt(() => me_217.run(1))]);
// b-assign
class Me_218 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v218 = Object.assign;
        return typeof v218({}, {});
      default:
        return typeof v218({}, {});
    }
  }
}
const me_218 = new Me_218();
check(218, [attempt(() => me_218.run(1)), attempt(() => me_218.run(0)), attempt(() => me_218.run(1))]);
// b-isarray
class Me_219 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v219 = Array.isArray;
        return v219([]);
      default:
        return v219([]);
    }
  }
}
const me_219 = new Me_219();
check(219, [attempt(() => me_219.run(1)), attempt(() => me_219.run(0)), attempt(() => me_219.run(1))]);
// b-arrayfrom
class Me_220 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v220 = Array.from;
        return v220([1, 2]).length;
      default:
        return v220([1, 2]).length;
    }
  }
}
const me_220 = new Me_220();
check(220, [attempt(() => me_220.run(1)), attempt(() => me_220.run(0)), attempt(() => me_220.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
