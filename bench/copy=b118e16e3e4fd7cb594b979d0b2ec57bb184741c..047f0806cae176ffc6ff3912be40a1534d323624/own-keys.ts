// Every reader of an own key list, on ordinary objects and on built-in ones with added properties.
const N = 500; let sink = 0;
const list = (make: (i: number) => any): any[] => Array.from({ length: N }, (_, i) => make(i));
class Point { x = 1; y = 2; z = 3; w = 4; }
const wide = (i: number): any => { const o: any = {}; for (let k = 0; k < 20; k++) o["key" + k] = i; return o; };
const add = (o: any, i: number): any => Object.assign(o, { a: i, b: "x" });
const sources: [string, any[]][] = [
  ["object of 4 keys", list((i) => ({ id: i, name: "n", ok: true, tag: "t" }))],
  ["object of 20 keys", list(wide)],
  ["object of 4 index keys", list((i) => ({ 3: i, 1: 1, 2: 2, 0: 0 }))],
  ["object of index and name keys", list((i) => ({ b: i, 1: 1, a: 2, 0: 0 }))],
  ["class instance", list(() => new Point())],
  ["array of 4", list((i) => [i, 1, 2, 3])],
  ["Date, 2 properties", list((i) => add(new Date(0), i))],
  ["Error, 2 properties", list((i) => add(new Error("e"), i))],
  ["Map, 2 properties", list((i) => add(new Map(), i))],
  ["Error", list(() => new Error("e"))],
  ["Map", list(() => new Map())],
];
const forms: [string, (i: number) => any][] = [];
for (const [name, from] of sources) {
  forms.push(["Object.keys, " + name, (i) => Object.keys(from[i])]);
  forms.push(["getOwnPropertyNames, " + name, (i) => Object.getOwnPropertyNames(from[i])]);
  forms.push(["Reflect.ownKeys, " + name, (i) => Reflect.ownKeys(from[i])]);
  forms.push(["Object.hasOwn, " + name, (i) => Object.hasOwn(from[i], "a")]);
  forms.push(["for-in, " + name, (i) => { let n = 0; for (const _k in from[i]) n++; return n; }]);
}
const makes: [string, (i: number) => any][] = [["object", (i) => ({ a: i, b: "x" })], ["Date", (i) => add(new Date(0), i)], ["Error", (i) => add(new Error("e"), i)], ["Map", (i) => add(new Map(), i)]];
for (const [name, make] of makes) {
  forms.push(["make, " + name, make]);
  forms.push(["make and delete, " + name, (i) => { const o = make(i); delete o.a; return o; }]);
  forms.push(["make and freeze, " + name, (i) => Object.freeze(make(i))]);
  forms.push(["make and seal, " + name, (i) => Object.seal(make(i))]);
}
for (const [name, f] of forms) {
  const run = () => { let t = 0; for (let i = 0; i < N; i++) if (f(i) !== undefined) t++; return t; };
  for (let r = 0; r < 20; r++) sink += run();
  let best = 1e9; const end = performance.now() + 60;
  while (performance.now() < end) { const t = performance.now(); sink += run(); best = Math.min(best, (performance.now() - t) * 1e6 / N); }
  console.log(name.padEnd(56) + best.toFixed(2) + " ns");
}
if (sink === 0.5) console.log(sink);
