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
function hf_201(): string[] {
  const early = attempt(use);
  const v201 = new Set([1]);
  function use(): any { return v201.size; }
  return [early, attempt(use)];
}
check(201, hf_201());
// weakmap
function hf_202(): string[] {
  const early = attempt(use);
  const v202 = new WeakMap();
  function use(): any { return v202.has({}); }
  return [early, attempt(use)];
}
check(202, hf_202());
// big-add
function hf_203(): string[] {
  const early = attempt(use);
  const v203 = 5n;
  function use(): any { return v203 + 1n; }
  return [early, attempt(use)];
}
check(203, hf_203());
// big-eq
function hf_204(): string[] {
  const early = attempt(use);
  const v204 = 5n;
  function use(): any { return v204 === 5n; }
  return [early, attempt(use)];
}
check(204, hf_204());
// big-value
function hf_205(): string[] {
  const early = attempt(use);
  const v205 = 5n;
  function use(): any { return v205; }
  return [early, attempt(use)];
}
check(205, hf_205());
// re-test
function hf_206(): string[] {
  const early = attempt(use);
  const v206 = /a/;
  function use(): any { return v206.test("a"); }
  return [early, attempt(use)];
}
check(206, hf_206());
// re-exec
function hf_207(): string[] {
  const early = attempt(use);
  const v207 = /a/;
  function use(): any { return v207.exec("a")!.length; }
  return [early, attempt(use)];
}
check(207, hf_207());
// re-replace
function hf_208(): string[] {
  const early = attempt(use);
  const v208 = /a/;
  function use(): any { return "cat".replace(v208, "u"); }
  return [early, attempt(use)];
}
check(208, hf_208());
// re-source
function hf_209(): string[] {
  const early = attempt(use);
  const v209 = /a/;
  function use(): any { return v209.source; }
  return [early, attempt(use)];
}
check(209, hf_209());
// date
function hf_210(): string[] {
  const early = attempt(use);
  const v210 = new Date(5);
  function use(): any { return v210.getTime(); }
  return [early, attempt(use)];
}
check(210, hf_210());
// err
function hf_211(): string[] {
  const early = attempt(use);
  const v211 = new Error("m");
  function use(): any { return v211.message; }
  return [early, attempt(use)];
}
check(211, hf_211());
// proxy
function hf_212(): string[] {
  const early = attempt(use);
  const v212 = new Proxy({ x: 1 }, {});
  function use(): any { return v212.x; }
  return [early, attempt(use)];
}
check(212, hf_212());
// weakref
function hf_213(): string[] {
  const early = attempt(use);
  const v213 = new WeakRef(table);
  function use(): any { return typeof v213.deref(); }
  return [early, attempt(use)];
}
check(213, hf_213());
// b-keys
function hf_214(): string[] {
  const early = attempt(use);
  const v214 = Object.keys;
  function use(): any { return v214({ a: 1 }).length; }
  return [early, attempt(use)];
}
check(214, hf_214());
// b-hasown
function hf_215(): string[] {
  const early = attempt(use);
  const v215 = Object.hasOwn;
  function use(): any { return v215({ a: 1 }, "a"); }
  return [early, attempt(use)];
}
check(215, hf_215());
// b-defprop
function hf_216(): string[] {
  const early = attempt(use);
  const v216 = Object.defineProperty;
  function use(): any { return typeof v216({}, "a", { value: 1 }); }
  return [early, attempt(use)];
}
check(216, hf_216());
// b-freeze
function hf_217(): string[] {
  const early = attempt(use);
  const v217 = Object.freeze;
  function use(): any { return typeof v217({}); }
  return [early, attempt(use)];
}
check(217, hf_217());
// b-assign
function hf_218(): string[] {
  const early = attempt(use);
  const v218 = Object.assign;
  function use(): any { return typeof v218({}, {}); }
  return [early, attempt(use)];
}
check(218, hf_218());
// b-isarray
function hf_219(): string[] {
  const early = attempt(use);
  const v219 = Array.isArray;
  function use(): any { return v219([]); }
  return [early, attempt(use)];
}
check(219, hf_219());
// b-arrayfrom
function hf_220(): string[] {
  const early = attempt(use);
  const v220 = Array.from;
  function use(): any { return v220([1, 2]).length; }
  return [early, attempt(use)];
}
check(220, hf_220());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
