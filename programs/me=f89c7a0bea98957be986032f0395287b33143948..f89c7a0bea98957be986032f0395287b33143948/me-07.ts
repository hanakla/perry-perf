import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"121":"!ReferenceError|n1|!ReferenceError","122":"!ReferenceError|btrue|!ReferenceError","123":"!ReferenceError|btrue|!ReferenceError","124":"!ReferenceError|n1|!ReferenceError","125":"!ReferenceError|n1|!ReferenceError","126":"!ReferenceError|n1|!ReferenceError","127":"!ReferenceError|n1|!ReferenceError","128":"!ReferenceError|n3|!ReferenceError","129":"!ReferenceError|btrue|!ReferenceError","130":"!ReferenceError|btrue|!ReferenceError","131":"!ReferenceError|n7|!ReferenceError","132":"!ReferenceError|n3|!ReferenceError","133":"!ReferenceError|s{\"x\":1}|!ReferenceError","134":"!ReferenceError|snumber|!ReferenceError","135":"!ReferenceError|n120|!ReferenceError","136":"!ReferenceError|sx|!ReferenceError","137":"!ReferenceError|sX|!ReferenceError","138":"!ReferenceError|n2|!ReferenceError","139":"!ReferenceError|btrue|!ReferenceError","140":"!ReferenceError|snumber|!ReferenceError"};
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
// str-length
class Me_121 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v121 = "x";
        return v121.length;
      default:
        return v121.length;
    }
  }
}
const me_121 = new Me_121();
check(121, [attempt(() => me_121.run(1)), attempt(() => me_121.run(0)), attempt(() => me_121.run(1))]);
// str-eq
class Me_122 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v122 = "x";
        return v122 === "x";
      default:
        return v122 === "x";
    }
  }
}
const me_122 = new Me_122();
check(122, [attempt(() => me_122.run(1)), attempt(() => me_122.run(0)), attempt(() => me_122.run(1))]);
// str-ne
class Me_123 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v123 = "x";
        return (v123 as string) !== "y";
      default:
        return (v123 as string) !== "y";
    }
  }
}
const me_123 = new Me_123();
check(123, [attempt(() => me_123.run(1)), attempt(() => me_123.run(0)), attempt(() => me_123.run(1))]);
// str-get
class Me_124 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v124 = "x";
        return (rec as any)[v124];
      default:
        return (rec as any)[v124];
    }
  }
}
const me_124 = new Me_124();
check(124, [attempt(() => me_124.run(1)), attempt(() => me_124.run(0)), attempt(() => me_124.run(1))]);
// str-set
class Me_125 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v125 = "x";
        return ((rec as any)[v125] = 1);
      default:
        return ((rec as any)[v125] = 1);
    }
  }
}
const me_125 = new Me_125();
check(125, [attempt(() => me_125.run(1)), attempt(() => me_125.run(0)), attempt(() => me_125.run(1))]);
// str-set-new
class Me_126 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v126 = "w";
        return (({} as any)[v126] = 1);
      default:
        return (({} as any)[v126] = 1);
    }
  }
}
const me_126 = new Me_126();
check(126, [attempt(() => me_126.run(1)), attempt(() => me_126.run(0)), attempt(() => me_126.run(1))]);
// str-update
class Me_127 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v127 = "x";
        return (rec as any)[v127]++;
      default:
        return (rec as any)[v127]++;
    }
  }
}
const me_127 = new Me_127();
check(127, [attempt(() => me_127.run(1)), attempt(() => me_127.run(0)), attempt(() => me_127.run(1))]);
// str-compound
class Me_128 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v128 = "x";
        return ((rec as any)[v128] += 1);
      default:
        return ((rec as any)[v128] += 1);
    }
  }
}
const me_128 = new Me_128();
check(128, [attempt(() => me_128.run(1)), attempt(() => me_128.run(0)), attempt(() => me_128.run(1))]);
// str-delete
class Me_129 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v129 = "nope";
        return delete (rec as any)[v129];
      default:
        return delete (rec as any)[v129];
    }
  }
}
const me_129 = new Me_129();
check(129, [attempt(() => me_129.run(1)), attempt(() => me_129.run(0)), attempt(() => me_129.run(1))]);
// str-in
class Me_130 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v130 = "x";
        return v130 in rec;
      default:
        return v130 in rec;
    }
  }
}
const me_130 = new Me_130();
check(130, [attempt(() => me_130.run(1)), attempt(() => me_130.run(0)), attempt(() => me_130.run(1))]);
// str-callkey
class Me_131 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v131 = "add";
        return (table as any)[v131](3, 4);
      default:
        return (table as any)[v131](3, 4);
    }
  }
}
const me_131 = new Me_131();
check(131, [attempt(() => me_131.run(1)), attempt(() => me_131.run(0)), attempt(() => me_131.run(1))]);
// str-optkey
class Me_132 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v132 = "x";
        return (rec as any)?.[v132];
      default:
        return (rec as any)?.[v132];
    }
  }
}
const me_132 = new Me_132();
check(132, [attempt(() => me_132.run(1)), attempt(() => me_132.run(0)), attempt(() => me_132.run(1))]);
// str-literal-key
class Me_133 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v133 = "x";
        return JSON.stringify({ [v133]: 1 });
      default:
        return JSON.stringify({ [v133]: 1 });
    }
  }
}
const me_133 = new Me_133();
check(133, [attempt(() => me_133.run(1)), attempt(() => me_133.run(0)), attempt(() => me_133.run(1))]);
// str-pattern-key
class Me_134 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v134 = "x";
        return (() => { const { [v134]: q } = rec as any; return typeof q; })();
      default:
        return (() => { const { [v134]: q } = rec as any; return typeof q; })();
    }
  }
}
const me_134 = new Me_134();
check(134, [attempt(() => me_134.run(1)), attempt(() => me_134.run(0)), attempt(() => me_134.run(1))]);
// str-charcode
class Me_135 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v135 = "x";
        return v135.charCodeAt(0);
      default:
        return v135.charCodeAt(0);
    }
  }
}
const me_135 = new Me_135();
check(135, [attempt(() => me_135.run(1)), attempt(() => me_135.run(0)), attempt(() => me_135.run(1))]);
// str-index
class Me_136 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v136 = "x";
        return v136[0];
      default:
        return v136[0];
    }
  }
}
const me_136 = new Me_136();
check(136, [attempt(() => me_136.run(1)), attempt(() => me_136.run(0)), attempt(() => me_136.run(1))]);
// str-upper
class Me_137 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v137 = "x";
        return v137.toUpperCase();
      default:
        return v137.toUpperCase();
    }
  }
}
const me_137 = new Me_137();
check(137, [attempt(() => me_137.run(1)), attempt(() => me_137.run(0)), attempt(() => me_137.run(1))]);
// str-spread
class Me_138 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v138 = "xy";
        return [...v138].length;
      default:
        return [...v138].length;
    }
  }
}
const me_138 = new Me_138();
check(138, [attempt(() => me_138.run(1)), attempt(() => me_138.run(0)), attempt(() => me_138.run(1))]);
// str-hasown
class Me_139 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v139 = "x";
        return Object.hasOwn(rec, v139);
      default:
        return Object.hasOwn(rec, v139);
    }
  }
}
const me_139 = new Me_139();
check(139, [attempt(() => me_139.run(1)), attempt(() => me_139.run(0)), attempt(() => me_139.run(1))]);
// str-reflect
class Me_140 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v140 = "x";
        return typeof Reflect.get(rec, v140);
      default:
        return typeof Reflect.get(rec, v140);
    }
  }
}
const me_140 = new Me_140();
check(140, [attempt(() => me_140.run(1)), attempt(() => me_140.run(0)), attempt(() => me_140.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
