const want: Record<number, string> = {"101":"n15|!ReferenceError|n15","102":"n3|!ReferenceError|n3","103":"n3|!ReferenceError|n3","104":"n3|!ReferenceError|n3","105":"s3.0|!ReferenceError|s3.0","106":"n3|!ReferenceError|n3","107":"s3|!ReferenceError|s3","108":"btrue|!ReferenceError|btrue","109":"n3|!ReferenceError|n3","110":"n1|!ReferenceError|n1","111":"n1|!ReferenceError|n1","112":"n2|!ReferenceError|n2","113":"n9|!ReferenceError|n9","114":"n3|!ReferenceError|n3","115":"n3|!ReferenceError|n3","116":"n8|!ReferenceError|n8","117":"sx|!ReferenceError|sx","118":"sxb|!ReferenceError|sxb","119":"sbx|!ReferenceError|sbx","120":"snx|!ReferenceError|snx"};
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
function lp_101(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(101, lp_101());
// num-math
function lp_102(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(102, lp_102());
// num-floor
function lp_103(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(103, lp_103());
// num-abs
function lp_104(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(104, lp_104());
// num-tofixed
function lp_105(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(105, lp_105());
// num-number
function lp_106(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(106, lp_106());
// num-string
function lp_107(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(107, lp_107());
// num-isint
function lp_108(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(108, lp_108());
// num-loop
function lp_109(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(109, lp_109());
// num-switch
function lp_110(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(110, lp_110());
// num-switch2
function lp_111(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(111, lp_111());
// num-u8
function lp_112(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(112, lp_112());
// num-u8set
function lp_113(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(113, lp_113());
// num-newarr
function lp_114(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(114, lp_114());
// num-newu8
function lp_115(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(115, lp_115());
// num-pow
function lp_116(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(116, lp_116());
// str-value
function lp_117(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(117, lp_117());
// str-add
function lp_118(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(118, lp_118());
// str-addl
function lp_119(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(119, lp_119());
// str-tpl
function lp_120(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(120, lp_120());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
