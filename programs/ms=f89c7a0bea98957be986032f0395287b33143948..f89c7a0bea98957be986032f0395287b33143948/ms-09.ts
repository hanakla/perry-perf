const want: Record<number, string> = {"161":"!ReferenceError|n2|!ReferenceError","162":"!ReferenceError|n1|!ReferenceError","163":"!ReferenceError|btrue|!ReferenceError","164":"!ReferenceError|uundefined|!ReferenceError","165":"!ReferenceError|n10|!ReferenceError","166":"!ReferenceError|n30|!ReferenceError","167":"!ReferenceError|n3|!ReferenceError","168":"!ReferenceError|n5|!ReferenceError","169":"!ReferenceError|n4|!ReferenceError","170":"!ReferenceError|n30|!ReferenceError","171":"!ReferenceError|n3|!ReferenceError","172":"!ReferenceError|s11,21,31|!ReferenceError","173":"!ReferenceError|n60|!ReferenceError","174":"!ReferenceError|n60|!ReferenceError","175":"!ReferenceError|n60|!ReferenceError","176":"!ReferenceError|n30|!ReferenceError","177":"!ReferenceError|btrue|!ReferenceError","178":"!ReferenceError|n20|!ReferenceError","179":"!ReferenceError|n3|!ReferenceError","180":"!ReferenceError|btrue|!ReferenceError"};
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
// undef-if
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v161 = undefined;
          got.push(show((() => { if (v161) return 1; return 2; })()));
          break;
        default:
          got.push(show((() => { if (v161) return 1; return 2; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(161, got);
}
// undef-coal
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v162 = undefined;
          got.push(show(v162 ?? 1));
          break;
        default:
          got.push(show(v162 ?? 1));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(162, got);
}
// undef-not
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v163 = undefined;
          got.push(show(!v163));
          break;
        default:
          got.push(show(!v163));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(163, got);
}
// null-opt
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v164 = null as any;
          got.push(show(v164?.x));
          break;
        default:
          got.push(show(v164?.x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(164, got);
}
// arr-0
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v165 = [10, 20, 30];
          got.push(show(v165[0]));
          break;
        default:
          got.push(show(v165[0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(165, got);
}
// arr-2
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v166 = [10, 20, 30];
          got.push(show(v166[2]));
          break;
        default:
          got.push(show(v166[2]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(166, got);
}
// arr-length
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v167 = [10, 20, 30];
          got.push(show(v167.length));
          break;
        default:
          got.push(show(v167.length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(167, got);
}
// arr-set
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v168 = [10, 20, 30];
          got.push(show((v168[1] = 5)));
          break;
        default:
          got.push(show((v168[1] = 5)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(168, got);
}
// arr-push
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v169 = [10, 20, 30];
          got.push(show(v169.push(4)));
          break;
        default:
          got.push(show(v169.push(4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(169, got);
}
// arr-pop
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v170 = [10, 20, 30];
          got.push(show(v170.pop()));
          break;
        default:
          got.push(show(v170.pop()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(170, got);
}
// arr-spread
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v171 = [10, 20, 30];
          got.push(show([...v171].length));
          break;
        default:
          got.push(show([...v171].length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(171, got);
}
// arr-map
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v172 = [10, 20, 30];
          got.push(show(v172.map((x) => x + 1).join()));
          break;
        default:
          got.push(show(v172.map((x) => x + 1).join()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(172, got);
}
// arr-foreach
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v173 = [10, 20, 30];
          got.push(show((() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })()));
          break;
        default:
          got.push(show((() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(173, got);
}
// arr-forof
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v174 = [10, 20, 30];
          got.push(show((() => { let s = 0; for (const x of v174) s += x; return s; })()));
          break;
        default:
          got.push(show((() => { let s = 0; for (const x of v174) s += x; return s; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(174, got);
}
// arr-for
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v175 = [10, 20, 30];
          got.push(show((() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })()));
          break;
        default:
          got.push(show((() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(175, got);
}
// arr-destruct
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v176 = [10, 20, 30];
          got.push(show((() => { const [a, b] = v176; return a + b; })()));
          break;
        default:
          got.push(show((() => { const [a, b] = v176; return a + b; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(176, got);
}
// arr-includes
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v177 = [10, 20, 30];
          got.push(show(v177.includes(20)));
          break;
        default:
          got.push(show(v177.includes(20)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(177, got);
}
// arr-var-index
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v178 = [10, 20, 30];
          got.push(show(v178[one[0]]));
          break;
        default:
          got.push(show(v178[one[0]]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(178, got);
}
// arr-2d
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v179 = [[1, 2], [3, 4]];
          got.push(show(v179[1][0]));
          break;
        default:
          got.push(show(v179[1][0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(179, got);
}
// arr-isarray
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v180 = [10, 20, 30];
          got.push(show(Array.isArray(v180)));
          break;
        default:
          got.push(show(Array.isArray(v180)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(180, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
