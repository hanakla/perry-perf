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
function cl_201(): string[] {
  const f = (): any => v201.size;
  const early = attempt(f);
  const v201 = new Set([1]);
  return [early, attempt(f)];
}
check(201, cl_201());
// weakmap
function cl_202(): string[] {
  const f = (): any => v202.has({});
  const early = attempt(f);
  const v202 = new WeakMap();
  return [early, attempt(f)];
}
check(202, cl_202());
// big-add
function cl_203(): string[] {
  const f = (): any => v203 + 1n;
  const early = attempt(f);
  const v203 = 5n;
  return [early, attempt(f)];
}
check(203, cl_203());
// big-eq
function cl_204(): string[] {
  const f = (): any => v204 === 5n;
  const early = attempt(f);
  const v204 = 5n;
  return [early, attempt(f)];
}
check(204, cl_204());
// big-value
function cl_205(): string[] {
  const f = (): any => v205;
  const early = attempt(f);
  const v205 = 5n;
  return [early, attempt(f)];
}
check(205, cl_205());
// re-test
function cl_206(): string[] {
  const f = (): any => v206.test("a");
  const early = attempt(f);
  const v206 = /a/;
  return [early, attempt(f)];
}
check(206, cl_206());
// re-exec
function cl_207(): string[] {
  const f = (): any => v207.exec("a")!.length;
  const early = attempt(f);
  const v207 = /a/;
  return [early, attempt(f)];
}
check(207, cl_207());
// re-replace
function cl_208(): string[] {
  const f = (): any => "cat".replace(v208, "u");
  const early = attempt(f);
  const v208 = /a/;
  return [early, attempt(f)];
}
check(208, cl_208());
// re-source
function cl_209(): string[] {
  const f = (): any => v209.source;
  const early = attempt(f);
  const v209 = /a/;
  return [early, attempt(f)];
}
check(209, cl_209());
// date
function cl_210(): string[] {
  const f = (): any => v210.getTime();
  const early = attempt(f);
  const v210 = new Date(5);
  return [early, attempt(f)];
}
check(210, cl_210());
// err
function cl_211(): string[] {
  const f = (): any => v211.message;
  const early = attempt(f);
  const v211 = new Error("m");
  return [early, attempt(f)];
}
check(211, cl_211());
// proxy
function cl_212(): string[] {
  const f = (): any => v212.x;
  const early = attempt(f);
  const v212 = new Proxy({ x: 1 }, {});
  return [early, attempt(f)];
}
check(212, cl_212());
// weakref
function cl_213(): string[] {
  const f = (): any => typeof v213.deref();
  const early = attempt(f);
  const v213 = new WeakRef(table);
  return [early, attempt(f)];
}
check(213, cl_213());
// b-keys
function cl_214(): string[] {
  const f = (): any => v214({ a: 1 }).length;
  const early = attempt(f);
  const v214 = Object.keys;
  return [early, attempt(f)];
}
check(214, cl_214());
// b-hasown
function cl_215(): string[] {
  const f = (): any => v215({ a: 1 }, "a");
  const early = attempt(f);
  const v215 = Object.hasOwn;
  return [early, attempt(f)];
}
check(215, cl_215());
// b-defprop
function cl_216(): string[] {
  const f = (): any => typeof v216({}, "a", { value: 1 });
  const early = attempt(f);
  const v216 = Object.defineProperty;
  return [early, attempt(f)];
}
check(216, cl_216());
// b-freeze
function cl_217(): string[] {
  const f = (): any => typeof v217({});
  const early = attempt(f);
  const v217 = Object.freeze;
  return [early, attempt(f)];
}
check(217, cl_217());
// b-assign
function cl_218(): string[] {
  const f = (): any => typeof v218({}, {});
  const early = attempt(f);
  const v218 = Object.assign;
  return [early, attempt(f)];
}
check(218, cl_218());
// b-isarray
function cl_219(): string[] {
  const f = (): any => v219([]);
  const early = attempt(f);
  const v219 = Array.isArray;
  return [early, attempt(f)];
}
check(219, cl_219());
// b-arrayfrom
function cl_220(): string[] {
  const f = (): any => v220([1, 2]).length;
  const early = attempt(f);
  const v220 = Array.from;
  return [early, attempt(f)];
}
check(220, cl_220());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
