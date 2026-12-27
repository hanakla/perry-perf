const want: Record<number, string> = {"41":"btrue|!ReferenceError|btrue","42":"btrue|!ReferenceError|btrue","43":"n2|!ReferenceError|n2","44":"n1|!ReferenceError|n1","45":"n2|!ReferenceError|n2","46":"n5|!ReferenceError|n5","47":"n2|!ReferenceError|n2","48":"n1|!ReferenceError|n1","49":"n1|!ReferenceError|n1","50":"n9|!ReferenceError|n9","51":"n7|!ReferenceError|n7","52":"n7|!ReferenceError|n7","53":"n1|!ReferenceError|n1","54":"n3|!ReferenceError|n3","55":"n9|!ReferenceError|n9","56":"n2|!ReferenceError|n2","57":"uundefined|!ReferenceError|uundefined","58":"n1|!ReferenceError|n1","59":"btrue|!ReferenceError|btrue","60":"n1|!ReferenceError|n1"};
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
// instanceof-right
function lp_41(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v41 = Point;
          got.push(show(point instanceof v41));
          break;
        default:
          got.push(show(point instanceof v41));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(41, lp_41());
// instanceof-left
function lp_42(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v42 = new Point(2);
          got.push(show(v42 instanceof Point));
          break;
        default:
          got.push(show(v42 instanceof Point));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(42, lp_42());
// extends
function lp_43(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v43 = Point;
          got.push(show(new (class extends v43 {})(2).x));
          break;
        default:
          got.push(show(new (class extends v43 {})(2).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(43, lp_43());
// reflect-construct
function lp_44(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v44 = Point;
          got.push(show(Reflect.construct(v44, one).x));
          break;
        default:
          got.push(show(Reflect.construct(v44, one).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(44, lp_44());
// inst-method
function lp_45(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v45 = new Point(2);
          got.push(show(v45.get()));
          break;
        default:
          got.push(show(v45.get()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(45, lp_45());
// inst-pure-method
function lp_46(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v46 = new Point(2);
          got.push(show(v46.five()));
          break;
        default:
          got.push(show(v46.five()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(46, lp_46());
// inst-field
function lp_47(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v47 = new Point(2);
          got.push(show(v47.x));
          break;
        default:
          got.push(show(v47.x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(47, lp_47());
// inst-empty-method
function lp_48(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v48 = new Point(2);
          got.push(show((v48.nothing(), 1)));
          break;
        default:
          got.push(show((v48.nothing(), 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(48, lp_48());
// inst-getter
function lp_49(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v49 = new Point(2);
          got.push(show(v49.half));
          break;
        default:
          got.push(show(v49.half));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(49, lp_49());
// inst-field-set
function lp_50(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v50 = new Point(2);
          got.push(show((v50.x = 9)));
          break;
        default:
          got.push(show((v50.x = 9)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(50, lp_50());
// obj-method
function lp_51(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v51 = { add(a: any, b: any) { return a + b; } };
          got.push(show(v51.add(3, 4)));
          break;
        default:
          got.push(show(v51.add(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(51, lp_51());
// obj-arrow
function lp_52(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v52 = { add: (a: any, b: any) => a + b };
          got.push(show(v52.add(3, 4)));
          break;
        default:
          got.push(show(v52.add(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(52, lp_52());
// obj-prop
function lp_53(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v53 = { x: 1, y: 2 };
          got.push(show(v53.x));
          break;
        default:
          got.push(show(v53.x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(53, lp_53());
// obj-prop2
function lp_54(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v54 = { x: 1, y: 2 };
          got.push(show(v54.x + v54.y));
          break;
        default:
          got.push(show(v54.x + v54.y));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(54, lp_54());
// obj-set
function lp_55(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v55 = { x: 1 };
          got.push(show((v55.x = 9)));
          break;
        default:
          got.push(show((v55.x = 9)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(55, lp_55());
// obj-nested
function lp_56(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v56 = { x: { y: 2 } };
          got.push(show(v56.x.y));
          break;
        default:
          got.push(show(v56.x.y));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(56, lp_56());
// obj-miss
function lp_57(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v57 = { x: 1 } as any;
          got.push(show(v57.zz));
          break;
        default:
          got.push(show(v57.zz));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(57, lp_57());
// obj-update
function lp_58(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v58 = { x: 1 };
          got.push(show(v58.x++));
          break;
        default:
          got.push(show(v58.x++));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(58, lp_58());
// obj-delete
function lp_59(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v59 = { x: 1 } as any;
          got.push(show(delete v59.x));
          break;
        default:
          got.push(show(delete v59.x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(59, lp_59());
// obj-destruct
function lp_60(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v60 = { x: 1 };
          got.push(show((() => { const { x } = v60; return x; })()));
          break;
        default:
          got.push(show((() => { const { x } = v60; return x; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(60, lp_60());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
