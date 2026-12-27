// One line per step of CopyDataProperties, Object.assign and the internal methods of a TypedArray.
const show = (label: string, o: any): void =>
  console.log(label + " | " + Reflect.ownKeys(o).map((k) => String(k) + "=" + String(o[k])).join(" "));
const attempt = (label: string, f: () => any): void => {
  try { show(label, f()); } catch (e: any) { console.log(label + " | throws " + e.constructor.name); }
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
console.log("live values | " + seen.join());
const half = new (ArrayBuffer as any)(12, { maxByteLength: 12 });
const halfView = any(new Int32Array(half));
halfView.set([5, 6, 7]);
halfView.kept = "kept";
const target: any = { set 0(_v: number) { half.resize(4); } };
Object.assign(target, halfView);
console.log("shrunk by a setter | " + Object.keys(target).join() + " " + target.kept);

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

// CreateDataProperty of the spread runs no inherited setter; Set of the assign does.
let calls = "";
const own = Object.prototype.hasOwnProperty;
Object.defineProperty(Object.prototype, "0", { configurable: true, set(v) { calls += " set " + v; } });
const spread: any = { ...new Int32Array([8]) };
const afterSpread = own.call(spread, "0") + calls;
const assigned: any = Object.assign({}, new Int32Array([9]));
const afterAssign = own.call(assigned, "0") + calls;
delete any(Object.prototype)[0];
console.log("spread | " + afterSpread);
console.log("assign | " + afterAssign);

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
console.log("minus zero | " + Object.is(any({ ...new Float64Array([-0]) })[0], -0));

// Many copies, so that collections run while elements are copied.
let sum = 0;
for (let i = 0; i < 300; i++) {
  const source = any(new Float64Array([i, i + 0.5, i + 1]));
  source.label = "n" + i;
  const copy: any = { a: "x" + i, ...source };
  const bigs: any = Object.assign({}, new BigInt64Array([BigInt(i) << 40n]));
  if (copy.label !== "n" + i || copy.a !== "x" + i || bigs[0] !== BigInt(i) << 40n) console.log("wrong", i);
  sum += copy[0] + copy[1] + copy[2];
}
console.log("sum | " + sum);
