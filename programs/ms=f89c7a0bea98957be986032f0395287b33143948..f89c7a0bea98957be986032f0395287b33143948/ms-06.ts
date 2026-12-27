const want: Record<number, string> = {"101":"!ReferenceError|n15|!ReferenceError","102":"!ReferenceError|n3|!ReferenceError","103":"!ReferenceError|n3|!ReferenceError","104":"!ReferenceError|n3|!ReferenceError","105":"!ReferenceError|s3.0|!ReferenceError","106":"!ReferenceError|n3|!ReferenceError","107":"!ReferenceError|s3|!ReferenceError","108":"!ReferenceError|btrue|!ReferenceError","109":"!ReferenceError|n3|!ReferenceError","110":"!ReferenceError|n1|!ReferenceError","111":"!ReferenceError|n1|!ReferenceError","112":"!ReferenceError|n2|!ReferenceError","113":"!ReferenceError|n9|!ReferenceError","114":"!ReferenceError|n3|!ReferenceError","115":"!ReferenceError|n3|!ReferenceError","116":"!ReferenceError|n8|!ReferenceError","117":"!ReferenceError|sx|!ReferenceError","118":"!ReferenceError|sxb|!ReferenceError","119":"!ReferenceError|sbx|!ReferenceError","120":"!ReferenceError|snx|!ReferenceError"};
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
// num-imul
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v101 = 3;
          got.push(show(Math.imul(v101, 5)));
          break;
        default:
          got.push(show(Math.imul(v101, 5)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(101, got);
}
// num-math
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v102 = 3;
          got.push(show(Math.max(v102, 1)));
          break;
        default:
          got.push(show(Math.max(v102, 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(102, got);
}
// num-floor
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v103 = 3;
          got.push(show(Math.floor(v103)));
          break;
        default:
          got.push(show(Math.floor(v103)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(103, got);
}
// num-abs
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v104 = 3;
          got.push(show(Math.abs(v104)));
          break;
        default:
          got.push(show(Math.abs(v104)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(104, got);
}
// num-tofixed
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v105 = 3;
          got.push(show(v105.toFixed(1)));
          break;
        default:
          got.push(show(v105.toFixed(1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(105, got);
}
// num-number
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v106 = 3;
          got.push(show(Number(v106)));
          break;
        default:
          got.push(show(Number(v106)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(106, got);
}
// num-string
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v107 = 3;
          got.push(show(String(v107)));
          break;
        default:
          got.push(show(String(v107)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(107, got);
}
// num-isint
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v108 = 3;
          got.push(show(Number.isInteger(v108)));
          break;
        default:
          got.push(show(Number.isInteger(v108)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(108, got);
}
// num-loop
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v109 = 3;
          got.push(show((() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })()));
          break;
        default:
          got.push(show((() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(109, got);
}
// num-switch
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v110 = 3;
          got.push(show((() => { switch (3 as number) { case v110: return 1; default: return 2; } })()));
          break;
        default:
          got.push(show((() => { switch (3 as number) { case v110: return 1; default: return 2; } })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(110, got);
}
// num-switch2
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v111 = 3;
          got.push(show((() => { switch (v111 as number) { case 3: return 1; default: return 2; } })()));
          break;
        default:
          got.push(show((() => { switch (v111 as number) { case 3: return 1; default: return 2; } })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(111, got);
}
// num-u8
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v112 = 1;
          got.push(show(bytes[v112]));
          break;
        default:
          got.push(show(bytes[v112]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(112, got);
}
// num-u8set
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v113 = 1;
          got.push(show((bytes[v113] = 9)));
          break;
        default:
          got.push(show((bytes[v113] = 9)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(113, got);
}
// num-newarr
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v114 = 3;
          got.push(show(new Array(v114).length));
          break;
        default:
          got.push(show(new Array(v114).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(114, got);
}
// num-newu8
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v115 = 3;
          got.push(show(new Uint8Array(v115).length));
          break;
        default:
          got.push(show(new Uint8Array(v115).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(115, got);
}
// num-pow
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v116 = 3;
          got.push(show(2 ** v116));
          break;
        default:
          got.push(show(2 ** v116));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(116, got);
}
// str-value
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v117 = "x";
          got.push(show(v117));
          break;
        default:
          got.push(show(v117));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(117, got);
}
// str-add
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v118 = "x";
          got.push(show(v118 + "b"));
          break;
        default:
          got.push(show(v118 + "b"));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(118, got);
}
// str-addl
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v119 = "x";
          got.push(show("b" + v119));
          break;
        default:
          got.push(show("b" + v119));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(119, got);
}
// str-tpl
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v120 = "x";
          got.push(show(`n${v120}`));
          break;
        default:
          got.push(show(`n${v120}`));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(120, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
