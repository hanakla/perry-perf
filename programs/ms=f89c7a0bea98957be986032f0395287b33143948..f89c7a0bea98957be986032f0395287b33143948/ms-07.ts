const want: Record<number, string> = {"121":"!ReferenceError|n1|!ReferenceError","122":"!ReferenceError|btrue|!ReferenceError","123":"!ReferenceError|btrue|!ReferenceError","124":"!ReferenceError|n1|!ReferenceError","125":"!ReferenceError|n1|!ReferenceError","126":"!ReferenceError|n1|!ReferenceError","127":"!ReferenceError|n1|!ReferenceError","128":"!ReferenceError|n3|!ReferenceError","129":"!ReferenceError|btrue|!ReferenceError","130":"!ReferenceError|btrue|!ReferenceError","131":"!ReferenceError|n7|!ReferenceError","132":"!ReferenceError|n3|!ReferenceError","133":"!ReferenceError|s{\"x\":1}|!ReferenceError","134":"!ReferenceError|snumber|!ReferenceError","135":"!ReferenceError|n120|!ReferenceError","136":"!ReferenceError|sx|!ReferenceError","137":"!ReferenceError|sX|!ReferenceError","138":"!ReferenceError|n2|!ReferenceError","139":"!ReferenceError|btrue|!ReferenceError","140":"!ReferenceError|snumber|!ReferenceError"};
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
// str-length
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v121 = "x";
          got.push(show(v121.length));
          break;
        default:
          got.push(show(v121.length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(121, got);
}
// str-eq
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v122 = "x";
          got.push(show(v122 === "x"));
          break;
        default:
          got.push(show(v122 === "x"));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(122, got);
}
// str-ne
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v123 = "x";
          got.push(show((v123 as string) !== "y"));
          break;
        default:
          got.push(show((v123 as string) !== "y"));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(123, got);
}
// str-get
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v124 = "x";
          got.push(show((rec as any)[v124]));
          break;
        default:
          got.push(show((rec as any)[v124]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(124, got);
}
// str-set
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v125 = "x";
          got.push(show(((rec as any)[v125] = 1)));
          break;
        default:
          got.push(show(((rec as any)[v125] = 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(125, got);
}
// str-set-new
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v126 = "w";
          got.push(show((({} as any)[v126] = 1)));
          break;
        default:
          got.push(show((({} as any)[v126] = 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(126, got);
}
// str-update
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v127 = "x";
          got.push(show((rec as any)[v127]++));
          break;
        default:
          got.push(show((rec as any)[v127]++));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(127, got);
}
// str-compound
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v128 = "x";
          got.push(show(((rec as any)[v128] += 1)));
          break;
        default:
          got.push(show(((rec as any)[v128] += 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(128, got);
}
// str-delete
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v129 = "nope";
          got.push(show(delete (rec as any)[v129]));
          break;
        default:
          got.push(show(delete (rec as any)[v129]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(129, got);
}
// str-in
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v130 = "x";
          got.push(show(v130 in rec));
          break;
        default:
          got.push(show(v130 in rec));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(130, got);
}
// str-callkey
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v131 = "add";
          got.push(show((table as any)[v131](3, 4)));
          break;
        default:
          got.push(show((table as any)[v131](3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(131, got);
}
// str-optkey
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v132 = "x";
          got.push(show((rec as any)?.[v132]));
          break;
        default:
          got.push(show((rec as any)?.[v132]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(132, got);
}
// str-literal-key
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v133 = "x";
          got.push(show(JSON.stringify({ [v133]: 1 })));
          break;
        default:
          got.push(show(JSON.stringify({ [v133]: 1 })));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(133, got);
}
// str-pattern-key
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v134 = "x";
          got.push(show((() => { const { [v134]: q } = rec as any; return typeof q; })()));
          break;
        default:
          got.push(show((() => { const { [v134]: q } = rec as any; return typeof q; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(134, got);
}
// str-charcode
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v135 = "x";
          got.push(show(v135.charCodeAt(0)));
          break;
        default:
          got.push(show(v135.charCodeAt(0)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(135, got);
}
// str-index
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v136 = "x";
          got.push(show(v136[0]));
          break;
        default:
          got.push(show(v136[0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(136, got);
}
// str-upper
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v137 = "x";
          got.push(show(v137.toUpperCase()));
          break;
        default:
          got.push(show(v137.toUpperCase()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(137, got);
}
// str-spread
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v138 = "xy";
          got.push(show([...v138].length));
          break;
        default:
          got.push(show([...v138].length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(138, got);
}
// str-hasown
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v139 = "x";
          got.push(show(Object.hasOwn(rec, v139)));
          break;
        default:
          got.push(show(Object.hasOwn(rec, v139)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(139, got);
}
// str-reflect
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v140 = "x";
          got.push(show(typeof Reflect.get(rec, v140)));
          break;
        default:
          got.push(show(typeof Reflect.get(rec, v140)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(140, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
