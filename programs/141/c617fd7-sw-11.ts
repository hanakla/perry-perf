const want: Record<number, string> = {"201":"!ReferenceError|n1|!ReferenceError","202":"!ReferenceError|bfalse|!ReferenceError","203":"!ReferenceError|n6|!ReferenceError","204":"!ReferenceError|btrue|!ReferenceError","205":"!ReferenceError|n5|!ReferenceError","206":"!ReferenceError|btrue|!ReferenceError","207":"!ReferenceError|n1|!ReferenceError","208":"!ReferenceError|scut|!ReferenceError","209":"!ReferenceError|sa|!ReferenceError","210":"!ReferenceError|n5|!ReferenceError","211":"!ReferenceError|sm|!ReferenceError","212":"!ReferenceError|n1|!ReferenceError","213":"!ReferenceError|sobject|!ReferenceError","214":"!ReferenceError|n1|!ReferenceError","215":"!ReferenceError|btrue|!ReferenceError","216":"!ReferenceError|sobject|!ReferenceError","217":"!ReferenceError|sobject|!ReferenceError","218":"!ReferenceError|sobject|!ReferenceError","219":"!ReferenceError|btrue|!ReferenceError","220":"!ReferenceError|n2|!ReferenceError"};
const pair: readonly [number, number] = [3, 4];
const one: any = [1];
const scratch: number[] = [1, 2, 3];
const bytes = new Uint8Array([1, 2, 3]);
const rec: any = { x: 1, y: 2 };
const table = { add(a: any, b: any): any { return a + b; } };
let marks = 0;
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
function sw_201(at: number): any {
  switch (at) {
    case 0:
      const v201 = new Set([1]);
      return v201.size;
    default:
      return v201.size;
  }
}
check(201, [attempt(() => sw_201(1)), attempt(() => sw_201(0)), attempt(() => sw_201(1))]);
// weakmap
function sw_202(at: number): any {
  switch (at) {
    case 0:
      const v202 = new WeakMap();
      return v202.has({});
    default:
      return v202.has({});
  }
}
check(202, [attempt(() => sw_202(1)), attempt(() => sw_202(0)), attempt(() => sw_202(1))]);
// big-add
function sw_203(at: number): any {
  switch (at) {
    case 0:
      const v203 = 5n;
      return v203 + 1n;
    default:
      return v203 + 1n;
  }
}
check(203, [attempt(() => sw_203(1)), attempt(() => sw_203(0)), attempt(() => sw_203(1))]);
// big-eq
function sw_204(at: number): any {
  switch (at) {
    case 0:
      const v204 = 5n;
      return v204 === 5n;
    default:
      return v204 === 5n;
  }
}
check(204, [attempt(() => sw_204(1)), attempt(() => sw_204(0)), attempt(() => sw_204(1))]);
// big-value
function sw_205(at: number): any {
  switch (at) {
    case 0:
      const v205 = 5n;
      return v205;
    default:
      return v205;
  }
}
check(205, [attempt(() => sw_205(1)), attempt(() => sw_205(0)), attempt(() => sw_205(1))]);
// re-test
function sw_206(at: number): any {
  switch (at) {
    case 0:
      const v206 = /a/;
      return v206.test("a");
    default:
      return v206.test("a");
  }
}
check(206, [attempt(() => sw_206(1)), attempt(() => sw_206(0)), attempt(() => sw_206(1))]);
// re-exec
function sw_207(at: number): any {
  switch (at) {
    case 0:
      const v207 = /a/;
      return v207.exec("a")!.length;
    default:
      return v207.exec("a")!.length;
  }
}
check(207, [attempt(() => sw_207(1)), attempt(() => sw_207(0)), attempt(() => sw_207(1))]);
// re-replace
function sw_208(at: number): any {
  switch (at) {
    case 0:
      const v208 = /a/;
      return "cat".replace(v208, "u");
    default:
      return "cat".replace(v208, "u");
  }
}
check(208, [attempt(() => sw_208(1)), attempt(() => sw_208(0)), attempt(() => sw_208(1))]);
// re-source
function sw_209(at: number): any {
  switch (at) {
    case 0:
      const v209 = /a/;
      return v209.source;
    default:
      return v209.source;
  }
}
check(209, [attempt(() => sw_209(1)), attempt(() => sw_209(0)), attempt(() => sw_209(1))]);
// date
function sw_210(at: number): any {
  switch (at) {
    case 0:
      const v210 = new Date(5);
      return v210.getTime();
    default:
      return v210.getTime();
  }
}
check(210, [attempt(() => sw_210(1)), attempt(() => sw_210(0)), attempt(() => sw_210(1))]);
// err
function sw_211(at: number): any {
  switch (at) {
    case 0:
      const v211 = new Error("m");
      return v211.message;
    default:
      return v211.message;
  }
}
check(211, [attempt(() => sw_211(1)), attempt(() => sw_211(0)), attempt(() => sw_211(1))]);
// proxy
function sw_212(at: number): any {
  switch (at) {
    case 0:
      const v212 = new Proxy({ x: 1 }, {});
      return v212.x;
    default:
      return v212.x;
  }
}
check(212, [attempt(() => sw_212(1)), attempt(() => sw_212(0)), attempt(() => sw_212(1))]);
// weakref
function sw_213(at: number): any {
  switch (at) {
    case 0:
      const v213 = new WeakRef(table);
      return typeof v213.deref();
    default:
      return typeof v213.deref();
  }
}
check(213, [attempt(() => sw_213(1)), attempt(() => sw_213(0)), attempt(() => sw_213(1))]);
// b-keys
function sw_214(at: number): any {
  switch (at) {
    case 0:
      const v214 = Object.keys;
      return v214({ a: 1 }).length;
    default:
      return v214({ a: 1 }).length;
  }
}
check(214, [attempt(() => sw_214(1)), attempt(() => sw_214(0)), attempt(() => sw_214(1))]);
// b-hasown
function sw_215(at: number): any {
  switch (at) {
    case 0:
      const v215 = Object.hasOwn;
      return v215({ a: 1 }, "a");
    default:
      return v215({ a: 1 }, "a");
  }
}
check(215, [attempt(() => sw_215(1)), attempt(() => sw_215(0)), attempt(() => sw_215(1))]);
// b-defprop
function sw_216(at: number): any {
  switch (at) {
    case 0:
      const v216 = Object.defineProperty;
      return typeof v216({}, "a", { value: 1 });
    default:
      return typeof v216({}, "a", { value: 1 });
  }
}
check(216, [attempt(() => sw_216(1)), attempt(() => sw_216(0)), attempt(() => sw_216(1))]);
// b-freeze
function sw_217(at: number): any {
  switch (at) {
    case 0:
      const v217 = Object.freeze;
      return typeof v217({});
    default:
      return typeof v217({});
  }
}
check(217, [attempt(() => sw_217(1)), attempt(() => sw_217(0)), attempt(() => sw_217(1))]);
// b-assign
function sw_218(at: number): any {
  switch (at) {
    case 0:
      const v218 = Object.assign;
      return typeof v218({}, {});
    default:
      return typeof v218({}, {});
  }
}
check(218, [attempt(() => sw_218(1)), attempt(() => sw_218(0)), attempt(() => sw_218(1))]);
// b-isarray
function sw_219(at: number): any {
  switch (at) {
    case 0:
      const v219 = Array.isArray;
      return v219([]);
    default:
      return v219([]);
  }
}
check(219, [attempt(() => sw_219(1)), attempt(() => sw_219(0)), attempt(() => sw_219(1))]);
// b-arrayfrom
function sw_220(at: number): any {
  switch (at) {
    case 0:
      const v220 = Array.from;
      return v220([1, 2]).length;
    default:
      return v220([1, 2]).length;
  }
}
check(220, [attempt(() => sw_220(1)), attempt(() => sw_220(0)), attempt(() => sw_220(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
