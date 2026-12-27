import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"41":"!ReferenceError|btrue|!ReferenceError","42":"!ReferenceError|btrue|!ReferenceError","43":"!ReferenceError|n2|!ReferenceError","44":"!ReferenceError|n1|!ReferenceError","45":"!ReferenceError|n2|!ReferenceError","46":"!ReferenceError|n5|!ReferenceError","47":"!ReferenceError|n2|!ReferenceError","48":"!ReferenceError|n1|!ReferenceError","49":"!ReferenceError|n1|!ReferenceError","50":"!ReferenceError|n9|!ReferenceError","51":"!ReferenceError|n7|!ReferenceError","52":"!ReferenceError|n7|!ReferenceError","53":"!ReferenceError|n1|!ReferenceError","54":"!ReferenceError|n3|!ReferenceError","55":"!ReferenceError|n9|!ReferenceError","56":"!ReferenceError|n2|!ReferenceError","57":"!ReferenceError|uundefined|!ReferenceError","58":"!ReferenceError|n1|!ReferenceError","59":"!ReferenceError|btrue|!ReferenceError","60":"!ReferenceError|n1|!ReferenceError"};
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
// instanceof-right
class Me_41 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v41 = Point;
        return point instanceof v41;
      default:
        return point instanceof v41;
    }
  }
}
const me_41 = new Me_41();
check(41, [attempt(() => me_41.run(1)), attempt(() => me_41.run(0)), attempt(() => me_41.run(1))]);
// instanceof-left
class Me_42 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v42 = new Point(2);
        return v42 instanceof Point;
      default:
        return v42 instanceof Point;
    }
  }
}
const me_42 = new Me_42();
check(42, [attempt(() => me_42.run(1)), attempt(() => me_42.run(0)), attempt(() => me_42.run(1))]);
// extends
class Me_43 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v43 = Point;
        return new (class extends v43 {})(2).x;
      default:
        return new (class extends v43 {})(2).x;
    }
  }
}
const me_43 = new Me_43();
check(43, [attempt(() => me_43.run(1)), attempt(() => me_43.run(0)), attempt(() => me_43.run(1))]);
// reflect-construct
class Me_44 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v44 = Point;
        return Reflect.construct(v44, one).x;
      default:
        return Reflect.construct(v44, one).x;
    }
  }
}
const me_44 = new Me_44();
check(44, [attempt(() => me_44.run(1)), attempt(() => me_44.run(0)), attempt(() => me_44.run(1))]);
// inst-method
class Me_45 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v45 = new Point(2);
        return v45.get();
      default:
        return v45.get();
    }
  }
}
const me_45 = new Me_45();
check(45, [attempt(() => me_45.run(1)), attempt(() => me_45.run(0)), attempt(() => me_45.run(1))]);
// inst-pure-method
class Me_46 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v46 = new Point(2);
        return v46.five();
      default:
        return v46.five();
    }
  }
}
const me_46 = new Me_46();
check(46, [attempt(() => me_46.run(1)), attempt(() => me_46.run(0)), attempt(() => me_46.run(1))]);
// inst-field
class Me_47 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v47 = new Point(2);
        return v47.x;
      default:
        return v47.x;
    }
  }
}
const me_47 = new Me_47();
check(47, [attempt(() => me_47.run(1)), attempt(() => me_47.run(0)), attempt(() => me_47.run(1))]);
// inst-empty-method
class Me_48 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v48 = new Point(2);
        return (v48.nothing(), 1);
      default:
        return (v48.nothing(), 1);
    }
  }
}
const me_48 = new Me_48();
check(48, [attempt(() => me_48.run(1)), attempt(() => me_48.run(0)), attempt(() => me_48.run(1))]);
// inst-getter
class Me_49 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v49 = new Point(2);
        return v49.half;
      default:
        return v49.half;
    }
  }
}
const me_49 = new Me_49();
check(49, [attempt(() => me_49.run(1)), attempt(() => me_49.run(0)), attempt(() => me_49.run(1))]);
// inst-field-set
class Me_50 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v50 = new Point(2);
        return (v50.x = 9);
      default:
        return (v50.x = 9);
    }
  }
}
const me_50 = new Me_50();
check(50, [attempt(() => me_50.run(1)), attempt(() => me_50.run(0)), attempt(() => me_50.run(1))]);
// obj-method
class Me_51 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v51 = { add(a: any, b: any) { return a + b; } };
        return v51.add(3, 4);
      default:
        return v51.add(3, 4);
    }
  }
}
const me_51 = new Me_51();
check(51, [attempt(() => me_51.run(1)), attempt(() => me_51.run(0)), attempt(() => me_51.run(1))]);
// obj-arrow
class Me_52 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v52 = { add: (a: any, b: any) => a + b };
        return v52.add(3, 4);
      default:
        return v52.add(3, 4);
    }
  }
}
const me_52 = new Me_52();
check(52, [attempt(() => me_52.run(1)), attempt(() => me_52.run(0)), attempt(() => me_52.run(1))]);
// obj-prop
class Me_53 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v53 = { x: 1, y: 2 };
        return v53.x;
      default:
        return v53.x;
    }
  }
}
const me_53 = new Me_53();
check(53, [attempt(() => me_53.run(1)), attempt(() => me_53.run(0)), attempt(() => me_53.run(1))]);
// obj-prop2
class Me_54 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v54 = { x: 1, y: 2 };
        return v54.x + v54.y;
      default:
        return v54.x + v54.y;
    }
  }
}
const me_54 = new Me_54();
check(54, [attempt(() => me_54.run(1)), attempt(() => me_54.run(0)), attempt(() => me_54.run(1))]);
// obj-set
class Me_55 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v55 = { x: 1 };
        return (v55.x = 9);
      default:
        return (v55.x = 9);
    }
  }
}
const me_55 = new Me_55();
check(55, [attempt(() => me_55.run(1)), attempt(() => me_55.run(0)), attempt(() => me_55.run(1))]);
// obj-nested
class Me_56 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v56 = { x: { y: 2 } };
        return v56.x.y;
      default:
        return v56.x.y;
    }
  }
}
const me_56 = new Me_56();
check(56, [attempt(() => me_56.run(1)), attempt(() => me_56.run(0)), attempt(() => me_56.run(1))]);
// obj-miss
class Me_57 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v57 = { x: 1 } as any;
        return v57.zz;
      default:
        return v57.zz;
    }
  }
}
const me_57 = new Me_57();
check(57, [attempt(() => me_57.run(1)), attempt(() => me_57.run(0)), attempt(() => me_57.run(1))]);
// obj-update
class Me_58 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v58 = { x: 1 };
        return v58.x++;
      default:
        return v58.x++;
    }
  }
}
const me_58 = new Me_58();
check(58, [attempt(() => me_58.run(1)), attempt(() => me_58.run(0)), attempt(() => me_58.run(1))]);
// obj-delete
class Me_59 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v59 = { x: 1 } as any;
        return delete v59.x;
      default:
        return delete v59.x;
    }
  }
}
const me_59 = new Me_59();
check(59, [attempt(() => me_59.run(1)), attempt(() => me_59.run(0)), attempt(() => me_59.run(1))]);
// obj-destruct
class Me_60 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v60 = { x: 1 };
        return (() => { const { x } = v60; return x; })();
      default:
        return (() => { const { x } = v60; return x; })();
    }
  }
}
const me_60 = new Me_60();
check(60, [attempt(() => me_60.run(1)), attempt(() => me_60.run(0)), attempt(() => me_60.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
