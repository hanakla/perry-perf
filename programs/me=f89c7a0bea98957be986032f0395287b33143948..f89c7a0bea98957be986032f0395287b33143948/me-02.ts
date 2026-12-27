import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"21":"!ReferenceError|n7|!ReferenceError","22":"!ReferenceError|n7|!ReferenceError","23":"!ReferenceError|n7|!ReferenceError","24":"!ReferenceError|n7|!ReferenceError","25":"!ReferenceError|n2|!ReferenceError","26":"!ReferenceError|snamed|!ReferenceError","27":"!ReferenceError|s2,3|!ReferenceError","28":"!ReferenceError|s2,1|!ReferenceError","29":"!ReferenceError|n3|!ReferenceError","30":"!ReferenceError|n7|!ReferenceError","31":"!ReferenceError|n2|!ReferenceError","32":"!ReferenceError|n2|!ReferenceError","33":"!ReferenceError|n1|!ReferenceError","34":"!ReferenceError|n5|!ReferenceError","35":"!ReferenceError|n2|!ReferenceError","36":"!ReferenceError|n1|!ReferenceError","37":"!ReferenceError|n3|!ReferenceError","38":"!ReferenceError|n4|!ReferenceError","39":"!ReferenceError|n7|!ReferenceError","40":"!ReferenceError|sobject|!ReferenceError"};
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
// dot-bind
class Me_21 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v21 = named;
        return v21.bind(null, 3)(4);
      default:
        return v21.bind(null, 3)(4);
    }
  }
}
const me_21 = new Me_21();
check(21, [attempt(() => me_21.run(1)), attempt(() => me_21.run(0)), attempt(() => me_21.run(1))]);
// arrow-dot-call
class Me_22 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v22 = (a: any, b: any) => a + b;
        return v22.call(null, 3, 4);
      default:
        return v22.call(null, 3, 4);
    }
  }
}
const me_22 = new Me_22();
check(22, [attempt(() => me_22.run(1)), attempt(() => me_22.run(0)), attempt(() => me_22.run(1))]);
// arrow-dot-apply
class Me_23 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v23 = (a: any, b: any) => a + b;
        return v23.apply(null, pair as any);
      default:
        return v23.apply(null, pair as any);
    }
  }
}
const me_23 = new Me_23();
check(23, [attempt(() => me_23.run(1)), attempt(() => me_23.run(0)), attempt(() => me_23.run(1))]);
// reflect-apply
class Me_24 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v24 = named;
        return Reflect.apply(v24, null, pair);
      default:
        return Reflect.apply(v24, null, pair);
    }
  }
}
const me_24 = new Me_24();
check(24, [attempt(() => me_24.run(1)), attempt(() => me_24.run(0)), attempt(() => me_24.run(1))]);
// fn-length
class Me_25 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v25 = named;
        return v25.length;
      default:
        return v25.length;
    }
  }
}
const me_25 = new Me_25();
check(25, [attempt(() => me_25.run(1)), attempt(() => me_25.run(0)), attempt(() => me_25.run(1))]);
// fn-name
class Me_26 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v26 = named;
        return v26.name;
      default:
        return v26.name;
    }
  }
}
const me_26 = new Me_26();
check(26, [attempt(() => me_26.run(1)), attempt(() => me_26.run(0)), attempt(() => me_26.run(1))]);
// as-callback
class Me_27 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v27 = named2;
        return [1, 2].map(v27 as any).join();
      default:
        return [1, 2].map(v27 as any).join();
    }
  }
}
const me_27 = new Me_27();
check(27, [attempt(() => me_27.run(1)), attempt(() => me_27.run(0)), attempt(() => me_27.run(1))]);
// sort-callback
class Me_28 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v28 = (a: any, b: any) => b - a;
        return [1, 2].sort(v28).join();
      default:
        return [1, 2].sort(v28).join();
    }
  }
}
const me_28 = new Me_28();
check(28, [attempt(() => me_28.run(1)), attempt(() => me_28.run(0)), attempt(() => me_28.run(1))]);
// tag
class Me_29 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v29 = tagger;
        return v29`a${1}b`;
      default:
        return v29`a${1}b`;
    }
  }
}
const me_29 = new Me_29();
check(29, [attempt(() => me_29.run(1)), attempt(() => me_29.run(0)), attempt(() => me_29.run(1))]);
// alias-of-alias
class Me_30 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v30 = aliasNamed;
        return v30(3, 4);
      default:
        return v30(3, 4);
    }
  }
}
const me_30 = new Me_30();
check(30, [attempt(() => me_30.run(1)), attempt(() => me_30.run(0)), attempt(() => me_30.run(1))]);
// new-class
class Me_31 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v31 = Point;
        return new (v31 as any)(2).x;
      default:
        return new (v31 as any)(2).x;
    }
  }
}
const me_31 = new Me_31();
check(31, [attempt(() => me_31.run(1)), attempt(() => me_31.run(0)), attempt(() => me_31.run(1))]);
// new-class-bare
class Me_32 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v32 = Point;
        return new v32(2).x;
      default:
        return new v32(2).x;
    }
  }
}
const me_32 = new Me_32();
check(32, [attempt(() => me_32.run(1)), attempt(() => me_32.run(0)), attempt(() => me_32.run(1))]);
// new-class-spread
class Me_33 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v33 = Point;
        return new v33(...(one as [number])).x;
      default:
        return new v33(...(one as [number])).x;
    }
  }
}
const me_33 = new Me_33();
check(33, [attempt(() => me_33.run(1)), attempt(() => me_33.run(0)), attempt(() => me_33.run(1))]);
// new-classexpr
class Me_34 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v34 = class { x = 5; };
        return new v34().x;
      default:
        return new v34().x;
    }
  }
}
const me_34 = new Me_34();
check(34, [attempt(() => me_34.run(1)), attempt(() => me_34.run(0)), attempt(() => me_34.run(1))]);
// new-fn
class Me_35 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v35 = OldPoint;
        return new (v35 as any)(2).x;
      default:
        return new (v35 as any)(2).x;
    }
  }
}
const me_35 = new Me_35();
check(35, [attempt(() => me_35.run(1)), attempt(() => me_35.run(0)), attempt(() => me_35.run(1))]);
// new-noargs
class Me_36 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v36 = Point;
        return (new (v36 as any), 1);
      default:
        return (new (v36 as any), 1);
    }
  }
}
const me_36 = new Me_36();
check(36, [attempt(() => me_36.run(1)), attempt(() => me_36.run(0)), attempt(() => me_36.run(1))]);
// static-method
class Me_37 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v37 = Point;
        return v37.make(3).x;
      default:
        return v37.make(3).x;
    }
  }
}
const me_37 = new Me_37();
check(37, [attempt(() => me_37.run(1)), attempt(() => me_37.run(0)), attempt(() => me_37.run(1))]);
// static-field
class Me_38 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v38 = Point;
        return v38.count;
      default:
        return v38.count;
    }
  }
}
const me_38 = new Me_38();
check(38, [attempt(() => me_38.run(1)), attempt(() => me_38.run(0)), attempt(() => me_38.run(1))]);
// static-pure
class Me_39 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v39 = Point;
        return v39.seven();
      default:
        return v39.seven();
    }
  }
}
const me_39 = new Me_39();
check(39, [attempt(() => me_39.run(1)), attempt(() => me_39.run(0)), attempt(() => me_39.run(1))]);
// proto
class Me_40 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v40 = Point;
        return typeof v40.prototype;
      default:
        return typeof v40.prototype;
    }
  }
}
const me_40 = new Me_40();
check(40, [attempt(() => me_40.run(1)), attempt(() => me_40.run(0)), attempt(() => me_40.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
