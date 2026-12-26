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
for (const [name, make] of sources.slice(6, 12)) {
  for (const [consumer, use] of consumers) {
    let result: string;
    try { result = text(use(make())); } catch (e) { result = (e as Error).name; }
    lines.push(`${name} | ${consumer} | ${result} ${calls.splice(0).join("+")}`);
  }
}
const expected: string[] = ["empty set | none | [] ", "empty set | names | [undefined,undefined] ", "empty set | assigned | [undefined,undefined] ", "empty set | default | [\"d\",\"e\"] ", "empty set | rest | [undefined,[]] ", "empty set | loop | [] ", "empty set | break | [] ", "empty set | spread | [] ", "empty set | argument | [0] ", "empty set | from | [] ", "empty set | mapped | [] ", "empty set | set | 0 ", "set with own | none | [] ", "set with own | names | [\"own\",2] closed", "set with own | assigned | [\"own\",2] closed", "set with own | default | [\"own\",\"e\"] closed", "set with own | rest | [\"own\",[2]] closed", "set with own | loop | [\"own\",2] closed", "set with own | break | [\"own\"] closed", "set with own | spread | [\"own\",2] closed", "set with own | argument | [0,\"own\",2] closed", "set with own | from | [\"own\",2] closed", "set with own | mapped | [[0,\"own\"],[1,2]] closed", "set with own | set | 2 closed", "set subclass | none | [] ", "set subclass | names | [4,5] ", "set subclass | assigned | [4,5] ", "set subclass | default | [4,\"e\"] ", "set subclass | rest | [4,[5]] ", "set subclass | loop | [4,5] ", "set subclass | break | [4] ", "set subclass | spread | [4,5] ", "set subclass | argument | [0,4,5] ", "set subclass | from | [4,5] ", "set subclass | mapped | [[0,4],[1,5]] ", "set subclass | set | 2 ", "set that overrides | none | [] ", "set that overrides | names | [\"override\",2] ", "set that overrides | assigned | [\"override\",2] ", "set that overrides | default | [\"override\",\"e\"] ", "set that overrides | rest | [\"override\",[2]] ", "set that overrides | loop | [\"override\",2] ", "set that overrides | break | [\"override\"] ", "set that overrides | spread | [\"override\",2] ", "set that overrides | argument | [0,\"override\",2] ", "set that overrides | from | [\"override\",2] ", "set that overrides | mapped | [[0,\"override\"],[1,2]] ", "set that overrides | set | 2 ", "map | none | [] ", "map | names | [[1,\"a\"],[2,\"b\"]] ", "map | assigned | [[1,\"a\"],[2,\"b\"]] ", "map | default | [[1,\"a\"],\"e\"] ", "map | rest | [[1,\"a\"],[[2,\"b\"]]] ", "map | loop | [[1,\"a\"],[2,\"b\"]] ", "map | break | [[1,\"a\"]] ", "map | spread | [[1,\"a\"],[2,\"b\"]] ", "map | argument | [0,[1,\"a\"],[2,\"b\"]] ", "map | from | [[1,\"a\"],[2,\"b\"]] ", "map | mapped | [[0,[1,\"a\"]],[1,[2,\"b\"]]] ", "map | set | 2 ", "map with own | none | [] ", "map with own | names | [\"own\",2] closed", "map with own | assigned | [\"own\",2] closed", "map with own | default | [\"own\",\"e\"] closed", "map with own | rest | [\"own\",[2]] closed", "map with own | loop | [\"own\",2] closed", "map with own | break | [\"own\"] closed", "map with own | spread | [\"own\",2] closed", "map with own | argument | [0,\"own\",2] closed", "map with own | from | [\"own\",2] closed", "map with own | mapped | [[0,\"own\"],[1,2]] closed", "map with own | set | 2 closed"];
const wrong: number[] = [];
for (let i = 0; i < expected.length; i++) if (lines[i] !== expected[i]) wrong.push(72 + i);
for (const i of wrong) console.log(i, lines[i - 72]);
console.log(lines.length === expected.length ? "wrong" : "count " + lines.length, wrong.join());
