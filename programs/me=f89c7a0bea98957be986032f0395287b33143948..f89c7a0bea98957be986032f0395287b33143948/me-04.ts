import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"61":"!ReferenceError|n1|!ReferenceError","62":"!ReferenceError|n1|!ReferenceError","63":"!ReferenceError|s{\"x\":1}|!ReferenceError","64":"!ReferenceError|n3|!ReferenceError","65":"!ReferenceError|btrue|!ReferenceError","66":"!ReferenceError|bfalse|!ReferenceError","67":"!ReferenceError|bfalse|!ReferenceError","68":"!ReferenceError|n1|!ReferenceError","69":"!ReferenceError|bfalse|!ReferenceError","70":"!ReferenceError|btrue|!ReferenceError","71":"!ReferenceError|snumber|!ReferenceError","72":"!ReferenceError|sstring|!ReferenceError","73":"!ReferenceError|sfunction|!ReferenceError","74":"!ReferenceError|sfunction|!ReferenceError","75":"!ReferenceError|sobject|!ReferenceError","76":"!ReferenceError|sfunction|!ReferenceError","77":"!ReferenceError|btrue|!ReferenceError","78":"!ReferenceError|btrue|!ReferenceError","79":"!ReferenceError|sundefined|!ReferenceError","80":"!ReferenceError|n3|!ReferenceError"};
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
// obj-spread
class Me_61 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v61 = { x: 1 };
        return ({ ...v61 }).x;
      default:
        return ({ ...v61 }).x;
    }
  }
}
const me_61 = new Me_61();
check(61, [attempt(() => me_61.run(1)), attempt(() => me_61.run(0)), attempt(() => me_61.run(1))]);
// obj-keys
class Me_62 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v62 = { x: 1 };
        return Object.keys(v62).length;
      default:
        return Object.keys(v62).length;
    }
  }
}
const me_62 = new Me_62();
check(62, [attempt(() => me_62.run(1)), attempt(() => me_62.run(0)), attempt(() => me_62.run(1))]);
// obj-json
class Me_63 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v63 = { x: 1 };
        return JSON.stringify(v63);
      default:
        return JSON.stringify(v63);
    }
  }
}
const me_63 = new Me_63();
check(63, [attempt(() => me_63.run(1)), attempt(() => me_63.run(0)), attempt(() => me_63.run(1))]);
// obj-class-field
class Me_64 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v64 = { Inner: Point };
        return new v64.Inner(3).x;
      default:
        return new v64.Inner(3).x;
    }
  }
}
const me_64 = new Me_64();
check(64, [attempt(() => me_64.run(1)), attempt(() => me_64.run(0)), attempt(() => me_64.run(1))]);
// obj-eq-self
class Me_65 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v65 = { x: 1 };
        return v65 === v65;
      default:
        return v65 === v65;
    }
  }
}
const me_65 = new Me_65();
check(65, [attempt(() => me_65.run(1)), attempt(() => me_65.run(0)), attempt(() => me_65.run(1))]);
// obj-eq
class Me_66 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v66 = { x: 1 };
        return (v66 as any) === table;
      default:
        return (v66 as any) === table;
    }
  }
}
const me_66 = new Me_66();
check(66, [attempt(() => me_66.run(1)), attempt(() => me_66.run(0)), attempt(() => me_66.run(1))]);
// obj-eq-null
class Me_67 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v67 = { x: 1 };
        return (v67 as any) === null;
      default:
        return (v67 as any) === null;
    }
  }
}
const me_67 = new Me_67();
check(67, [attempt(() => me_67.run(1)), attempt(() => me_67.run(0)), attempt(() => me_67.run(1))]);
// obj-truthy
class Me_68 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v68 = { x: 1 };
        return (v68 ? 1 : 2);
      default:
        return (v68 ? 1 : 2);
    }
  }
}
const me_68 = new Me_68();
check(68, [attempt(() => me_68.run(1)), attempt(() => me_68.run(0)), attempt(() => me_68.run(1))]);
// obj-not
class Me_69 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v69 = { x: 1 };
        return !v69;
      default:
        return !v69;
    }
  }
}
const me_69 = new Me_69();
check(69, [attempt(() => me_69.run(1)), attempt(() => me_69.run(0)), attempt(() => me_69.run(1))]);
// obj-in
class Me_70 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v70 = { x: 1 };
        return "x" in v70;
      default:
        return "x" in v70;
    }
  }
}
const me_70 = new Me_70();
check(70, [attempt(() => me_70.run(1)), attempt(() => me_70.run(0)), attempt(() => me_70.run(1))]);
// typeof-num
class Me_71 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v71 = 3;
        return typeof v71;
      default:
        return typeof v71;
    }
  }
}
const me_71 = new Me_71();
check(71, [attempt(() => me_71.run(1)), attempt(() => me_71.run(0)), attempt(() => me_71.run(1))]);
// typeof-str
class Me_72 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v72 = "s";
        return typeof v72;
      default:
        return typeof v72;
    }
  }
}
const me_72 = new Me_72();
check(72, [attempt(() => me_72.run(1)), attempt(() => me_72.run(0)), attempt(() => me_72.run(1))]);
// typeof-fn
class Me_73 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v73 = named;
        return typeof v73;
      default:
        return typeof v73;
    }
  }
}
const me_73 = new Me_73();
check(73, [attempt(() => me_73.run(1)), attempt(() => me_73.run(0)), attempt(() => me_73.run(1))]);
// typeof-arrow
class Me_74 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v74 = () => 1;
        return typeof v74;
      default:
        return typeof v74;
    }
  }
}
const me_74 = new Me_74();
check(74, [attempt(() => me_74.run(1)), attempt(() => me_74.run(0)), attempt(() => me_74.run(1))]);
// typeof-obj
class Me_75 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v75 = { x: 1 };
        return typeof v75;
      default:
        return typeof v75;
    }
  }
}
const me_75 = new Me_75();
check(75, [attempt(() => me_75.run(1)), attempt(() => me_75.run(0)), attempt(() => me_75.run(1))]);
// typeof-class
class Me_76 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v76 = Point;
        return typeof v76;
      default:
        return typeof v76;
    }
  }
}
const me_76 = new Me_76();
check(76, [attempt(() => me_76.run(1)), attempt(() => me_76.run(0)), attempt(() => me_76.run(1))]);
// typeof-eq
class Me_77 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v77 = named;
        return typeof v77 === "function";
      default:
        return typeof v77 === "function";
    }
  }
}
const me_77 = new Me_77();
check(77, [attempt(() => me_77.run(1)), attempt(() => me_77.run(0)), attempt(() => me_77.run(1))]);
// typeof-eq-num
class Me_78 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v78 = 3;
        return typeof v78 === "number";
      default:
        return typeof v78 === "number";
    }
  }
}
const me_78 = new Me_78();
check(78, [attempt(() => me_78.run(1)), attempt(() => me_78.run(0)), attempt(() => me_78.run(1))]);
// typeof-undef
class Me_79 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v79 = undefined;
        return typeof v79;
      default:
        return typeof v79;
    }
  }
}
const me_79 = new Me_79();
check(79, [attempt(() => me_79.run(1)), attempt(() => me_79.run(0)), attempt(() => me_79.run(1))]);
// num-value
class Me_80 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v80 = 3;
        return v80;
      default:
        return v80;
    }
  }
}
const me_80 = new Me_80();
check(80, [attempt(() => me_80.run(1)), attempt(() => me_80.run(0)), attempt(() => me_80.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
