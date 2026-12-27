const want: Record<number, string> = {"181":"!ReferenceError|s10-20-30|!ReferenceError","182":"!ReferenceError|n30|!ReferenceError","183":"!ReferenceError|n7|!ReferenceError","184":"!ReferenceError|n2|!ReferenceError","185":"!ReferenceError|n0|!ReferenceError","186":"!ReferenceError|sb|!ReferenceError","187":"!ReferenceError|n1|!ReferenceError","188":"!ReferenceError|n2|!ReferenceError","189":"!ReferenceError|n7|!ReferenceError","190":"!ReferenceError|n2|!ReferenceError","191":"!ReferenceError|n0|!ReferenceError","192":"!ReferenceError|n2|!ReferenceError","193":"!ReferenceError|n2|!ReferenceError","194":"!ReferenceError|n1|!ReferenceError","195":"!ReferenceError|btrue|!ReferenceError","196":"!ReferenceError|n3|!ReferenceError","197":"!ReferenceError|n3|!ReferenceError","198":"!ReferenceError|n1|!ReferenceError","199":"!ReferenceError|btrue|!ReferenceError","200":"!ReferenceError|n2|!ReferenceError"};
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
// arr-join
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v181 = [10, 20, 30];
          got.push(show(v181.join("-")));
          break;
        default:
          got.push(show(v181.join("-")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(181, got);
}
// arr-mathmax
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v182 = [10, 20, 30];
          got.push(show(Math.max(...v182)));
          break;
        default:
          got.push(show(Math.max(...v182)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(182, got);
}
// arr-callspread
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v183 = [3, 4];
          got.push(show(named(...(v183 as [number, number]))));
          break;
        default:
          got.push(show(named(...(v183 as [number, number]))));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(183, got);
}
// arr-pushspread
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v184 = [3, 4];
          got.push(show((() => { const q: number[] = []; q.push(...v184); return q.length; })()));
          break;
        default:
          got.push(show((() => { const q: number[] = []; q.push(...v184); return q.length; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(184, got);
}
// arr-empty
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v185 = [] as any[];
          got.push(show(v185.length));
          break;
        default:
          got.push(show(v185.length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(185, got);
}
// arr-strings
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v186 = ["a", "b"];
          got.push(show(v186[1]));
          break;
        default:
          got.push(show(v186[1]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(186, got);
}
// u8-0
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v187 = new Uint8Array([1, 2]);
          got.push(show(v187[0]));
          break;
        default:
          got.push(show(v187[0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(187, got);
}
// u8-length
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v188 = new Uint8Array([1, 2]);
          got.push(show(v188.length));
          break;
        default:
          got.push(show(v188.length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(188, got);
}
// u8-set
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v189 = new Uint8Array([1, 2]);
          got.push(show((v189[0] = 7)));
          break;
        default:
          got.push(show((v189[0] = 7)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(189, got);
}
// u8-bytelen
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v190 = new Uint8Array([1, 2]);
          got.push(show(v190.byteLength));
          break;
        default:
          got.push(show(v190.byteLength));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(190, got);
}
// f64-0
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v191 = new Float64Array(2);
          got.push(show(v191[0]));
          break;
        default:
          got.push(show(v191[0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(191, got);
}
// map-get
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v192 = new Map([[1, 2]]);
          got.push(show(v192.get(1)));
          break;
        default:
          got.push(show(v192.get(1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(192, got);
}
// map-set
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v193 = new Map([[1, 2]]);
          got.push(show(v193.set(3, 4).size));
          break;
        default:
          got.push(show(v193.set(3, 4).size));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(193, got);
}
// map-size
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v194 = new Map([[1, 2]]);
          got.push(show(v194.size));
          break;
        default:
          got.push(show(v194.size));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(194, got);
}
// map-has
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v195 = new Map([[1, 2]]);
          got.push(show(v195.has(1)));
          break;
        default:
          got.push(show(v195.has(1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(195, got);
}
// map-forof
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v196 = new Map([[1, 2]]);
          got.push(show((() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })()));
          break;
        default:
          got.push(show((() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(196, got);
}
// map-foreach
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v197 = new Map([[1, 2]]);
          got.push(show((() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })()));
          break;
        default:
          got.push(show((() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(197, got);
}
// map-clear
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v198 = new Map([[1, 2]]);
          got.push(show((v198.clear(), 1)));
          break;
        default:
          got.push(show((v198.clear(), 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(198, got);
}
// set-has
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v199 = new Set([1]);
          got.push(show(v199.has(1)));
          break;
        default:
          got.push(show(v199.has(1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(199, got);
}
// set-add
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v200 = new Set([1]);
          got.push(show(v200.add(2).size));
          break;
        default:
          got.push(show(v200.add(2).size));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(200, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
