import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"301":"!ReferenceError|sxy|!ReferenceError","302":"!ReferenceError|n3|!ReferenceError","303":"!ReferenceError|n1|!ReferenceError","304":"!ReferenceError|n1|!ReferenceError","305":"!ReferenceError|btrue|!ReferenceError","306":"!ReferenceError|n7|!ReferenceError","307":"!ReferenceError|n1|!ReferenceError","308":"!ReferenceError|n1|!ReferenceError","309":"!ReferenceError|n1|!ReferenceError","310":"!ReferenceError|sobject|!ReferenceError","311":"!ReferenceError|sobject|!ReferenceError","312":"!ReferenceError|sobject|!ReferenceError","313":"!ReferenceError|n1|!ReferenceError","314":"!ReferenceError|sobject|!ReferenceError","315":"!ReferenceError|sobject|!ReferenceError","316":"!ReferenceError|btrue|!ReferenceError","317":"!ReferenceError|bfalse|!ReferenceError","318":"!ReferenceError|n1/1|!ReferenceError","319":"!ReferenceError|sobject|!ReferenceError","320":"!ReferenceError|n1|!ReferenceError"};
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
// let-stradd
class Me_301 {
  run(at: number): any {
    switch (at) {
      case 0:
        let v301 = "x";
        return (v301 += "y");
      default:
        return (v301 += "y");
    }
  }
}
const me_301 = new Me_301();
check(301, [attempt(() => me_301.run(1)), attempt(() => me_301.run(0)), attempt(() => me_301.run(1))]);
// let-nullish
class Me_302 {
  run(at: number): any {
    switch (at) {
      case 0:
        let v302 = 3;
        return (v302 ??= 1);
      default:
        return (v302 ??= 1);
    }
  }
}
const me_302 = new Me_302();
check(302, [attempt(() => me_302.run(1)), attempt(() => me_302.run(0)), attempt(() => me_302.run(1))]);
// let-or
class Me_303 {
  run(at: number): any {
    switch (at) {
      case 0:
        let v303 = 0;
        return (v303 ||= 1);
      default:
        return (v303 ||= 1);
    }
  }
}
const me_303 = new Me_303();
check(303, [attempt(() => me_303.run(1)), attempt(() => me_303.run(0)), attempt(() => me_303.run(1))]);
// let-inc-stmt
class Me_304 {
  run(at: number): any {
    switch (at) {
      case 0:
        let v304 = 3;
        return (() => { v304++; return 1; })();
      default:
        return (() => { v304++; return 1; })();
    }
  }
}
const me_304 = new Me_304();
check(304, [attempt(() => me_304.run(1)), attempt(() => me_304.run(0)), attempt(() => me_304.run(1))]);
// let-noinit
class Me_305 {
  run(at: number): any {
    switch (at) {
      case 0:
        let v305 = undefined;
        return v305 === undefined;
      default:
        return v305 === undefined;
    }
  }
}
const me_305 = new Me_305();
check(305, [attempt(() => me_305.run(1)), attempt(() => me_305.run(0)), attempt(() => me_305.run(1))]);
// let-call
class Me_306 {
  run(at: number): any {
    switch (at) {
      case 0:
        let v306 = named;
        return v306(3, 4);
      default:
        return v306(3, 4);
    }
  }
}
const me_306 = new Me_306();
check(306, [attempt(() => me_306.run(1)), attempt(() => me_306.run(0)), attempt(() => me_306.run(1))]);
// let-destruct
class Me_307 {
  run(at: number): any {
    switch (at) {
      case 0:
        let v307 = 3;
        return (() => { [v307] = [8]; return 1; })();
      default:
        return (() => { [v307] = [8]; return 1; })();
    }
  }
}
const me_307 = new Me_307();
check(307, [attempt(() => me_307.run(1)), attempt(() => me_307.run(0)), attempt(() => me_307.run(1))]);
// o-entries
class Me_308 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v308 = Object.entries;
        return v308({ a: 1 }).length;
      default:
        return v308({ a: 1 }).length;
    }
  }
}
const me_308 = new Me_308();
check(308, [attempt(() => me_308.run(1)), attempt(() => me_308.run(0)), attempt(() => me_308.run(1))]);
// o-values
class Me_309 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v309 = Object.values;
        return v309({ a: 1 }).length;
      default:
        return v309({ a: 1 }).length;
    }
  }
}
const me_309 = new Me_309();
check(309, [attempt(() => me_309.run(1)), attempt(() => me_309.run(0)), attempt(() => me_309.run(1))]);
// o-create
class Me_310 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v310 = Object.create;
        return typeof v310(null);
      default:
        return typeof v310(null);
    }
  }
}
const me_310 = new Me_310();
check(310, [attempt(() => me_310.run(1)), attempt(() => me_310.run(0)), attempt(() => me_310.run(1))]);
// o-proto
class Me_311 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v311 = Object.getPrototypeOf;
        return typeof v311({});
      default:
        return typeof v311({});
    }
  }
}
const me_311 = new Me_311();
check(311, [attempt(() => me_311.run(1)), attempt(() => me_311.run(0)), attempt(() => me_311.run(1))]);
// o-setproto
class Me_312 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v312 = Object.setPrototypeOf;
        return typeof v312({}, null);
      default:
        return typeof v312({}, null);
    }
  }
}
const me_312 = new Me_312();
check(312, [attempt(() => me_312.run(1)), attempt(() => me_312.run(0)), attempt(() => me_312.run(1))]);
// o-names
class Me_313 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v313 = Object.getOwnPropertyNames;
        return v313({ a: 1 }).length;
      default:
        return v313({ a: 1 }).length;
    }
  }
}
const me_313 = new Me_313();
check(313, [attempt(() => me_313.run(1)), attempt(() => me_313.run(0)), attempt(() => me_313.run(1))]);
// o-desc
class Me_314 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v314 = Object.getOwnPropertyDescriptor;
        return typeof v314({ a: 1 }, "a");
      default:
        return typeof v314({ a: 1 }, "a");
    }
  }
}
const me_314 = new Me_314();
check(314, [attempt(() => me_314.run(1)), attempt(() => me_314.run(0)), attempt(() => me_314.run(1))]);
// o-from
class Me_315 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v315 = Object.fromEntries;
        return typeof v315([]);
      default:
        return typeof v315([]);
    }
  }
}
const me_315 = new Me_315();
check(315, [attempt(() => me_315.run(1)), attempt(() => me_315.run(0)), attempt(() => me_315.run(1))]);
// o-is
class Me_316 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v316 = Object.is;
        return v316(1, 1);
      default:
        return v316(1, 1);
    }
  }
}
const me_316 = new Me_316();
check(316, [attempt(() => me_316.run(1)), attempt(() => me_316.run(0)), attempt(() => me_316.run(1))]);
// o-frozen
class Me_317 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v317 = Object.isFrozen;
        return v317({});
      default:
        return v317({});
    }
  }
}
const me_317 = new Me_317();
check(317, [attempt(() => me_317.run(1)), attempt(() => me_317.run(0)), attempt(() => me_317.run(1))]);
// o-args
class Me_318 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v318 = Object.keys;
        return v318({ a: mark() }).length;
      default:
        return v318({ a: mark() }).length;
    }
  }
}
const me_318 = new Me_318();
check(318, [attempt(() => me_318.run(1)), attempt(() => me_318.run(0)), attempt(() => me_318.run(1))]);
// o-spread
class Me_319 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v319 = Object.assign;
        return typeof v319(...([{}, {}] as [any, any]));
      default:
        return typeof v319(...([{}, {}] as [any, any]));
    }
  }
}
const me_319 = new Me_319();
check(319, [attempt(() => me_319.run(1)), attempt(() => me_319.run(0)), attempt(() => me_319.run(1))]);
// o-alias2
class Me_320 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v320 = aliasKeys;
        return v320({ a: 1 }).length;
      default:
        return v320({ a: 1 }).length;
    }
  }
}
const me_320 = new Me_320();
check(320, [attempt(() => me_320.run(1)), attempt(() => me_320.run(0)), attempt(() => me_320.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
