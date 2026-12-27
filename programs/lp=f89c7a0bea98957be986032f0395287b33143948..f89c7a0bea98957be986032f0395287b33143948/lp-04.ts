const want: Record<number, string> = {"61":"n1|!ReferenceError|n1","62":"n1|!ReferenceError|n1","63":"s{\"x\":1}|!ReferenceError|s{\"x\":1}","64":"n3|!ReferenceError|n3","65":"btrue|!ReferenceError|btrue","66":"bfalse|!ReferenceError|bfalse","67":"bfalse|!ReferenceError|bfalse","68":"n1|!ReferenceError|n1","69":"bfalse|!ReferenceError|bfalse","70":"btrue|!ReferenceError|btrue","71":"snumber|!ReferenceError|snumber","72":"sstring|!ReferenceError|sstring","73":"sfunction|!ReferenceError|sfunction","74":"sfunction|!ReferenceError|sfunction","75":"sobject|!ReferenceError|sobject","76":"sfunction|!ReferenceError|sfunction","77":"btrue|!ReferenceError|btrue","78":"btrue|!ReferenceError|btrue","79":"sundefined|!ReferenceError|sundefined","80":"n3|!ReferenceError|n3"};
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
// obj-spread
function lp_61(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v61 = { x: 1 };
          got.push(show(({ ...v61 }).x));
          break;
        default:
          got.push(show(({ ...v61 }).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(61, lp_61());
// obj-keys
function lp_62(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v62 = { x: 1 };
          got.push(show(Object.keys(v62).length));
          break;
        default:
          got.push(show(Object.keys(v62).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(62, lp_62());
// obj-json
function lp_63(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v63 = { x: 1 };
          got.push(show(JSON.stringify(v63)));
          break;
        default:
          got.push(show(JSON.stringify(v63)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(63, lp_63());
// obj-class-field
function lp_64(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v64 = { Inner: Point };
          got.push(show(new v64.Inner(3).x));
          break;
        default:
          got.push(show(new v64.Inner(3).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(64, lp_64());
// obj-eq-self
function lp_65(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v65 = { x: 1 };
          got.push(show(v65 === v65));
          break;
        default:
          got.push(show(v65 === v65));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(65, lp_65());
// obj-eq
function lp_66(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v66 = { x: 1 };
          got.push(show((v66 as any) === table));
          break;
        default:
          got.push(show((v66 as any) === table));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(66, lp_66());
// obj-eq-null
function lp_67(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v67 = { x: 1 };
          got.push(show((v67 as any) === null));
          break;
        default:
          got.push(show((v67 as any) === null));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(67, lp_67());
// obj-truthy
function lp_68(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v68 = { x: 1 };
          got.push(show((v68 ? 1 : 2)));
          break;
        default:
          got.push(show((v68 ? 1 : 2)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(68, lp_68());
// obj-not
function lp_69(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v69 = { x: 1 };
          got.push(show(!v69));
          break;
        default:
          got.push(show(!v69));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(69, lp_69());
// obj-in
function lp_70(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v70 = { x: 1 };
          got.push(show("x" in v70));
          break;
        default:
          got.push(show("x" in v70));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(70, lp_70());
// typeof-num
function lp_71(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v71 = 3;
          got.push(show(typeof v71));
          break;
        default:
          got.push(show(typeof v71));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(71, lp_71());
// typeof-str
function lp_72(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v72 = "s";
          got.push(show(typeof v72));
          break;
        default:
          got.push(show(typeof v72));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(72, lp_72());
// typeof-fn
function lp_73(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v73 = named;
          got.push(show(typeof v73));
          break;
        default:
          got.push(show(typeof v73));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(73, lp_73());
// typeof-arrow
function lp_74(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v74 = () => 1;
          got.push(show(typeof v74));
          break;
        default:
          got.push(show(typeof v74));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(74, lp_74());
// typeof-obj
function lp_75(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v75 = { x: 1 };
          got.push(show(typeof v75));
          break;
        default:
          got.push(show(typeof v75));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(75, lp_75());
// typeof-class
function lp_76(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v76 = Point;
          got.push(show(typeof v76));
          break;
        default:
          got.push(show(typeof v76));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(76, lp_76());
// typeof-eq
function lp_77(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v77 = named;
          got.push(show(typeof v77 === "function"));
          break;
        default:
          got.push(show(typeof v77 === "function"));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(77, lp_77());
// typeof-eq-num
function lp_78(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v78 = 3;
          got.push(show(typeof v78 === "number"));
          break;
        default:
          got.push(show(typeof v78 === "number"));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(78, lp_78());
// typeof-undef
function lp_79(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v79 = undefined;
          got.push(show(typeof v79));
          break;
        default:
          got.push(show(typeof v79));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(79, lp_79());
// num-value
function lp_80(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v80 = 3;
          got.push(show(v80));
          break;
        default:
          got.push(show(v80));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(80, lp_80());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
