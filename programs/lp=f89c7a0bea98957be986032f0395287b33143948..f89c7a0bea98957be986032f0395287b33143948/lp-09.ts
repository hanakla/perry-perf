const want: Record<number, string> = {"161":"n2|!ReferenceError|n2","162":"n1|!ReferenceError|n1","163":"btrue|!ReferenceError|btrue","164":"uundefined|!ReferenceError|uundefined","165":"n10|!ReferenceError|n10","166":"n30|!ReferenceError|n30","167":"n3|!ReferenceError|n3","168":"n5|!ReferenceError|n5","169":"n4|!ReferenceError|n4","170":"n30|!ReferenceError|n30","171":"n3|!ReferenceError|n3","172":"s11,21,31|!ReferenceError|s11,21,31","173":"n60|!ReferenceError|n60","174":"n60|!ReferenceError|n60","175":"n60|!ReferenceError|n60","176":"n30|!ReferenceError|n30","177":"btrue|!ReferenceError|btrue","178":"n20|!ReferenceError|n20","179":"n3|!ReferenceError|n3","180":"btrue|!ReferenceError|btrue"};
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
function lp_161(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(161, lp_161());
// undef-coal
function lp_162(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(162, lp_162());
// undef-not
function lp_163(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(163, lp_163());
// null-opt
function lp_164(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(164, lp_164());
// arr-0
function lp_165(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(165, lp_165());
// arr-2
function lp_166(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(166, lp_166());
// arr-length
function lp_167(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(167, lp_167());
// arr-set
function lp_168(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(168, lp_168());
// arr-push
function lp_169(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(169, lp_169());
// arr-pop
function lp_170(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(170, lp_170());
// arr-spread
function lp_171(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(171, lp_171());
// arr-map
function lp_172(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(172, lp_172());
// arr-foreach
function lp_173(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(173, lp_173());
// arr-forof
function lp_174(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(174, lp_174());
// arr-for
function lp_175(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(175, lp_175());
// arr-destruct
function lp_176(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(176, lp_176());
// arr-includes
function lp_177(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(177, lp_177());
// arr-var-index
function lp_178(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(178, lp_178());
// arr-2d
function lp_179(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(179, lp_179());
// arr-isarray
function lp_180(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(180, lp_180());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
