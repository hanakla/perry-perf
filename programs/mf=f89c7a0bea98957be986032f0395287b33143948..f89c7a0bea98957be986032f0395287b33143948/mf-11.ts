const want: Record<number, string> = {"201":"!ReferenceError|n1","202":"!ReferenceError|bfalse","203":"!ReferenceError|n6","204":"!ReferenceError|btrue","205":"!ReferenceError|n5","206":"!ReferenceError|btrue","207":"!ReferenceError|n1","208":"!ReferenceError|scut","209":"!ReferenceError|sa","210":"!ReferenceError|n5","211":"!ReferenceError|sm","212":"!ReferenceError|n1","213":"!ReferenceError|sobject","214":"!ReferenceError|n1","215":"!ReferenceError|btrue","216":"!ReferenceError|sobject","217":"!ReferenceError|sobject","218":"!ReferenceError|sobject","219":"!ReferenceError|btrue","220":"!ReferenceError|n2"};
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
const early_201 = attempt(use_201);
const v201 = new Set([1]);
function use_201(): any { return v201.size; }
check(201, [early_201, attempt(use_201)]);
// weakmap
const early_202 = attempt(use_202);
const v202 = new WeakMap();
function use_202(): any { return v202.has({}); }
check(202, [early_202, attempt(use_202)]);
// big-add
const early_203 = attempt(use_203);
const v203 = 5n;
function use_203(): any { return v203 + 1n; }
check(203, [early_203, attempt(use_203)]);
// big-eq
const early_204 = attempt(use_204);
const v204 = 5n;
function use_204(): any { return v204 === 5n; }
check(204, [early_204, attempt(use_204)]);
// big-value
const early_205 = attempt(use_205);
const v205 = 5n;
function use_205(): any { return v205; }
check(205, [early_205, attempt(use_205)]);
// re-test
const early_206 = attempt(use_206);
const v206 = /a/;
function use_206(): any { return v206.test("a"); }
check(206, [early_206, attempt(use_206)]);
// re-exec
const early_207 = attempt(use_207);
const v207 = /a/;
function use_207(): any { return v207.exec("a")!.length; }
check(207, [early_207, attempt(use_207)]);
// re-replace
const early_208 = attempt(use_208);
const v208 = /a/;
function use_208(): any { return "cat".replace(v208, "u"); }
check(208, [early_208, attempt(use_208)]);
// re-source
const early_209 = attempt(use_209);
const v209 = /a/;
function use_209(): any { return v209.source; }
check(209, [early_209, attempt(use_209)]);
// date
const early_210 = attempt(use_210);
const v210 = new Date(5);
function use_210(): any { return v210.getTime(); }
check(210, [early_210, attempt(use_210)]);
// err
const early_211 = attempt(use_211);
const v211 = new Error("m");
function use_211(): any { return v211.message; }
check(211, [early_211, attempt(use_211)]);
// proxy
const early_212 = attempt(use_212);
const v212 = new Proxy({ x: 1 }, {});
function use_212(): any { return v212.x; }
check(212, [early_212, attempt(use_212)]);
// weakref
const early_213 = attempt(use_213);
const v213 = new WeakRef(table);
function use_213(): any { return typeof v213.deref(); }
check(213, [early_213, attempt(use_213)]);
// b-keys
const early_214 = attempt(use_214);
const v214 = Object.keys;
function use_214(): any { return v214({ a: 1 }).length; }
check(214, [early_214, attempt(use_214)]);
// b-hasown
const early_215 = attempt(use_215);
const v215 = Object.hasOwn;
function use_215(): any { return v215({ a: 1 }, "a"); }
check(215, [early_215, attempt(use_215)]);
// b-defprop
const early_216 = attempt(use_216);
const v216 = Object.defineProperty;
function use_216(): any { return typeof v216({}, "a", { value: 1 }); }
check(216, [early_216, attempt(use_216)]);
// b-freeze
const early_217 = attempt(use_217);
const v217 = Object.freeze;
function use_217(): any { return typeof v217({}); }
check(217, [early_217, attempt(use_217)]);
// b-assign
const early_218 = attempt(use_218);
const v218 = Object.assign;
function use_218(): any { return typeof v218({}, {}); }
check(218, [early_218, attempt(use_218)]);
// b-isarray
const early_219 = attempt(use_219);
const v219 = Array.isArray;
function use_219(): any { return v219([]); }
check(219, [early_219, attempt(use_219)]);
// b-arrayfrom
const early_220 = attempt(use_220);
const v220 = Array.from;
function use_220(): any { return v220([1, 2]).length; }
check(220, [early_220, attempt(use_220)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
