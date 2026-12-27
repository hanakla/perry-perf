const want: Record<number, string> = {"261":"!ReferenceError|n1|!ReferenceError","262":"!ReferenceError|n1|!ReferenceError","263":"!ReferenceError|n1|!ReferenceError","264":"!ReferenceError|n1|!ReferenceError","265":"!ReferenceError|n1|!ReferenceError","266":"!ReferenceError|n1|!ReferenceError","267":"!ReferenceError|n1|!ReferenceError","268":"!ReferenceError|n1|!ReferenceError","269":"!ReferenceError|n1|!ReferenceError","270":"!ReferenceError|n1|!ReferenceError","271":"!ReferenceError|n7|!ReferenceError","272":"!ReferenceError|n4|!ReferenceError","273":"!ReferenceError|n1|!ReferenceError","274":"!ReferenceError|n1|!ReferenceError","275":"!ReferenceError|n3|!ReferenceError","276":"!ReferenceError|n1|!ReferenceError","277":"!ReferenceError|n1|!ReferenceError","278":"!ReferenceError|n1|!ReferenceError","279":"!ReferenceError|bfalse|!ReferenceError","280":"!ReferenceError|n1|!ReferenceError"};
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
// comma
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v261 = 3;
          got.push(show((v261, 1)));
          break;
        default:
          got.push(show((v261, 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(261, got);
}
// comma-fn
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v262 = named;
          got.push(show((v262, 1)));
          break;
        default:
          got.push(show((v262, 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(262, got);
}
// comma-obj
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v263 = { x: 1 };
          got.push(show((v263, 1)));
          break;
        default:
          got.push(show((v263, 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(263, got);
}
// stmt
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v264 = 3;
          got.push(show((() => { v264; return 1; })()));
          break;
        default:
          got.push(show((() => { v264; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(264, got);
}
// stmt-fn
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v265 = named;
          got.push(show((() => { v265; return 1; })()));
          break;
        default:
          got.push(show((() => { v265; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(265, got);
}
// stmt-obj
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v266 = { x: 1 };
          got.push(show((() => { v266.x; return 1; })()));
          break;
        default:
          got.push(show((() => { v266.x; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(266, got);
}
// stmt-arr
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v267 = [1, 2];
          got.push(show((() => { v267.length; v267[0]; return 1; })()));
          break;
        default:
          got.push(show((() => { v267.length; v267[0]; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(267, got);
}
// stmt-unused-let
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v268 = 3;
          got.push(show((() => { const q = v268; return 1; })()));
          break;
        default:
          got.push(show((() => { const q = v268; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(268, got);
}
// stmt-unused-obj
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v269 = { x: 1 };
          got.push(show((() => { const q = v269; return 1; })()));
          break;
        default:
          got.push(show((() => { const q = v269; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(269, got);
}
// stmt-unused-fn
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v270 = named;
          got.push(show((() => { const q = v270; return 1; })()));
          break;
        default:
          got.push(show((() => { const q = v270; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(270, got);
}
// copy-call
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v271 = named;
          got.push(show((() => { const q = v271; return q(3, 4); })()));
          break;
        default:
          got.push(show((() => { const q = v271; return q(3, 4); })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(271, got);
}
// copy-num
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v272 = 3;
          got.push(show((() => { const q = v272; return q + 1; })()));
          break;
        default:
          got.push(show((() => { const q = v272; return q + 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(272, got);
}
// lit-arr
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v273 = 3;
          got.push(show([v273].length));
          break;
        default:
          got.push(show([v273].length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(273, got);
}
// lit-arr0
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v274 = 3;
          got.push(show([v274, 1][1]));
          break;
        default:
          got.push(show([v274, 1][1]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(274, got);
}
// lit-obj
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v275 = 3;
          got.push(show(({ a: v275 }).a));
          break;
        default:
          got.push(show(({ a: v275 }).a));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(275, got);
}
// lit-obj-other
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v276 = 3;
          got.push(show(({ a: v276, b: 1 }).b));
          break;
        default:
          got.push(show(({ a: v276, b: 1 }).b));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(276, got);
}
// lit-obj-short-unused
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v277 = 3;
          got.push(show((() => { const q = { a: v277 }; return 1; })()));
          break;
        default:
          got.push(show((() => { const q = { a: v277 }; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(277, got);
}
// lit-arr-unused
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v278 = 3;
          got.push(show((() => { const q = [v278]; return 1; })()));
          break;
        default:
          got.push(show((() => { const q = [v278]; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(278, got);
}
// and-false
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v279 = 3;
          got.push(show((v279 && false)));
          break;
        default:
          got.push(show((v279 && false)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(279, got);
}
// tern-same
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v280 = 3;
          got.push(show((v280 ? 1 : 1)));
          break;
        default:
          got.push(show((v280 ? 1 : 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(280, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
