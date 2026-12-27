const want: Record<number, string> = {"121":"n1|!ReferenceError|n1","122":"btrue|!ReferenceError|btrue","123":"btrue|!ReferenceError|btrue","124":"n1|!ReferenceError|n1","125":"n1|!ReferenceError|n1","126":"n1|!ReferenceError|n1","127":"n1|!ReferenceError|n2","128":"n4|!ReferenceError|n5","129":"btrue|!ReferenceError|btrue","130":"btrue|!ReferenceError|btrue","131":"n7|!ReferenceError|n7","132":"n5|!ReferenceError|n5","133":"s{\"x\":1}|!ReferenceError|s{\"x\":1}","134":"snumber|!ReferenceError|snumber","135":"n120|!ReferenceError|n120","136":"sx|!ReferenceError|sx","137":"sX|!ReferenceError|sX","138":"n2|!ReferenceError|n2","139":"btrue|!ReferenceError|btrue","140":"snumber|!ReferenceError|snumber"};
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
function lp_121(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(121, lp_121());
// str-eq
function lp_122(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(122, lp_122());
// str-ne
function lp_123(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(123, lp_123());
// str-get
function lp_124(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(124, lp_124());
// str-set
function lp_125(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(125, lp_125());
// str-set-new
function lp_126(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(126, lp_126());
// str-update
function lp_127(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(127, lp_127());
// str-compound
function lp_128(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(128, lp_128());
// str-delete
function lp_129(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(129, lp_129());
// str-in
function lp_130(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(130, lp_130());
// str-callkey
function lp_131(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(131, lp_131());
// str-optkey
function lp_132(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(132, lp_132());
// str-literal-key
function lp_133(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(133, lp_133());
// str-pattern-key
function lp_134(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(134, lp_134());
// str-charcode
function lp_135(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(135, lp_135());
// str-index
function lp_136(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(136, lp_136());
// str-upper
function lp_137(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(137, lp_137());
// str-spread
function lp_138(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(138, lp_138());
// str-hasown
function lp_139(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(139, lp_139());
// str-reflect
function lp_140(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(140, lp_140());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
