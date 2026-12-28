// A toJSON method, not a getter, that calls JSON.stringify: for another value, for itself without its toJSON, and with its key.
class Box { inner = { x: 1, list: [1, { y: 2 }] }; toJSON() { return JSON.stringify(this.inner, null, 2); } }
const kinds: [string, () => any][] = [["object", () => ({ size: 1 })], ["class", () => new Box()], ["array", () => [1]], ["Error", () => new Error("e")], ["Map", () => new Map()], ["Set", () => new Set()], ["Promise", () => Promise.resolve(1)], ["proxy", () => new Proxy({ size: 1 } as any, {})]];
const modes: [string, (v: any) => string][] = [["compact", (v) => JSON.stringify(v)], ["indent", (v) => JSON.stringify(v, null, 1)], ["function", (v) => JSON.stringify(v, (_k, x) => x)], ["list", (v) => JSON.stringify(v, ["a", "b", "inner", "x", "list", "y", "later", "0"])]];
const methods: [string, (this: any, key: string) => any][] = [
  ["inner text", function () { return JSON.stringify(this.inner, null, 2); }],
  ["inner compact", function () { return JSON.stringify(this.inner); }],
  ["inner rows, then key", function (key) { const text = JSON.stringify([{ id: 1, at: new Date(0) }, { id: 2, at: new Date(0) }]); return key + text.length; }],
  ["inner with toJSON", function (key) { return key + JSON.stringify({ deep: { toJSON(k: string) { return "k " + k; } } }); }],
  ["parsed copy", function () { return JSON.parse(JSON.stringify(this.inner, null, 2)); }],
  ["own spread", function () { return JSON.stringify({ ...this, toJSON: undefined }, null, 1); }],
  ["inner replacer", function () { return JSON.stringify(this.inner, (_k, v) => (v === 1 ? "one" : v)); }],
];
const attempt = (f: () => any): string => { try { return String(f()).replaceAll("\n", "~"); } catch (e) { return "throws " + (e as Error).name; } };
for (const [kind, make] of kinds) for (const [mode, run] of modes) for (const [name, method] of methods) {
  const value = (): any => { const o = make(); o.inner = { x: 1, list: [1, { y: 2 }] }; o.toJSON = method; o.later = 2; return o; };
  console.log(kind, mode, name, "|", attempt(() => run(value())), attempt(() => run({ a: value(), b: value() })), attempt(() => run([value(), value()])), attempt(() => run([{ a: value(), b: 1 }, { a: value(), b: 2 }])));
}
for (const [mode, run] of modes) console.log("Box", mode, "|", attempt(() => run(new Box())), attempt(() => run({ a: new Box(), b: [new Box()] })), attempt(() => run([{ a: new Box() }, { a: new Box() }])));
