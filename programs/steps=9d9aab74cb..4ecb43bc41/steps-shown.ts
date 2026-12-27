const lines: string[] = [];
const print = (text: string): void => { console.log(text); lines.push(text); };
// One line per step of CopyDataProperties, Object.assign and the internal methods of a TypedArray.
const show = (label: string, o: any): void =>
  print(label + " | " + Reflect.ownKeys(o).map((k) => String(k) + "=" + String(o[k])).join(" "));
const attempt = (label: string, f: () => any): void => {
  try { show(label, f()); } catch (e: any) { print(label + " | throws " + e.constructor.name); }
};
const any = (v: any): any => v;

// [[OwnPropertyKeys]]: length-tracking and out-of-bounds arrays.
const resizable = new (ArrayBuffer as any)(16, { maxByteLength: 32 });
const tracking = any(new Int32Array(resizable));
const fixed = any(new Int32Array(resizable, 8, 2));
tracking.set([1, 2, 3, 4]);
fixed.name = "fixed";
attempt("tracking", () => ({ ...tracking }));
resizable.resize(24);
attempt("tracking grown", () => ({ ...tracking }));
resizable.resize(12);
attempt("tracking shrunk", () => ({ ...tracking }));
attempt("out of bounds", () => ({ ...fixed }));
attempt("out of bounds, assign", () => Object.assign({}, fixed));
resizable.resize(16);
attempt("in bounds again", () => ({ ...fixed }));
attempt("shared", () => { const t = any(new Uint16Array(new SharedArrayBuffer(4))); t[1] = 7; return { ...t }; });

// The keys are listed before the first copy; each value is read when its turn comes.
const live = new Float64Array([1, 2, 3]);
const seen: any[] = [];
Object.assign({ set 0(v: number) { seen.push(v); live[2] = 30; any(live).late = 1; }, set 2(v: number) { seen.push(v); } } as any, live);
print("live values | " + seen.join());
const half = new (ArrayBuffer as any)(12, { maxByteLength: 12 });
const halfView = any(new Int32Array(half));
halfView.set([5, 6, 7]);
halfView.kept = "kept";
const target: any = { set 0(_v: number) { half.resize(4); } };
Object.assign(target, halfView);
print("shrunk by a setter | " + Object.keys(target).join() + " " + target.kept);

// Named properties: a getter gets the array as `this` and can delete or add a later key.
const named = any(new Int8Array([1]));
Object.defineProperty(named, "first", { enumerable: true, configurable: true, get() { delete this.gone; this.added = 1; return this === named; } });
named.gone = 1;
named.last = 2;
attempt("a getter that deletes", () => ({ ...named }));
const thrower = any(new Int8Array([1]));
Object.defineProperty(thrower, "bad", { enumerable: true, get() { throw new RangeError("bad"); } });
attempt("a getter that throws", () => ({ ...thrower }));
attempt("a getter that throws, assign", () => Object.assign({}, thrower));
const hiding = any(new Uint8ClampedArray([4]));
Object.defineProperty(hiding, "length", { value: "own", enumerable: true });
Object.defineProperty(hiding, Symbol("hidden"), { value: 1, enumerable: false });
Object.defineProperty(hiding, Symbol("getter"), { enumerable: true, get() { return this.byteLength; } });
hiding["01"] = "not an index";
attempt("own length and symbols", () => ({ ...hiding }));

// Set of the assign runs the setter that the target inherits.
let calls = "";
const heir: any = Object.create({ set 0(v: number) { calls += " set " + v; } });
Object.assign(heir, new Int32Array([9, 8]));
print("inherited setter | " + Object.keys(heir).join() + calls);

attempt("frozen target", () => Object.assign(Object.freeze({}), new Int32Array([1])));
attempt("frozen target, empty source", () => Object.assign(Object.freeze({}), new Int32Array(0)));
const partial: any = {};
Object.defineProperty(partial, "1", { value: "fixed", writable: false, enumerable: true });
attempt("read-only key", () => Object.assign(partial, new Int32Array([1, 2, 3])));
show("read-only key, after", partial);

class Marked extends Float64Array { mark = "m"; }
attempt("subclass", () => ({ ...new Marked([1.5, 2.5]) }));
attempt("typed array target", () => Object.assign(new Uint8Array(3), new Float64Array([257, 2.9])));
attempt("rest", () => { const { 0: _first, ...rest } = any(new Float64Array([1.5, 2.5])); return rest; });
attempt("special values", () => ({ ...new Float64Array([-0, NaN, Infinity]) }));
print("minus zero | " + Object.is(any({ ...new Float64Array([-0]) })[0], -0));

// Many copies, so that collections run while elements are copied.
let sum = 0;
for (let i = 0; i < 300; i++) {
  const source = any(new Float64Array([i, i + 0.5, i + 1]));
  source.label = "n" + i;
  const copy: any = { a: "x" + i, ...source };
  const bigs: any = Object.assign({}, new BigInt64Array([BigInt(i) << 40n]));
  if (copy.label !== "n" + i || copy.a !== "x" + i || bigs[0] !== BigInt(i) << 40n) print("wrong " + i);
  sum += copy[0] + copy[1] + copy[2];
}
print("sum | " + sum);
const expected: string[] = [
 "tracking | 0=1 1=2 2=3 3=4",
 "tracking grown | 0=1 1=2 2=3 3=4 4=0 5=0",
 "tracking shrunk | 0=1 1=2 2=3",
 "out of bounds | name=fixed",
 "out of bounds, assign | name=fixed",
 "in bounds again | 0=3 1=0 name=fixed",
 "shared | 0=0 1=7",
 "live values | 1,30",
 "shrunk by a setter | 0,kept kept",
 "a getter that deletes | 0=1 first=true last=2",
 "a getter that throws | throws RangeError",
 "a getter that throws, assign | throws RangeError",
 "own length and symbols | 0=4 length=own 01=not an index Symbol(getter)=1",
 "inherited setter | 1 set 9",
 "frozen target | throws TypeError",
 "frozen target, empty source | ",
 "read-only key | throws TypeError",
 "read-only key, after | 0=1 1=fixed",
 "subclass | 0=1.5 1=2.5 mark=m",
 "typed array target | 0=1 1=2 2=0",
 "rest | 1=2.5",
 "special values | 0=0 1=NaN 2=Infinity",
 "minus zero | true",
 "sum | 135000"
];
console.log("differs: " + expected.map((e, i) => (e === lines[i] ? "" : e.split(" |")[0])).filter((l) => l !== "").join("; "));
if (lines.length !== expected.length) console.log("lines", lines.length);
