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
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v281 = 3;
          got.push(show(((a: any = v281) => a)()));
          break;
        default:
          got.push(show(((a: any = v281) => a)()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(281, got);
}
// default-param-unused
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v282 = 3;
          got.push(show(((a: any = v282) => 1)()));
          break;
        default:
          got.push(show(((a: any = v282) => 1)()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(282, got);
}
// default-fn
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v283 = named;
          got.push(show(((f: any = v283) => f(3, 4))()));
          break;
        default:
          got.push(show(((f: any = v283) => f(3, 4))()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(283, got);
}
// default-pattern
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v284 = 3;
          got.push(show((() => { const { a = v284 } = {} as any; return a; })()));
          break;
        default:
          got.push(show((() => { const { a = v284 } = {} as any; return a; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(284, got);
}
// default-pattern-arr
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v285 = 3;
          got.push(show((() => { const [a = v285] = [] as any[]; return a; })()));
          break;
        default:
          got.push(show((() => { const [a = v285] = [] as any[]; return a; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(285, got);
}
// error-cause
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v286 = { cause: 1 };
          got.push(show(new Error("x", v286).cause));
          break;
        default:
          got.push(show(new Error("x", v286).cause));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(286, got);
}
// json-opt
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v287 = 2;
          got.push(show(JSON.stringify([1], null, v287).length));
          break;
        default:
          got.push(show(JSON.stringify([1], null, v287).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(287, got);
}
// gen
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v288 = 3;
          got.push(show([...(function* () { yield v288; })()][0]));
          break;
        default:
          got.push(show([...(function* () { yield v288; })()][0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(288, got);
}
// throw
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v289 = new RangeError("m");
          got.push(show((() => { throw v289; })()));
          break;
        default:
          got.push(show((() => { throw v289; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(289, got);
}
// paren-call
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v290 = named;
          got.push(show((v290)(3, 4)));
          break;
        default:
          got.push(show((v290)(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(290, got);
}
// seq-call
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v291 = named;
          got.push(show((0, v291)(3, 4)));
          break;
        default:
          got.push(show((0, v291)(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(291, got);
}
// tern-call
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v292 = named;
          got.push(show((one ? v292 : id)(3, 4)));
          break;
        default:
          got.push(show((one ? v292 : id)(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(292, got);
}
// as-call
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v293 = named;
          got.push(show((v293 as any)(3, 4)));
          break;
        default:
          got.push(show((v293 as any)(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(293, got);
}
// fn-prop
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v294 = { f: named };
          got.push(show(v294.f(3, 4)));
          break;
        default:
          got.push(show(v294.f(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(294, got);
}
// fn-prop-spread
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v295 = { f: named };
          got.push(show(v295.f(...pair)));
          break;
        default:
          got.push(show(v295.f(...pair)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(295, got);
}
// let-set
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          let v296 = 3;
          got.push(show((v296 = 5)));
          break;
        default:
          got.push(show((v296 = 5)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(296, got);
}
// let-inc
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          let v297 = 3;
          got.push(show(v297++));
          break;
        default:
          got.push(show(v297++));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(297, got);
}
// let-preinc
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          let v298 = 3;
          got.push(show(++v298));
          break;
        default:
          got.push(show(++v298));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(298, got);
}
// let-add
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          let v299 = 3;
          got.push(show((v299 += 1)));
          break;
        default:
          got.push(show((v299 += 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(299, got);
}
// let-read
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          let v300 = 3;
          got.push(show(v300 + 1));
          break;
        default:
          got.push(show(v300 + 1));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(300, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
