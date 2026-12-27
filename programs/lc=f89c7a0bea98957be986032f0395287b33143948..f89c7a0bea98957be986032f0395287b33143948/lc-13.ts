const want: Record<number, string> = {"241":"!ReferenceError|btrue|!ReferenceError|btrue","242":"!ReferenceError|s[object Number]|!ReferenceError|s[object Number]","243":"!ReferenceError|sA|!ReferenceError|sA","244":"!ReferenceError|sfunction|!ReferenceError|sfunction","245":"!ReferenceError|sobject|!ReferenceError|sobject","246":"!ReferenceError|ssymbol|!ReferenceError|ssymbol","247":"!ReferenceError|sfunction|!ReferenceError|sfunction","248":"!ReferenceError|n2|!ReferenceError|n2","249":"!ReferenceError|sfunction|!ReferenceError|sfunction","250":"!ReferenceError|n3|!ReferenceError|n3","251":"!ReferenceError|n1|!ReferenceError|n1","252":"!ReferenceError|n1|!ReferenceError|n1","253":"!ReferenceError|n1|!ReferenceError|n1","254":"!ReferenceError|n1|!ReferenceError|n1","255":"!ReferenceError|n1|!ReferenceError|n1","256":"!ReferenceError|n1|!ReferenceError|n1","257":"!ReferenceError|n1|!ReferenceError|n1","258":"!ReferenceError|n11|!ReferenceError|n11","259":"!ReferenceError|n5|!ReferenceError|n5","260":"!ReferenceError|uundefined|!ReferenceError|uundefined"};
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
// b-hop
function lc_241(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v241.call({ a: 1 }, "a");
    got.push(attempt(f));
    const v241 = Object.prototype.hasOwnProperty;
    got.push(attempt(f));
  }
  return got;
}
check(241, lc_241());
// b-tostr
function lc_242(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v242.call(1);
    got.push(attempt(f));
    const v242 = Object.prototype.toString;
    got.push(attempt(f));
  }
  return got;
}
check(242, lc_242());
// b-fromcc
function lc_243(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v243(65);
    got.push(attempt(f));
    const v243 = String.fromCharCode;
    got.push(attempt(f));
  }
  return got;
}
check(243, lc_243());
// b-log
function lc_244(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v244.log;
    got.push(attempt(f));
    const v244 = console;
    got.push(attempt(f));
  }
  return got;
}
check(244, lc_244());
// b-promise
function lc_245(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v245.resolve(1);
    got.push(attempt(f));
    const v245 = Promise;
    got.push(attempt(f));
  }
  return got;
}
check(245, lc_245());
// b-symbol
function lc_246(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v246("a");
    got.push(attempt(f));
    const v246 = Symbol;
    got.push(attempt(f));
  }
  return got;
}
check(246, lc_246());
// p-proto-method
function lc_247(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v247.get;
    got.push(attempt(f));
    const v247 = Point.prototype;
    got.push(attempt(f));
  }
  return got;
}
check(247, lc_247());
// p-proto-call
function lc_248(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v248.call(point);
    got.push(attempt(f));
    const v248 = Point.prototype.get;
    got.push(attempt(f));
  }
  return got;
}
check(248, lc_248());
// p-arr-proto
function lc_249(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v249.map;
    got.push(attempt(f));
    const v249 = Array.prototype;
    got.push(attempt(f));
  }
  return got;
}
check(249, lc_249());
// pass-id
function lc_250(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => id(v250);
    got.push(attempt(f));
    const v250 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(250, lc_250());
// pass-ignored
function lc_251(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ignore(v251);
    got.push(attempt(f));
    const v251 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(251, lc_251());
// pass-ignored-obj
function lc_252(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ignore(v252);
    got.push(attempt(f));
    const v252 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(252, lc_252());
// pass-ignored-fn
function lc_253(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ignore(v253);
    got.push(attempt(f));
    const v253 = named;
    got.push(attempt(f));
  }
  return got;
}
check(253, lc_253());
// pass-ignored-2
function lc_254(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => second(v254, 1);
    got.push(attempt(f));
    const v254 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(254, lc_254());
// pass-const-arrow
function lc_255(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ignoreArrow(v255);
    got.push(attempt(f));
    const v255 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(255, lc_255());
// pass-method
function lc_256(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => point.ignore(v256);
    got.push(attempt(f));
    const v256 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(256, lc_256());
// pass-empty
function lc_257(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (empty(v257), 1);
    got.push(attempt(f));
    const v257 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(257, lc_257());
// pass-default
function lc_258(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => defaulted(1, v258);
    got.push(attempt(f));
    const v258 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(258, lc_258());
// pass-ctor
function lc_259(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new Point(v259).five();
    got.push(attempt(f));
    const v259 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(259, lc_259());
// void
function lc_260(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => void v260;
    got.push(attempt(f));
    const v260 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(260, lc_260());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
