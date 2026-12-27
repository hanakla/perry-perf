const want: Record<number, string> = {"141":"!ReferenceError|sx1ax|!ReferenceError","142":"!ReferenceError|n1|!ReferenceError","143":"!ReferenceError|btrue|!ReferenceError","144":"!ReferenceError|n4|!ReferenceError","145":"!ReferenceError|n2|!ReferenceError","146":"!ReferenceError|n2|!ReferenceError","147":"!ReferenceError|n5|!ReferenceError","148":"!ReferenceError|ssymbol|!ReferenceError","149":"!ReferenceError|sfunction|!ReferenceError","150":"!ReferenceError|bfalse|!ReferenceError","151":"!ReferenceError|n1|!ReferenceError","152":"!ReferenceError|btrue|!ReferenceError","153":"!ReferenceError|n1|!ReferenceError","154":"!ReferenceError|btrue|!ReferenceError","155":"!ReferenceError|n2|!ReferenceError","156":"!ReferenceError|n2|!ReferenceError","157":"!ReferenceError|btrue|!ReferenceError","158":"!ReferenceError|n1|!ReferenceError","159":"!ReferenceError|btrue|!ReferenceError","160":"!ReferenceError|btrue|!ReferenceError"};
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
// str-concat-chain
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v141 = "x";
          got.push(show(v141 + 1 + "a" + v141));
          break;
        default:
          got.push(show(v141 + 1 + "a" + v141));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(141, got);
}
// str-forin
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v142 = "x";
          got.push(show((() => { let n = 0; for (const c of v142) n++; return n; })()));
          break;
        default:
          got.push(show((() => { let n = 0; for (const c of v142) n++; return n; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(142, got);
}
// str-cmp
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v143 = "x";
          got.push(show(v143 < "y"));
          break;
        default:
          got.push(show(v143 < "y"));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(143, got);
}
// str-arrkey
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v144 = "1";
          got.push(show((pair as any)[v144]));
          break;
        default:
          got.push(show((pair as any)[v144]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(144, got);
}
// str-classget
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v145 = "x";
          got.push(show((point as any)[v145]));
          break;
        default:
          got.push(show((point as any)[v145]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(145, got);
}
// str-classset
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v146 = "x";
          got.push(show(((point as any)[v146] = 2)));
          break;
        default:
          got.push(show(((point as any)[v146] = 2)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(146, got);
}
// str-localset
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v147 = "x";
          got.push(show((() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })()));
          break;
        default:
          got.push(show((() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(147, got);
}
// sym-value
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v148 = Symbol.iterator;
          got.push(show(typeof v148));
          break;
        default:
          got.push(show(typeof v148));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(148, got);
}
// sym-key
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v149 = Symbol.iterator;
          got.push(show(typeof (pair as any)[v149]));
          break;
        default:
          got.push(show(typeof (pair as any)[v149]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(149, got);
}
// bool-not
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v150 = true;
          got.push(show(!v150));
          break;
        default:
          got.push(show(!v150));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(150, got);
}
// bool-and
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v151 = true;
          got.push(show(v151 && 1));
          break;
        default:
          got.push(show(v151 && 1));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(151, got);
}
// bool-or
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v152 = true;
          got.push(show(v152 || 1));
          break;
        default:
          got.push(show(v152 || 1));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(152, got);
}
// bool-tern
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v153 = true;
          got.push(show((v153 ? 1 : 2)));
          break;
        default:
          got.push(show((v153 ? 1 : 2)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(153, got);
}
// bool-eq
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v154 = true;
          got.push(show(v154 === true));
          break;
        default:
          got.push(show(v154 === true));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(154, got);
}
// bool-if
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v155 = false;
          got.push(show((() => { if (v155) return 1; return 2; })()));
          break;
        default:
          got.push(show((() => { if (v155) return 1; return 2; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(155, got);
}
// bool-while
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v156 = false;
          got.push(show((() => { while (v156) {} return 2; })()));
          break;
        default:
          got.push(show((() => { while (v156) {} return 2; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(156, got);
}
// null-eq
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v157 = null;
          got.push(show(v157 === null));
          break;
        default:
          got.push(show(v157 === null));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(157, got);
}
// null-coal
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v158 = null;
          got.push(show(v158 ?? 1));
          break;
        default:
          got.push(show(v158 ?? 1));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(158, got);
}
// null-loose
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v159 = null;
          got.push(show(v159 == undefined));
          break;
        default:
          got.push(show(v159 == undefined));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(159, got);
}
// undef-eq
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v160 = undefined;
          got.push(show(v160 === undefined));
          break;
        default:
          got.push(show(v160 === undefined));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(160, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
