const want: Record<number, string> = {"81":"!ReferenceError|n4|!ReferenceError","82":"!ReferenceError|n6|!ReferenceError","83":"!ReferenceError|n3|!ReferenceError","84":"!ReferenceError|n1|!ReferenceError","85":"!ReferenceError|n8|!ReferenceError","86":"!ReferenceError|btrue|!ReferenceError","87":"!ReferenceError|bfalse|!ReferenceError","88":"!ReferenceError|btrue|!ReferenceError","89":"!ReferenceError|n-3|!ReferenceError","90":"!ReferenceError|n-4|!ReferenceError","91":"!ReferenceError|sn3|!ReferenceError","92":"!ReferenceError|n1|!ReferenceError","93":"!ReferenceError|n1|!ReferenceError","94":"!ReferenceError|btrue|!ReferenceError","95":"!ReferenceError|n0|!ReferenceError","96":"!ReferenceError|n0|!ReferenceError","97":"!ReferenceError|n3.5|!ReferenceError","98":"!ReferenceError|n4|!ReferenceError","99":"!ReferenceError|n5|!ReferenceError","100":"!ReferenceError|n1|!ReferenceError"};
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
// num-add
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v81 = 3;
          got.push(show(v81 + 1));
          break;
        default:
          got.push(show(v81 + 1));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(81, got);
}
// num-mul
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v82 = 3;
          got.push(show(v82 * 2));
          break;
        default:
          got.push(show(v82 * 2));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(82, got);
}
// num-or0
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v83 = 3;
          got.push(show(v83 | 0));
          break;
        default:
          got.push(show(v83 | 0));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(83, got);
}
// num-and
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v84 = 3;
          got.push(show(v84 & 1));
          break;
        default:
          got.push(show(v84 & 1));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(84, got);
}
// num-shift
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v85 = 3;
          got.push(show(1 << v85));
          break;
        default:
          got.push(show(1 << v85));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(85, got);
}
// num-eq
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v86 = 3;
          got.push(show(v86 === 3));
          break;
        default:
          got.push(show(v86 === 3));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(86, got);
}
// num-ne
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v87 = 3;
          got.push(show(v87 !== 3));
          break;
        default:
          got.push(show(v87 !== 3));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(87, got);
}
// num-lt
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v88 = 3;
          got.push(show(v88 < 4));
          break;
        default:
          got.push(show(v88 < 4));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(88, got);
}
// num-neg
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v89 = 3;
          got.push(show(-v89));
          break;
        default:
          got.push(show(-v89));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(89, got);
}
// num-not
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v90 = 3;
          got.push(show(~v90));
          break;
        default:
          got.push(show(~v90));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(90, got);
}
// num-tpl
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v91 = 3;
          got.push(show(`n${v91}`));
          break;
        default:
          got.push(show(`n${v91}`));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(91, got);
}
// num-if
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v92 = 3;
          got.push(show((() => { if (v92) return 1; return 2; })()));
          break;
        default:
          got.push(show((() => { if (v92) return 1; return 2; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(92, got);
}
// num-ifcmp
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v93 = 3;
          got.push(show((() => { if (v93 === 3) return 1; return 2; })()));
          break;
        default:
          got.push(show((() => { if (v93 === 3) return 1; return 2; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(93, got);
}
// num-self
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v94 = 3;
          got.push(show(v94 === v94));
          break;
        default:
          got.push(show(v94 === v94));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(94, got);
}
// num-sub-self
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v95 = 3;
          got.push(show(v95 - v95));
          break;
        default:
          got.push(show(v95 - v95));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(95, got);
}
// num-mul0
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v96 = 3;
          got.push(show(v96 * 0));
          break;
        default:
          got.push(show(v96 * 0));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(96, got);
}
// num-float
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v97 = 2.5;
          got.push(show(v97 + 1));
          break;
        default:
          got.push(show(v97 + 1));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(97, got);
}
// num-index
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v98 = 1;
          got.push(show(pair[v98]));
          break;
        default:
          got.push(show(pair[v98]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(98, got);
}
// num-index-set
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v99 = 1;
          got.push(show((scratch[v99] = 5)));
          break;
        default:
          got.push(show((scratch[v99] = 5)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(99, got);
}
// num-mod
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v100 = 3;
          got.push(show(7 % v100));
          break;
        default:
          got.push(show(7 % v100));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(100, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
