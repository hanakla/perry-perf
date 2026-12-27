const want: Record<number, string> = {"81":"n4|!ReferenceError|n4","82":"n6|!ReferenceError|n6","83":"n3|!ReferenceError|n3","84":"n1|!ReferenceError|n1","85":"n8|!ReferenceError|n8","86":"btrue|!ReferenceError|btrue","87":"bfalse|!ReferenceError|bfalse","88":"btrue|!ReferenceError|btrue","89":"n-3|!ReferenceError|n-3","90":"n-4|!ReferenceError|n-4","91":"sn3|!ReferenceError|sn3","92":"n1|!ReferenceError|n1","93":"n1|!ReferenceError|n1","94":"btrue|!ReferenceError|btrue","95":"n0|!ReferenceError|n0","96":"n0|!ReferenceError|n0","97":"n3.5|!ReferenceError|n3.5","98":"n4|!ReferenceError|n4","99":"n5|!ReferenceError|n5","100":"n1|!ReferenceError|n1"};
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
function lp_81(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(81, lp_81());
// num-mul
function lp_82(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(82, lp_82());
// num-or0
function lp_83(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(83, lp_83());
// num-and
function lp_84(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(84, lp_84());
// num-shift
function lp_85(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(85, lp_85());
// num-eq
function lp_86(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(86, lp_86());
// num-ne
function lp_87(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(87, lp_87());
// num-lt
function lp_88(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(88, lp_88());
// num-neg
function lp_89(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(89, lp_89());
// num-not
function lp_90(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(90, lp_90());
// num-tpl
function lp_91(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(91, lp_91());
// num-if
function lp_92(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(92, lp_92());
// num-ifcmp
function lp_93(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(93, lp_93());
// num-self
function lp_94(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(94, lp_94());
// num-sub-self
function lp_95(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(95, lp_95());
// num-mul0
function lp_96(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(96, lp_96());
// num-float
function lp_97(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(97, lp_97());
// num-index
function lp_98(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(98, lp_98());
// num-index-set
function lp_99(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(99, lp_99());
// num-mod
function lp_100(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(100, lp_100());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
