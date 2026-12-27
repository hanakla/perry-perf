const want: Record<number, string> = {"141":"sx1ax|!ReferenceError|sx1ax","142":"n1|!ReferenceError|n1","143":"btrue|!ReferenceError|btrue","144":"n4|!ReferenceError|n4","145":"n2|!ReferenceError|n2","146":"n2|!ReferenceError|n2","147":"n5|!ReferenceError|n5","148":"ssymbol|!ReferenceError|ssymbol","149":"sfunction|!ReferenceError|sfunction","150":"bfalse|!ReferenceError|bfalse","151":"n1|!ReferenceError|n1","152":"btrue|!ReferenceError|btrue","153":"n1|!ReferenceError|n1","154":"btrue|!ReferenceError|btrue","155":"n2|!ReferenceError|n2","156":"n2|!ReferenceError|n2","157":"btrue|!ReferenceError|btrue","158":"n1|!ReferenceError|n1","159":"btrue|!ReferenceError|btrue","160":"btrue|!ReferenceError|btrue"};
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
function lp_141(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(141, lp_141());
// str-forin
function lp_142(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(142, lp_142());
// str-cmp
function lp_143(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(143, lp_143());
// str-arrkey
function lp_144(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(144, lp_144());
// str-classget
function lp_145(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(145, lp_145());
// str-classset
function lp_146(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(146, lp_146());
// str-localset
function lp_147(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(147, lp_147());
// sym-value
function lp_148(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(148, lp_148());
// sym-key
function lp_149(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(149, lp_149());
// bool-not
function lp_150(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(150, lp_150());
// bool-and
function lp_151(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(151, lp_151());
// bool-or
function lp_152(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(152, lp_152());
// bool-tern
function lp_153(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(153, lp_153());
// bool-eq
function lp_154(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(154, lp_154());
// bool-if
function lp_155(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(155, lp_155());
// bool-while
function lp_156(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(156, lp_156());
// null-eq
function lp_157(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(157, lp_157());
// null-coal
function lp_158(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(158, lp_158());
// null-loose
function lp_159(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(159, lp_159());
// undef-eq
function lp_160(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(160, lp_160());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
