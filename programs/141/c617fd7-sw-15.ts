const want: Record<number, string> = {"281":"!ReferenceError|n3|!ReferenceError","282":"!ReferenceError|n1|!ReferenceError","283":"!ReferenceError|n7|!ReferenceError","284":"!ReferenceError|n3|!ReferenceError","285":"!ReferenceError|n3|!ReferenceError","286":"!ReferenceError|n1|!ReferenceError","287":"!ReferenceError|n7|!ReferenceError","288":"!ReferenceError|n3|!ReferenceError","289":"!ReferenceError|!RangeError|!ReferenceError","290":"!ReferenceError|n7|!ReferenceError","291":"!ReferenceError|n7|!ReferenceError","292":"!ReferenceError|n7|!ReferenceError","293":"!ReferenceError|n7|!ReferenceError","294":"!ReferenceError|n7|!ReferenceError","295":"!ReferenceError|n7|!ReferenceError","296":"!ReferenceError|n5|!ReferenceError","297":"!ReferenceError|n3|!ReferenceError","298":"!ReferenceError|n4|!ReferenceError","299":"!ReferenceError|n4|!ReferenceError","300":"!ReferenceError|n4|!ReferenceError"};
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
function sw_281(at: number): any {
  switch (at) {
    case 0:
      const v281 = 3;
      return ((a: any = v281) => a)();
    default:
      return ((a: any = v281) => a)();
  }
}
check(281, [attempt(() => sw_281(1)), attempt(() => sw_281(0)), attempt(() => sw_281(1))]);
// default-param-unused
function sw_282(at: number): any {
  switch (at) {
    case 0:
      const v282 = 3;
      return ((a: any = v282) => 1)();
    default:
      return ((a: any = v282) => 1)();
  }
}
check(282, [attempt(() => sw_282(1)), attempt(() => sw_282(0)), attempt(() => sw_282(1))]);
// default-fn
function sw_283(at: number): any {
  switch (at) {
    case 0:
      const v283 = named;
      return ((f: any = v283) => f(3, 4))();
    default:
      return ((f: any = v283) => f(3, 4))();
  }
}
check(283, [attempt(() => sw_283(1)), attempt(() => sw_283(0)), attempt(() => sw_283(1))]);
// default-pattern
function sw_284(at: number): any {
  switch (at) {
    case 0:
      const v284 = 3;
      return (() => { const { a = v284 } = {} as any; return a; })();
    default:
      return (() => { const { a = v284 } = {} as any; return a; })();
  }
}
check(284, [attempt(() => sw_284(1)), attempt(() => sw_284(0)), attempt(() => sw_284(1))]);
// default-pattern-arr
function sw_285(at: number): any {
  switch (at) {
    case 0:
      const v285 = 3;
      return (() => { const [a = v285] = [] as any[]; return a; })();
    default:
      return (() => { const [a = v285] = [] as any[]; return a; })();
  }
}
check(285, [attempt(() => sw_285(1)), attempt(() => sw_285(0)), attempt(() => sw_285(1))]);
// error-cause
function sw_286(at: number): any {
  switch (at) {
    case 0:
      const v286 = { cause: 1 };
      return new Error("x", v286).cause;
    default:
      return new Error("x", v286).cause;
  }
}
check(286, [attempt(() => sw_286(1)), attempt(() => sw_286(0)), attempt(() => sw_286(1))]);
// json-opt
function sw_287(at: number): any {
  switch (at) {
    case 0:
      const v287 = 2;
      return JSON.stringify([1], null, v287).length;
    default:
      return JSON.stringify([1], null, v287).length;
  }
}
check(287, [attempt(() => sw_287(1)), attempt(() => sw_287(0)), attempt(() => sw_287(1))]);
// gen
function sw_288(at: number): any {
  switch (at) {
    case 0:
      const v288 = 3;
      return [...(function* () { yield v288; })()][0];
    default:
      return [...(function* () { yield v288; })()][0];
  }
}
check(288, [attempt(() => sw_288(1)), attempt(() => sw_288(0)), attempt(() => sw_288(1))]);
// throw
function sw_289(at: number): any {
  switch (at) {
    case 0:
      const v289 = new RangeError("m");
      return (() => { throw v289; })();
    default:
      return (() => { throw v289; })();
  }
}
check(289, [attempt(() => sw_289(1)), attempt(() => sw_289(0)), attempt(() => sw_289(1))]);
// paren-call
function sw_290(at: number): any {
  switch (at) {
    case 0:
      const v290 = named;
      return (v290)(3, 4);
    default:
      return (v290)(3, 4);
  }
}
check(290, [attempt(() => sw_290(1)), attempt(() => sw_290(0)), attempt(() => sw_290(1))]);
// seq-call
function sw_291(at: number): any {
  switch (at) {
    case 0:
      const v291 = named;
      return (0, v291)(3, 4);
    default:
      return (0, v291)(3, 4);
  }
}
check(291, [attempt(() => sw_291(1)), attempt(() => sw_291(0)), attempt(() => sw_291(1))]);
// tern-call
function sw_292(at: number): any {
  switch (at) {
    case 0:
      const v292 = named;
      return (one ? v292 : id)(3, 4);
    default:
      return (one ? v292 : id)(3, 4);
  }
}
check(292, [attempt(() => sw_292(1)), attempt(() => sw_292(0)), attempt(() => sw_292(1))]);
// as-call
function sw_293(at: number): any {
  switch (at) {
    case 0:
      const v293 = named;
      return (v293 as any)(3, 4);
    default:
      return (v293 as any)(3, 4);
  }
}
check(293, [attempt(() => sw_293(1)), attempt(() => sw_293(0)), attempt(() => sw_293(1))]);
// fn-prop
function sw_294(at: number): any {
  switch (at) {
    case 0:
      const v294 = { f: named };
      return v294.f(3, 4);
    default:
      return v294.f(3, 4);
  }
}
check(294, [attempt(() => sw_294(1)), attempt(() => sw_294(0)), attempt(() => sw_294(1))]);
// fn-prop-spread
function sw_295(at: number): any {
  switch (at) {
    case 0:
      const v295 = { f: named };
      return v295.f(...pair);
    default:
      return v295.f(...pair);
  }
}
check(295, [attempt(() => sw_295(1)), attempt(() => sw_295(0)), attempt(() => sw_295(1))]);
// let-set
function sw_296(at: number): any {
  switch (at) {
    case 0:
      let v296 = 3;
      return (v296 = 5);
    default:
      return (v296 = 5);
  }
}
check(296, [attempt(() => sw_296(1)), attempt(() => sw_296(0)), attempt(() => sw_296(1))]);
// let-inc
function sw_297(at: number): any {
  switch (at) {
    case 0:
      let v297 = 3;
      return v297++;
    default:
      return v297++;
  }
}
check(297, [attempt(() => sw_297(1)), attempt(() => sw_297(0)), attempt(() => sw_297(1))]);
// let-preinc
function sw_298(at: number): any {
  switch (at) {
    case 0:
      let v298 = 3;
      return ++v298;
    default:
      return ++v298;
  }
}
check(298, [attempt(() => sw_298(1)), attempt(() => sw_298(0)), attempt(() => sw_298(1))]);
// let-add
function sw_299(at: number): any {
  switch (at) {
    case 0:
      let v299 = 3;
      return (v299 += 1);
    default:
      return (v299 += 1);
  }
}
check(299, [attempt(() => sw_299(1)), attempt(() => sw_299(0)), attempt(() => sw_299(1))]);
// let-read
function sw_300(at: number): any {
  switch (at) {
    case 0:
      let v300 = 3;
      return v300 + 1;
    default:
      return v300 + 1;
  }
}
check(300, [attempt(() => sw_300(1)), attempt(() => sw_300(0)), attempt(() => sw_300(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
