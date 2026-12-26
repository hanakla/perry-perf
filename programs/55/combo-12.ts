// Every consumer of the iterator protocol gives the same values for a source,
// whatever kind of value it is and wherever its `Symbol.iterator` comes from.
const calls: string[] = [];
const text = (value: any): string => {
  if (Array.isArray(value)) return `[${value.map(text).join(",")}]`;
  return typeof value === "string" ? JSON.stringify(value) : String(value);
};
const consumers: [string, (source: any) => any][] = [
  ["none", (s) => { const [] = s; return []; }],
  ["names", (s) => { const [a, b] = s; return [a, b]; }],
  ["assigned", (s) => { let a: any, b: any; [a, b] = s; return [a, b]; }],
  ["default", (s) => { const [a = "d", , , , , , b = "e"] = s; return [a, b]; }],
  ["rest", (s) => { const [a, ...rest] = s; return [a, rest]; }],
  ["loop", (s) => { const seen: any[] = []; for (const x of s) seen.push(x); return seen; }],
  ["break", (s) => { for (const x of s) return [x]; return []; }],
  ["spread", (s) => [...s]],
  ["argument", (s) => ((...args: any[]) => args)(0, ...s)],
  ["from", (s) => Array.from(s)],
  ["mapped", (s) => Array.from(s, (x: any, i) => [i, x])],
  ["set", (s) => new Set(s).size],
];
function* two(this: any): Generator<any> {
  try { yield this?.name ?? typeof this; yield 2; } finally { calls.push("closed"); }
}
const withOwn = (value: any): any => { value.name = "own"; value[Symbol.iterator] = two; return value; };
class SubArray extends Array {}
class SubSet extends Set<any> {}
class SubMap extends Map<any, any> {}
class Overriding extends Set<any> { *[Symbol.iterator](): any { yield "override"; yield super.size; } }
class Generated { a = 1; *[Symbol.iterator](): any { yield this.a; yield "class"; } }
class Inheriting extends Generated { a = 3; }
class Counter { i = 0; next(): any { return { value: this.i, done: this.i++ > 2 }; } }
function args(..._: any[]): any { return arguments; }
const holes: any[] = [1, , 3];
const sources: [string, () => any][] = [
  ["array", () => [1, "b", 3]],
  ["holes", () => holes],
  ["array with own", () => withOwn([1, 2, 3])],
  ["array subclass", () => new SubArray(5, 6, 7)],
  ["array subclass with own", () => withOwn(new SubArray(5, 6, 7))],
  ["set", () => new Set([1, "b", 3])],
  ["empty set", () => new Set()],
  ["set with own", () => withOwn(new Set([1, 2]))],
  ["set subclass", () => new SubSet([4, 5])],
  ["set that overrides", () => new Overriding([4, 5])],
  ["map", () => new Map<any, any>([[1, "a"], [2, "b"]])],
  ["map with own", () => withOwn(new Map([[1, 2]]))],
  ["map subclass", () => new SubMap([[1, 2]])],
  ["string", () => "añ😀\ud800z"],
  ["short string", () => "ab"],
  ["empty string", () => ""],
  ["string object", () => new String("a😀")],
  ["typed array", () => new Float64Array([1.5, -0, NaN])],
  ["byte array", () => new Uint8Array([7, 8, 9])],
  ["typed array with own", () => withOwn(new Uint8Array([7, 8]))],
  ["buffer", () => Buffer.from("xyz")],
  ["arguments", () => args(1, 2)],
  ["arguments with own", () => withOwn(args(1, 2))],
  ["params", () => new URLSearchParams("a=1&b=2")],
  ["array iterator", () => [1, 2, 3].entries()],
  ["set iterator", () => new Set([1, 2]).values()],
  ["map iterator", () => new Map([[1, 2], [3, 4]]).keys()],
  ["string iterator", () => "xy"[Symbol.iterator]()],
  ["matches", () => "a1b2".matchAll(/[a-z]\d/g)],
  ["generator", () => two.call({ name: "started" })],
  ["class", () => new Generated()],
  ["inherited", () => new Inheriting()],
  ["object", () => ({ [Symbol.iterator]: () => new Counter() })],
  ["created", () => Object.create({ name: "proto", [Symbol.iterator]: two })],
  ["proxy of an array", () => new Proxy([1, 2], {})],
  ["proxy of an object", () => new Proxy({ name: "target", [Symbol.iterator]: two }, {})],
  ["array-like", () => ({ length: 2, 0: "x", 1: "y" })],
  ["object without", () => ({ a: 1 })],
  ["null member", () => ({ length: 1, 0: "x", [Symbol.iterator]: null })],
  ["not callable", () => ({ [Symbol.iterator]: 1 })],
  ["number", () => 5],
  ["null", () => null],
  ["undefined", () => undefined],
];
const lines: string[] = [];
for (const [name, make] of sources.slice(12, 18)) {
  for (const [consumer, use] of consumers) {
    let result: string;
    try { result = text(use(make())); } catch (e) { result = (e as Error).name; }
    lines.push(`${name} | ${consumer} | ${result} ${calls.splice(0).join("+")}`);
  }
}
const expected: string[] = ["map subclass | none | [] ", "map subclass | names | [[1,2],undefined] ", "map subclass | assigned | [[1,2],undefined] ", "map subclass | default | [[1,2],\"e\"] ", "map subclass | rest | [[1,2],[]] ", "map subclass | loop | [[1,2]] ", "map subclass | break | [[1,2]] ", "map subclass | spread | [[1,2]] ", "map subclass | argument | [0,[1,2]] ", "map subclass | from | [[1,2]] ", "map subclass | mapped | [[0,[1,2]]] ", "map subclass | set | 1 ", "string | none | [] ", "string | names | [\"a\",\"\u00f1\"] ", "string | assigned | [\"a\",\"\u00f1\"] ", "string | default | [\"a\",\"e\"] ", "string | rest | [\"a\",[\"\u00f1\",\"\ud83d\ude00\",\"\\ud800\",\"z\"]] ", "string | loop | [\"a\",\"\u00f1\",\"\ud83d\ude00\",\"\\ud800\",\"z\"] ", "string | break | [\"a\"] ", "string | spread | [\"a\",\"\u00f1\",\"\ud83d\ude00\",\"\\ud800\",\"z\"] ", "string | argument | [0,\"a\",\"\u00f1\",\"\ud83d\ude00\",\"\\ud800\",\"z\"] ", "string | from | [\"a\",\"\u00f1\",\"\ud83d\ude00\",\"\\ud800\",\"z\"] ", "string | mapped | [[0,\"a\"],[1,\"\u00f1\"],[2,\"\ud83d\ude00\"],[3,\"\\ud800\"],[4,\"z\"]] ", "string | set | 5 ", "short string | none | [] ", "short string | names | [\"a\",\"b\"] ", "short string | assigned | [\"a\",\"b\"] ", "short string | default | [\"a\",\"e\"] ", "short string | rest | [\"a\",[\"b\"]] ", "short string | loop | [\"a\",\"b\"] ", "short string | break | [\"a\"] ", "short string | spread | [\"a\",\"b\"] ", "short string | argument | [0,\"a\",\"b\"] ", "short string | from | [\"a\",\"b\"] ", "short string | mapped | [[0,\"a\"],[1,\"b\"]] ", "short string | set | 2 ", "empty string | none | [] ", "empty string | names | [undefined,undefined] ", "empty string | assigned | [undefined,undefined] ", "empty string | default | [\"d\",\"e\"] ", "empty string | rest | [undefined,[]] ", "empty string | loop | [] ", "empty string | break | [] ", "empty string | spread | [] ", "empty string | argument | [0] ", "empty string | from | [] ", "empty string | mapped | [] ", "empty string | set | 0 ", "string object | none | [] ", "string object | names | [\"a\",\"\ud83d\ude00\"] ", "string object | assigned | [\"a\",\"\ud83d\ude00\"] ", "string object | default | [\"a\",\"e\"] ", "string object | rest | [\"a\",[\"\ud83d\ude00\"]] ", "string object | loop | [\"a\",\"\ud83d\ude00\"] ", "string object | break | [\"a\"] ", "string object | spread | [\"a\",\"\ud83d\ude00\"] ", "string object | argument | [0,\"a\",\"\ud83d\ude00\"] ", "string object | from | [\"a\",\"\ud83d\ude00\"] ", "string object | mapped | [[0,\"a\"],[1,\"\ud83d\ude00\"]] ", "string object | set | 2 ", "typed array | none | [] ", "typed array | names | [1.5,0] ", "typed array | assigned | [1.5,0] ", "typed array | default | [1.5,\"e\"] ", "typed array | rest | [1.5,[0,NaN]] ", "typed array | loop | [1.5,0,NaN] ", "typed array | break | [1.5] ", "typed array | spread | [1.5,0,NaN] ", "typed array | argument | [0,1.5,0,NaN] ", "typed array | from | [1.5,0,NaN] ", "typed array | mapped | [[0,1.5],[1,0],[2,NaN]] ", "typed array | set | 3 "];
const wrong: number[] = [];
for (let i = 0; i < expected.length; i++) if (lines[i] !== expected[i]) wrong.push(144 + i);
for (const i of wrong) console.log(i, lines[i - 144]);
console.log(lines.length === expected.length ? "wrong" : "count " + lines.length, wrong.join());
