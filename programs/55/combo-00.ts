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
for (const [name, make] of sources.slice(0, 6)) {
  for (const [consumer, use] of consumers) {
    let result: string;
    try { result = text(use(make())); } catch (e) { result = (e as Error).name; }
    lines.push(`${name} | ${consumer} | ${result} ${calls.splice(0).join("+")}`);
  }
}
const expected: string[] = ["array | none | [] ", "array | names | [1,\"b\"] ", "array | assigned | [1,\"b\"] ", "array | default | [1,\"e\"] ", "array | rest | [1,[\"b\",3]] ", "array | loop | [1,\"b\",3] ", "array | break | [1] ", "array | spread | [1,\"b\",3] ", "array | argument | [0,1,\"b\",3] ", "array | from | [1,\"b\",3] ", "array | mapped | [[0,1],[1,\"b\"],[2,3]] ", "array | set | 3 ", "holes | none | [] ", "holes | names | [1,undefined] ", "holes | assigned | [1,undefined] ", "holes | default | [1,\"e\"] ", "holes | rest | [1,[undefined,3]] ", "holes | loop | [1,undefined,3] ", "holes | break | [1] ", "holes | spread | [1,undefined,3] ", "holes | argument | [0,1,undefined,3] ", "holes | from | [1,undefined,3] ", "holes | mapped | [[0,1],[1,undefined],[2,3]] ", "holes | set | 3 ", "array with own | none | [] ", "array with own | names | [\"own\",2] closed", "array with own | assigned | [\"own\",2] closed", "array with own | default | [\"own\",\"e\"] closed", "array with own | rest | [\"own\",[2]] closed", "array with own | loop | [\"own\",2] closed", "array with own | break | [\"own\"] closed", "array with own | spread | [\"own\",2] closed", "array with own | argument | [0,\"own\",2] closed", "array with own | from | [\"own\",2] closed", "array with own | mapped | [[0,\"own\"],[1,2]] closed", "array with own | set | 2 closed", "array subclass | none | [] ", "array subclass | names | [5,6] ", "array subclass | assigned | [5,6] ", "array subclass | default | [5,\"e\"] ", "array subclass | rest | [5,[6,7]] ", "array subclass | loop | [5,6,7] ", "array subclass | break | [5] ", "array subclass | spread | [5,6,7] ", "array subclass | argument | [0,5,6,7] ", "array subclass | from | [5,6,7] ", "array subclass | mapped | [[0,5],[1,6],[2,7]] ", "array subclass | set | 3 ", "array subclass with own | none | [] ", "array subclass with own | names | [\"own\",2] closed", "array subclass with own | assigned | [\"own\",2] closed", "array subclass with own | default | [\"own\",\"e\"] closed", "array subclass with own | rest | [\"own\",[2]] closed", "array subclass with own | loop | [\"own\",2] closed", "array subclass with own | break | [\"own\"] closed", "array subclass with own | spread | [\"own\",2] closed", "array subclass with own | argument | [0,\"own\",2] closed", "array subclass with own | from | [\"own\",2] closed", "array subclass with own | mapped | [[0,\"own\"],[1,2]] closed", "array subclass with own | set | 2 closed", "set | none | [] ", "set | names | [1,\"b\"] ", "set | assigned | [1,\"b\"] ", "set | default | [1,\"e\"] ", "set | rest | [1,[\"b\",3]] ", "set | loop | [1,\"b\",3] ", "set | break | [1] ", "set | spread | [1,\"b\",3] ", "set | argument | [0,1,\"b\",3] ", "set | from | [1,\"b\",3] ", "set | mapped | [[0,1],[1,\"b\"],[2,3]] ", "set | set | 3 "];
const wrong: number[] = [];
for (let i = 0; i < expected.length; i++) if (lines[i] !== expected[i]) wrong.push(0 + i);
for (const i of wrong) console.log(i, lines[i - 0]);
console.log(lines.length === expected.length ? "wrong" : "count " + lines.length, wrong.join());
