const want: Record<number, string> = {"21":"n7|!ReferenceError|n7","22":"n7|!ReferenceError|n7","23":"n7|!ReferenceError|n7","24":"n7|!ReferenceError|n7","25":"n2|!ReferenceError|n2","26":"snamed|!ReferenceError|snamed","27":"s2,3|!ReferenceError|s2,3","28":"s2,1|!ReferenceError|s2,1","29":"n3|!ReferenceError|n3","30":"n7|!ReferenceError|n7","31":"n2|!ReferenceError|n2","32":"n2|!ReferenceError|n2","33":"n1|!ReferenceError|n1","34":"n5|!ReferenceError|n5","35":"n2|!ReferenceError|n2","36":"n1|!ReferenceError|n1","37":"n3|!ReferenceError|n3","38":"n4|!ReferenceError|n4","39":"n7|!ReferenceError|n7","40":"sobject|!ReferenceError|sobject"};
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
// dot-bind
function lp_21(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v21 = named;
          got.push(show(v21.bind(null, 3)(4)));
          break;
        default:
          got.push(show(v21.bind(null, 3)(4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(21, lp_21());
// arrow-dot-call
function lp_22(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v22 = (a: any, b: any) => a + b;
          got.push(show(v22.call(null, 3, 4)));
          break;
        default:
          got.push(show(v22.call(null, 3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(22, lp_22());
// arrow-dot-apply
function lp_23(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v23 = (a: any, b: any) => a + b;
          got.push(show(v23.apply(null, pair as any)));
          break;
        default:
          got.push(show(v23.apply(null, pair as any)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(23, lp_23());
// reflect-apply
function lp_24(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v24 = named;
          got.push(show(Reflect.apply(v24, null, pair)));
          break;
        default:
          got.push(show(Reflect.apply(v24, null, pair)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(24, lp_24());
// fn-length
function lp_25(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v25 = named;
          got.push(show(v25.length));
          break;
        default:
          got.push(show(v25.length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(25, lp_25());
// fn-name
function lp_26(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v26 = named;
          got.push(show(v26.name));
          break;
        default:
          got.push(show(v26.name));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(26, lp_26());
// as-callback
function lp_27(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v27 = named2;
          got.push(show([1, 2].map(v27 as any).join()));
          break;
        default:
          got.push(show([1, 2].map(v27 as any).join()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(27, lp_27());
// sort-callback
function lp_28(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v28 = (a: any, b: any) => b - a;
          got.push(show([1, 2].sort(v28).join()));
          break;
        default:
          got.push(show([1, 2].sort(v28).join()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(28, lp_28());
// tag
function lp_29(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v29 = tagger;
          got.push(show(v29`a${1}b`));
          break;
        default:
          got.push(show(v29`a${1}b`));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(29, lp_29());
// alias-of-alias
function lp_30(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v30 = aliasNamed;
          got.push(show(v30(3, 4)));
          break;
        default:
          got.push(show(v30(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(30, lp_30());
// new-class
function lp_31(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v31 = Point;
          got.push(show(new (v31 as any)(2).x));
          break;
        default:
          got.push(show(new (v31 as any)(2).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(31, lp_31());
// new-class-bare
function lp_32(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v32 = Point;
          got.push(show(new v32(2).x));
          break;
        default:
          got.push(show(new v32(2).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(32, lp_32());
// new-class-spread
function lp_33(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v33 = Point;
          got.push(show(new v33(...(one as [number])).x));
          break;
        default:
          got.push(show(new v33(...(one as [number])).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(33, lp_33());
// new-classexpr
function lp_34(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v34 = class { x = 5; };
          got.push(show(new v34().x));
          break;
        default:
          got.push(show(new v34().x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(34, lp_34());
// new-fn
function lp_35(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v35 = OldPoint;
          got.push(show(new (v35 as any)(2).x));
          break;
        default:
          got.push(show(new (v35 as any)(2).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(35, lp_35());
// new-noargs
function lp_36(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v36 = Point;
          got.push(show((new (v36 as any), 1)));
          break;
        default:
          got.push(show((new (v36 as any), 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(36, lp_36());
// static-method
function lp_37(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v37 = Point;
          got.push(show(v37.make(3).x));
          break;
        default:
          got.push(show(v37.make(3).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(37, lp_37());
// static-field
function lp_38(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v38 = Point;
          got.push(show(v38.count));
          break;
        default:
          got.push(show(v38.count));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(38, lp_38());
// static-pure
function lp_39(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v39 = Point;
          got.push(show(v39.seven()));
          break;
        default:
          got.push(show(v39.seven()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(39, lp_39());
// proto
function lp_40(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v40 = Point;
          got.push(show(typeof v40.prototype));
          break;
        default:
          got.push(show(typeof v40.prototype));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(40, lp_40());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
