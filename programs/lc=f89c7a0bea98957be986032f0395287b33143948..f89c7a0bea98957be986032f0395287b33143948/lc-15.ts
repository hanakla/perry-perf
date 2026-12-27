const want: Record<number, string> = {"281":"!ReferenceError|n3|!ReferenceError|n3","282":"!ReferenceError|n1|!ReferenceError|n1","283":"!ReferenceError|n7|!ReferenceError|n7","284":"!ReferenceError|n3|!ReferenceError|n3","285":"!ReferenceError|n3|!ReferenceError|n3","286":"!ReferenceError|n1|!ReferenceError|n1","287":"!ReferenceError|n7|!ReferenceError|n7","288":"!ReferenceError|n3|!ReferenceError|n3","289":"!ReferenceError|!RangeError|!ReferenceError|!RangeError","290":"!ReferenceError|n7|!ReferenceError|n7","291":"!ReferenceError|n7|!ReferenceError|n7","292":"!ReferenceError|n7|!ReferenceError|n7","293":"!ReferenceError|n7|!ReferenceError|n7","294":"!ReferenceError|n7|!ReferenceError|n7","295":"!ReferenceError|n7|!ReferenceError|n7","296":"!ReferenceError|n5|!ReferenceError|n5","297":"!ReferenceError|n3|!ReferenceError|n3","298":"!ReferenceError|n4|!ReferenceError|n4","299":"!ReferenceError|n4|!ReferenceError|n4","300":"!ReferenceError|n4|!ReferenceError|n4"};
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
// default-param
function lc_281(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ((a: any = v281) => a)();
    got.push(attempt(f));
    const v281 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(281, lc_281());
// default-param-unused
function lc_282(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ((a: any = v282) => 1)();
    got.push(attempt(f));
    const v282 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(282, lc_282());
// default-fn
function lc_283(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ((f: any = v283) => f(3, 4))();
    got.push(attempt(f));
    const v283 = named;
    got.push(attempt(f));
  }
  return got;
}
check(283, lc_283());
// default-pattern
function lc_284(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { const { a = v284 } = {} as any; return a; })();
    got.push(attempt(f));
    const v284 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(284, lc_284());
// default-pattern-arr
function lc_285(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { const [a = v285] = [] as any[]; return a; })();
    got.push(attempt(f));
    const v285 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(285, lc_285());
// error-cause
function lc_286(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new Error("x", v286).cause;
    got.push(attempt(f));
    const v286 = { cause: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(286, lc_286());
// json-opt
function lc_287(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => JSON.stringify([1], null, v287).length;
    got.push(attempt(f));
    const v287 = 2;
    got.push(attempt(f));
  }
  return got;
}
check(287, lc_287());
// gen
function lc_288(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => [...(function* () { yield v288; })()][0];
    got.push(attempt(f));
    const v288 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(288, lc_288());
// throw
function lc_289(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { throw v289; })();
    got.push(attempt(f));
    const v289 = new RangeError("m");
    got.push(attempt(f));
  }
  return got;
}
check(289, lc_289());
// paren-call
function lc_290(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v290)(3, 4);
    got.push(attempt(f));
    const v290 = named;
    got.push(attempt(f));
  }
  return got;
}
check(290, lc_290());
// seq-call
function lc_291(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (0, v291)(3, 4);
    got.push(attempt(f));
    const v291 = named;
    got.push(attempt(f));
  }
  return got;
}
check(291, lc_291());
// tern-call
function lc_292(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (one ? v292 : id)(3, 4);
    got.push(attempt(f));
    const v292 = named;
    got.push(attempt(f));
  }
  return got;
}
check(292, lc_292());
// as-call
function lc_293(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v293 as any)(3, 4);
    got.push(attempt(f));
    const v293 = named;
    got.push(attempt(f));
  }
  return got;
}
check(293, lc_293());
// fn-prop
function lc_294(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v294.f(3, 4);
    got.push(attempt(f));
    const v294 = { f: named };
    got.push(attempt(f));
  }
  return got;
}
check(294, lc_294());
// fn-prop-spread
function lc_295(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v295.f(...pair);
    got.push(attempt(f));
    const v295 = { f: named };
    got.push(attempt(f));
  }
  return got;
}
check(295, lc_295());
// let-set
function lc_296(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v296 = 5);
    got.push(attempt(f));
    let v296 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(296, lc_296());
// let-inc
function lc_297(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v297++;
    got.push(attempt(f));
    let v297 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(297, lc_297());
// let-preinc
function lc_298(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ++v298;
    got.push(attempt(f));
    let v298 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(298, lc_298());
// let-add
function lc_299(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v299 += 1);
    got.push(attempt(f));
    let v299 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(299, lc_299());
// let-read
function lc_300(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v300 + 1;
    got.push(attempt(f));
    let v300 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(300, lc_300());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
