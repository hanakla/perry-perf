// Every way into JSON.stringify, Object.entries and Object.values.
const N = 200; let sink = 0;
const list = (make: (i: number) => any): any[] => Array.from({ length: N }, (_, i) => make(i));
const nest = (depth: number, i: number): any => (depth === 0 ? { id: i } : { id: i, child: nest(depth - 1, i) });
const wide = (i: number): any => { const o: any = {}; for (let k = 0; k < 20; k++) o["key" + k] = i; return o; };
class Point { x = 1; y = 2; z = 3; w = 4; }
class Money { cents = 5; toJSON() { return this.cents; } }
const add = (o: any, i: number): any => Object.assign(o, { a: i, b: "x" });
const sources: [string, any[]][] = [
  ["object of 4 keys", list((i) => ({ id: i, name: "n" + i, ok: true, tag: null }))],
  ["object of 20 keys", list(wide)],
  ["object of index keys", list((i) => ({ 3: i, 1: 1, 2: 2, 0: 0 }))],
  ["object with undefined", list((i) => ({ id: i, gone: undefined, name: "n" }))],
  ["object with a getter", list((i) => ({ id: i, get twice() { return i * 2; }, name: "n" }))],
  ["object with an array", list((i) => ({ id: i, tags: ["a", "b"] }))],
  ["object with a Date", list((i) => ({ id: i, at: new Date(0) }))],
  ["object with a toJSON member", list((i) => ({ id: i, price: new Money() }))],
  ["object of 8 levels", list((i) => nest(8, i))],
  ["class instance", list(() => new Point())],
  ["class instance with toJSON", list(() => new Money())],
  ["null prototype", list((i) => Object.assign(Object.create(null), { id: i, name: "n" }))],
  ["array of 8 numbers", list((i) => [i, 1, 2, 3, 4, 5, 6, 7])],
  ["array of 8 strings", list((i) => ["n" + i, "a", "b", "c", "d", "e", "f", "g"])],
  ["array of arrays", list((i) => [[i, 1], [2, 3], [4, 5]])],
  ["array of 8 rows", list((i) => Array.from({ length: 8 }, (_, k) => ({ id: i + k, name: "n" })))],
  ["array of 8 rows with an object", list((i) => Array.from({ length: 8 }, (_, k) => ({ id: i + k, by: { id: k } })))],
  ["array of 8 rows with a Date", list((i) => Array.from({ length: 8 }, (_, k) => ({ id: i + k, at: new Date(0) })))],
  ["array of 8 class instances", list(() => Array.from({ length: 8 }, () => new Point()))],
  ["array of mixed values", list((i) => [i, "a", null, true, { id: i }, [1]])],
  ["Date", list(() => new Date(0))],
  ["Error, 2 properties", list((i) => add(new Error("e"), i))],
  ["Set", list(() => new Set([1]))],
];
const forms: [string, (i: number) => any][] = [];
const keep = (_k: string, v: any): any => v;
for (const [name, from] of sources) {
  forms.push(["JSON, " + name, (i) => JSON.stringify(from[i])]);
  forms.push(["JSON indent, " + name, (i) => JSON.stringify(from[i], null, 2)]);
  forms.push(["JSON function, " + name, (i) => JSON.stringify(from[i], keep)]);
  forms.push(["JSON list, " + name, (i) => JSON.stringify(from[i], ["id", "name", "a", "x"])]);
}
const more: [string, any[]][] = [["Promise, 2 properties", list((i) => add(Promise.resolve(1), i))], ["Set, 2 properties", list((i) => add(new Set(), i))], ["string of 4", list(() => "abcd")], ["Uint8Array of 4", list(() => new Uint8Array(4))]];
for (const [name, from] of [...sources.filter(([name]) => !/row|toJSON|levels|instances/.test(name)), ...more]) {
  forms.push(["Object.entries, " + name, (i) => Object.entries(from[i])]);
  forms.push(["Object.values, " + name, (i) => Object.values(from[i])]);
}
for (const [name, f] of forms) {
  const run = () => { let t = 0; for (let i = 0; i < N; i++) if (f(i) !== undefined) t++; return t; };
  for (let r = 0; r < 20; r++) sink += run();
  let best = 1e9; const end = performance.now() + 60;
  while (performance.now() < end) { const t = performance.now(); sink += run(); best = Math.min(best, (performance.now() - t) * 1e6 / N); }
  console.log(name.padEnd(56) + best.toFixed(2) + " ns");
}
if (sink === 0.5) console.log(sink);
