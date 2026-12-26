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
for (const [name, make] of sources.slice(18, 24)) {
  for (const [consumer, use] of consumers) {
    let result: string;
    try { result = text(use(make())); } catch (e) { result = (e as Error).name; }
    lines.push(`${name} | ${consumer} | ${result} ${calls.splice(0).join("+")}`);
  }
}
const expected: string[] = ["byte array | none | [] ", "byte array | names | [7,8] ", "byte array | assigned | [7,8] ", "byte array | default | [7,\"e\"] ", "byte array | rest | [7,[8,9]] ", "byte array | loop | [7,8,9] ", "byte array | break | [7] ", "byte array | spread | [7,8,9] ", "byte array | argument | [0,7,8,9] ", "byte array | from | [7,8,9] ", "byte array | mapped | [[0,7],[1,8],[2,9]] ", "byte array | set | 3 ", "typed array with own | none | [] ", "typed array with own | names | [\"own\",2] closed", "typed array with own | assigned | [\"own\",2] closed", "typed array with own | default | [\"own\",\"e\"] closed", "typed array with own | rest | [\"own\",[2]] closed", "typed array with own | loop | [\"own\",2] closed", "typed array with own | break | [\"own\"] closed", "typed array with own | spread | [\"own\",2] closed", "typed array with own | argument | [0,\"own\",2] closed", "typed array with own | from | [\"own\",2] closed", "typed array with own | mapped | [[0,\"own\"],[1,2]] closed", "typed array with own | set | 2 closed", "buffer | none | [] ", "buffer | names | [120,121] ", "buffer | assigned | [120,121] ", "buffer | default | [120,\"e\"] ", "buffer | rest | [120,[121,122]] ", "buffer | loop | [120,121,122] ", "buffer | break | [120] ", "buffer | spread | [120,121,122] ", "buffer | argument | [0,120,121,122] ", "buffer | from | [120,121,122] ", "buffer | mapped | [[0,120],[1,121],[2,122]] ", "buffer | set | 3 ", "arguments | none | [] ", "arguments | names | [1,2] ", "arguments | assigned | [1,2] ", "arguments | default | [1,\"e\"] ", "arguments | rest | [1,[2]] ", "arguments | loop | [1,2] ", "arguments | break | [1] ", "arguments | spread | [1,2] ", "arguments | argument | [0,1,2] ", "arguments | from | [1,2] ", "arguments | mapped | [[0,1],[1,2]] ", "arguments | set | 2 ", "arguments with own | none | [] ", "arguments with own | names | [\"own\",2] closed", "arguments with own | assigned | [\"own\",2] closed", "arguments with own | default | [\"own\",\"e\"] closed", "arguments with own | rest | [\"own\",[2]] closed", "arguments with own | loop | [\"own\",2] closed", "arguments with own | break | [\"own\"] closed", "arguments with own | spread | [\"own\",2] closed", "arguments with own | argument | [0,\"own\",2] closed", "arguments with own | from | [\"own\",2] closed", "arguments with own | mapped | [[0,\"own\"],[1,2]] closed", "arguments with own | set | 2 closed", "params | none | [] ", "params | names | [[\"a\",\"1\"],[\"b\",\"2\"]] ", "params | assigned | [[\"a\",\"1\"],[\"b\",\"2\"]] ", "params | default | [[\"a\",\"1\"],\"e\"] ", "params | rest | [[\"a\",\"1\"],[[\"b\",\"2\"]]] ", "params | loop | [[\"a\",\"1\"],[\"b\",\"2\"]] ", "params | break | [[\"a\",\"1\"]] ", "params | spread | [[\"a\",\"1\"],[\"b\",\"2\"]] ", "params | argument | [0,[\"a\",\"1\"],[\"b\",\"2\"]] ", "params | from | [[\"a\",\"1\"],[\"b\",\"2\"]] ", "params | mapped | [[0,[\"a\",\"1\"]],[1,[\"b\",\"2\"]]] ", "params | set | 2 "];
const wrong: number[] = [];
for (let i = 0; i < expected.length; i++) if (lines[i] !== expected[i]) wrong.push(216 + i);
for (const i of wrong) console.log(i, lines[i - 216]);
console.log(lines.length === expected.length ? "wrong" : "count " + lines.length, wrong.join());
