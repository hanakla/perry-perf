import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"1":"!ReferenceError|n7|!ReferenceError","2":"!ReferenceError|nNaN|!ReferenceError","3":"!ReferenceError|n7|!ReferenceError","4":"!ReferenceError|n7/1|!ReferenceError","5":"!ReferenceError|n7|!ReferenceError","6":"!ReferenceError|n7/1|!ReferenceError","7":"!ReferenceError|n10|!ReferenceError","8":"!ReferenceError|n7|!ReferenceError","9":"!ReferenceError|n7|!ReferenceError","10":"!ReferenceError|n7|!ReferenceError","11":"!ReferenceError|n7|!ReferenceError","12":"!ReferenceError|n7|!ReferenceError","13":"!ReferenceError|n7|!ReferenceError","14":"!ReferenceError|n2|!ReferenceError","15":"!ReferenceError|n2|!ReferenceError","16":"!ReferenceError|n2|!ReferenceError","17":"!ReferenceError|n13|!ReferenceError","18":"!ReferenceError|n2|!ReferenceError","19":"!ReferenceError|n7|!ReferenceError","20":"!ReferenceError|n7|!ReferenceError"};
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
// call-decl
class Me_1 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v1 = named;
        return v1(3, 4);
      default:
        return v1(3, 4);
    }
  }
}
const me_1 = new Me_1();
check(1, [attempt(() => me_1.run(1)), attempt(() => me_1.run(0)), attempt(() => me_1.run(1))]);
// call-decl-1
class Me_2 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v2 = named;
        return v2(3);
      default:
        return v2(3);
    }
  }
}
const me_2 = new Me_2();
check(2, [attempt(() => me_2.run(1)), attempt(() => me_2.run(0)), attempt(() => me_2.run(1))]);
// call-decl-3
class Me_3 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v3 = named;
        return v3(3, 4, 5);
      default:
        return v3(3, 4, 5);
    }
  }
}
const me_3 = new Me_3();
check(3, [attempt(() => me_3.run(1)), attempt(() => me_3.run(0)), attempt(() => me_3.run(1))]);
// call-args-first
class Me_4 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v4 = named;
        return v4(mark(), 4);
      default:
        return v4(mark(), 4);
    }
  }
}
const me_4 = new Me_4();
check(4, [attempt(() => me_4.run(1)), attempt(() => me_4.run(0)), attempt(() => me_4.run(1))]);
// call-arrow
class Me_5 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v5 = (a: any, b: any) => a + b;
        return v5(3, 4);
      default:
        return v5(3, 4);
    }
  }
}
const me_5 = new Me_5();
check(5, [attempt(() => me_5.run(1)), attempt(() => me_5.run(0)), attempt(() => me_5.run(1))]);
// call-arrow-args
class Me_6 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v6 = (a: any, b: any) => a + b;
        return v6(mark(), 4);
      default:
        return v6(mark(), 4);
    }
  }
}
const me_6 = new Me_6();
check(6, [attempt(() => me_6.run(1)), attempt(() => me_6.run(0)), attempt(() => me_6.run(1))]);
// call-block-arrow
class Me_7 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v7 = (a: any, b: any) => { const t = a * 2; return t + b; };
        return v7(3, 4);
      default:
        return v7(3, 4);
    }
  }
}
const me_7 = new Me_7();
check(7, [attempt(() => me_7.run(1)), attempt(() => me_7.run(0)), attempt(() => me_7.run(1))]);
// call-fnexpr
class Me_8 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v8 = function (a: any, b: any) { return a + b; };
        return v8(3, 4);
      default:
        return v8(3, 4);
    }
  }
}
const me_8 = new Me_8();
check(8, [attempt(() => me_8.run(1)), attempt(() => me_8.run(0)), attempt(() => me_8.run(1))]);
// call-const-arrow
class Me_9 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v9 = () => 7;
        return v9();
      default:
        return v9();
    }
  }
}
const me_9 = new Me_9();
check(9, [attempt(() => me_9.run(1)), attempt(() => me_9.run(0)), attempt(() => me_9.run(1))]);
// call-method-value
class Me_10 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v10 = table.add;
        return v10(3, 4);
      default:
        return v10(3, 4);
    }
  }
}
const me_10 = new Me_10();
check(10, [attempt(() => me_10.run(1)), attempt(() => me_10.run(0)), attempt(() => me_10.run(1))]);
// call-opt
class Me_11 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v11 = named;
        return v11?.(3, 4);
      default:
        return v11?.(3, 4);
    }
  }
}
const me_11 = new Me_11();
check(11, [attempt(() => me_11.run(1)), attempt(() => me_11.run(0)), attempt(() => me_11.run(1))]);
// spread-decl
class Me_12 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v12 = named;
        return v12(...pair);
      default:
        return v12(...pair);
    }
  }
}
const me_12 = new Me_12();
check(12, [attempt(() => me_12.run(1)), attempt(() => me_12.run(0)), attempt(() => me_12.run(1))]);
// spread-arrow
class Me_13 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v13 = (a: any, b: any) => a + b;
        return v13(...pair);
      default:
        return v13(...pair);
    }
  }
}
const me_13 = new Me_13();
check(13, [attempt(() => me_13.run(1)), attempt(() => me_13.run(0)), attempt(() => me_13.run(1))]);
// spread-rest
class Me_14 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v14 = restful;
        return v14(...pair);
      default:
        return v14(...pair);
    }
  }
}
const me_14 = new Me_14();
check(14, [attempt(() => me_14.run(1)), attempt(() => me_14.run(0)), attempt(() => me_14.run(1))]);
// spread-mixed
class Me_15 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v15 = named;
        return v15(1, ...one);
      default:
        return v15(1, ...one);
    }
  }
}
const me_15 = new Me_15();
check(15, [attempt(() => me_15.run(1)), attempt(() => me_15.run(0)), attempt(() => me_15.run(1))]);
// call-rest
class Me_16 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v16 = restful;
        return v16(3, 4);
      default:
        return v16(3, 4);
    }
  }
}
const me_16 = new Me_16();
check(16, [attempt(() => me_16.run(1)), attempt(() => me_16.run(0)), attempt(() => me_16.run(1))]);
// call-default
class Me_17 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v17 = defaulted;
        return v17(3);
      default:
        return v17(3);
    }
  }
}
const me_17 = new Me_17();
check(17, [attempt(() => me_17.run(1)), attempt(() => me_17.run(0)), attempt(() => me_17.run(1))]);
// call-args-obj
class Me_18 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v18 = counting;
        return v18(3, 4);
      default:
        return v18(3, 4);
    }
  }
}
const me_18 = new Me_18();
check(18, [attempt(() => me_18.run(1)), attempt(() => me_18.run(0)), attempt(() => me_18.run(1))]);
// dot-call
class Me_19 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v19 = named;
        return v19.call(null, 3, 4);
      default:
        return v19.call(null, 3, 4);
    }
  }
}
const me_19 = new Me_19();
check(19, [attempt(() => me_19.run(1)), attempt(() => me_19.run(0)), attempt(() => me_19.run(1))]);
// dot-apply
class Me_20 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v20 = named;
        return v20.apply(null, pair as any);
      default:
        return v20.apply(null, pair as any);
    }
  }
}
const me_20 = new Me_20();
check(20, [attempt(() => me_20.run(1)), attempt(() => me_20.run(0)), attempt(() => me_20.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
