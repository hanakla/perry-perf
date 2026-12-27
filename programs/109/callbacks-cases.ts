const show = (v: any): string => JSON.stringify(v, (_k, x) => (x === undefined ? "undefined" : typeof x === "function" ? "fn" : x));
const numbers = [5, 3, 8, 1];
const holey: any[] = [1, , 3];
function plain(this: any, v: number, i: number, a: number[]): string { return `${this === undefined ? "undefined" : typeof this}:${v}:${i}:${a.length}`; }
function sloppyThis(this: any): string { return typeof this; }
function withRest(...args: any[]): number { return args.length; }
function oneParam(v: number): number { return v * 2; }
function fiveParams(a: any, b: any, c: any, d: any, e: any): string { return [a, b, c, d, e].map((x) => (x === undefined ? "u" : typeof x)).join(""); }
function usesArguments(): number { return arguments.length; }
const holder = { k: 10, method(this: { k: number }, v: number): number { return v + this.k; } };
const bound = holder.method.bind(holder);
const boundArgs = function (this: any, a: number, b: number, c: number): string { return `${this.k}:${a}:${b}:${c}`; }.bind({ k: 7 }, 100);
const proxied = new Proxy((v: number) => v + 1000, { apply(t, th, args) { return (t as any)(...args) + 1; } });

// Every arity and kind of callback, on each method.
for (const [name, cb] of [["plain", plain], ["rest", withRest], ["one", oneParam], ["five", fiveParams], ["arguments", usesArguments], ["bound", bound], ["boundArgs", boundArgs], ["proxy", proxied], ["sloppy", sloppyThis]] as [string, any][]) {
  const seen: any[] = [];
  numbers.forEach((v, i, a) => { seen.push(cb(v, i, a)); });
  const direct: any[] = [];
  numbers.forEach(function (this: any, ...args: any[]) { direct.push(args.length); });
  console.log(name, "map", show(numbers.map(cb)), "filter", show(numbers.filter(cb)), "some", numbers.some(cb), "every", numbers.every(cb));
  console.log(name, "find", show(numbers.find(cb)), "findIndex", numbers.findIndex(cb), "findLast", show(numbers.findLast(cb)), "findLastIndex", numbers.findLastIndex(cb));
  console.log(name, "reduce", show(numbers.reduce(cb as any, 0)), "reduceRight", show(numbers.reduceRight(cb as any, 0)), "flatMap", show(numbers.flatMap(cb)));
  console.log(name, "holey", show(holey.map(cb)), show(Array.prototype.map.call({ length: 2, 0: 9, 1: 8 }, cb)));
  console.log(name, "typed", show(Array.from(new Float64Array(numbers).map((v, i, a) => Number(cb(v, i, a)) || 0))), show(Array.from(new Uint8Array(numbers).filter(cb))));
  console.log(name, "typed reduce", show(new Int32Array(numbers).reduce(cb as any, 0)), new Int32Array(numbers).some(cb), new Int32Array(numbers).findIndex(cb));
  console.log(seen.length, show(direct));
}

// thisArg reaches an ordinary function and not an arrow.
const self = { tag: "self" };
console.log(show(numbers.map(function (this: any, v) { return this.tag + v; }, self)));
console.log(show(numbers.map((v) => typeof this + v, self)));
console.log(show(Array.from(new Uint8Array(numbers).map(function (this: any, v) { return this.n + v; }, { n: 1 }))));
console.log(show(numbers.filter(function (this: any, v) { return v > this.min; }, { min: 4 })));

// Comparators.
console.log(show(numbers.slice().sort((a, b) => a - b)), show(numbers.slice().sort((a, b) => b - a)));
console.log(show(numbers.slice().sort(function (a, b) { return a - b; })));
console.log(show(numbers.slice().sort(withRest as any)), show(numbers.slice().sort(usesArguments as any)));
console.log(show(numbers.slice().sort(new Proxy((a: number, b: number) => a - b, {}))));
console.log(show(numbers.slice().sort(((a: number, b: number, extra: any) => (extra === undefined ? a - b : 0)) as any)));
console.log(show(numbers.toSorted((a, b) => b - a)), show(numbers));
console.log(show(Array.from(new Float64Array(numbers).sort((a, b) => b - a))), show(Array.from(new Int8Array(numbers).toSorted((a, b) => a - b))));
const flip = function (this: any, a: number, b: number): number { return (a - b) * this.sign; }.bind({ sign: -1 });
console.log(show(numbers.slice().sort(flip)));
const big = Array.from({ length: 300 }, (_, i) => (i * 7919) % 311);
console.log(big.slice().sort((a, b) => a - b).join(",") === big.slice().sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)).join(","));
console.log(show(["b", "a", "c"].sort((a, b) => (a < b ? -1 : 1))), show([{ v: 2 }, { v: 1 }].sort((a, b) => a.v - b.v)));

// A callback that throws, and a value that is not callable.
try { numbers.map(() => { throw new RangeError("stop"); }); } catch (e) { console.log((e as Error).name, (e as Error).message); }
for (const bad of [undefined, null, 1, "f", {}, new Proxy({}, {})] as any[]) {
  for (const run of [() => numbers.map(bad), () => numbers.forEach(bad), () => numbers.reduce(bad, 0), () => numbers.slice().sort(bad), () => new Uint8Array(2).map(bad)]) {
    try { run(); console.log("no throw"); } catch (e) { console.log((e as Error).constructor.name); }
  }
}

// The callback changes the array while it runs.
const growing = [1, 2, 3];
console.log(show(growing.map((v, i, a) => { if (i === 0) a.push(9); return v; })), show(growing));
const shrinking = [1, 2, 3, 4];
console.log(show(shrinking.map((v, _i, a) => { a.pop(); return v; })), show(shrinking));

// Callbacks that allocate, over many elements, read back after collections.
const many = Array.from({ length: 5000 }, (_, i) => i);
const made = many.map((v) => ({ v, text: "t" + v }));
let total = 0;
made.forEach((o) => { total += o.v + o.text.length; });
console.log(total, made.filter((o) => o.v % 2 === 0).length, made.slice().sort((a, b) => b.v - a.v)[0].text);
console.log(many.reduce((acc: string[], v) => (v % 1000 === 0 ? [...acc, "k" + v] : acc), []).join());
export {};
