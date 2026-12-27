const want: Record<number, string> = {"201":"!ReferenceError|n1|!ReferenceError|n1","202":"!ReferenceError|bfalse|!ReferenceError|bfalse","203":"!ReferenceError|n6|!ReferenceError|n6","204":"!ReferenceError|btrue|!ReferenceError|btrue","205":"!ReferenceError|n5|!ReferenceError|n5","206":"!ReferenceError|btrue|!ReferenceError|btrue","207":"!ReferenceError|n1|!ReferenceError|n1","208":"!ReferenceError|scut|!ReferenceError|scut","209":"!ReferenceError|sa|!ReferenceError|sa","210":"!ReferenceError|n5|!ReferenceError|n5","211":"!ReferenceError|sm|!ReferenceError|sm","212":"!ReferenceError|n1|!ReferenceError|n1","213":"!ReferenceError|sobject|!ReferenceError|sobject","214":"!ReferenceError|n1|!ReferenceError|n1","215":"!ReferenceError|btrue|!ReferenceError|btrue","216":"!ReferenceError|sobject|!ReferenceError|sobject","217":"!ReferenceError|sobject|!ReferenceError|sobject","218":"!ReferenceError|sobject|!ReferenceError|sobject","219":"!ReferenceError|btrue|!ReferenceError|btrue","220":"!ReferenceError|n2|!ReferenceError|n2"};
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
function lc_201(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v201.size;
    got.push(attempt(f));
    const v201 = new Set([1]);
    got.push(attempt(f));
  }
  return got;
}
check(201, lc_201());
// weakmap
function lc_202(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v202.has({});
    got.push(attempt(f));
    const v202 = new WeakMap();
    got.push(attempt(f));
  }
  return got;
}
check(202, lc_202());
// big-add
function lc_203(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v203 + 1n;
    got.push(attempt(f));
    const v203 = 5n;
    got.push(attempt(f));
  }
  return got;
}
check(203, lc_203());
// big-eq
function lc_204(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v204 === 5n;
    got.push(attempt(f));
    const v204 = 5n;
    got.push(attempt(f));
  }
  return got;
}
check(204, lc_204());
// big-value
function lc_205(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v205;
    got.push(attempt(f));
    const v205 = 5n;
    got.push(attempt(f));
  }
  return got;
}
check(205, lc_205());
// re-test
function lc_206(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v206.test("a");
    got.push(attempt(f));
    const v206 = /a/;
    got.push(attempt(f));
  }
  return got;
}
check(206, lc_206());
// re-exec
function lc_207(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v207.exec("a")!.length;
    got.push(attempt(f));
    const v207 = /a/;
    got.push(attempt(f));
  }
  return got;
}
check(207, lc_207());
// re-replace
function lc_208(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => "cat".replace(v208, "u");
    got.push(attempt(f));
    const v208 = /a/;
    got.push(attempt(f));
  }
  return got;
}
check(208, lc_208());
// re-source
function lc_209(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v209.source;
    got.push(attempt(f));
    const v209 = /a/;
    got.push(attempt(f));
  }
  return got;
}
check(209, lc_209());
// date
function lc_210(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v210.getTime();
    got.push(attempt(f));
    const v210 = new Date(5);
    got.push(attempt(f));
  }
  return got;
}
check(210, lc_210());
// err
function lc_211(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v211.message;
    got.push(attempt(f));
    const v211 = new Error("m");
    got.push(attempt(f));
  }
  return got;
}
check(211, lc_211());
// proxy
function lc_212(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v212.x;
    got.push(attempt(f));
    const v212 = new Proxy({ x: 1 }, {});
    got.push(attempt(f));
  }
  return got;
}
check(212, lc_212());
// weakref
function lc_213(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v213.deref();
    got.push(attempt(f));
    const v213 = new WeakRef(table);
    got.push(attempt(f));
  }
  return got;
}
check(213, lc_213());
// b-keys
function lc_214(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v214({ a: 1 }).length;
    got.push(attempt(f));
    const v214 = Object.keys;
    got.push(attempt(f));
  }
  return got;
}
check(214, lc_214());
// b-hasown
function lc_215(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v215({ a: 1 }, "a");
    got.push(attempt(f));
    const v215 = Object.hasOwn;
    got.push(attempt(f));
  }
  return got;
}
check(215, lc_215());
// b-defprop
function lc_216(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v216({}, "a", { value: 1 });
    got.push(attempt(f));
    const v216 = Object.defineProperty;
    got.push(attempt(f));
  }
  return got;
}
check(216, lc_216());
// b-freeze
function lc_217(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v217({});
    got.push(attempt(f));
    const v217 = Object.freeze;
    got.push(attempt(f));
  }
  return got;
}
check(217, lc_217());
// b-assign
function lc_218(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v218({}, {});
    got.push(attempt(f));
    const v218 = Object.assign;
    got.push(attempt(f));
  }
  return got;
}
check(218, lc_218());
// b-isarray
function lc_219(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v219([]);
    got.push(attempt(f));
    const v219 = Array.isArray;
    got.push(attempt(f));
  }
  return got;
}
check(219, lc_219());
// b-arrayfrom
function lc_220(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v220([1, 2]).length;
    got.push(attempt(f));
    const v220 = Array.from;
    got.push(attempt(f));
  }
  return got;
}
check(220, lc_220());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
