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
for (const [name, make] of sources.slice(24, 30)) {
  for (const [consumer, use] of consumers) {
    let result: string;
    try { result = text(use(make())); } catch (e) { result = (e as Error).name; }
    lines.push(`${name} | ${consumer} | ${result} ${calls.splice(0).join("+")}`);
  }
}
const expected: string[] = ["array iterator | none | [] ", "array iterator | names | [[0,1],[1,2]] ", "array iterator | assigned | [[0,1],[1,2]] ", "array iterator | default | [[0,1],\"e\"] ", "array iterator | rest | [[0,1],[[1,2],[2,3]]] ", "array iterator | loop | [[0,1],[1,2],[2,3]] ", "array iterator | break | [[0,1]] ", "array iterator | spread | [[0,1],[1,2],[2,3]] ", "array iterator | argument | [0,[0,1],[1,2],[2,3]] ", "array iterator | from | [[0,1],[1,2],[2,3]] ", "array iterator | mapped | [[0,[0,1]],[1,[1,2]],[2,[2,3]]] ", "array iterator | set | 3 ", "set iterator | none | [] ", "set iterator | names | [1,2] ", "set iterator | assigned | [1,2] ", "set iterator | default | [1,\"e\"] ", "set iterator | rest | [1,[2]] ", "set iterator | loop | [1,2] ", "set iterator | break | [1] ", "set iterator | spread | [1,2] ", "set iterator | argument | [0,1,2] ", "set iterator | from | [1,2] ", "set iterator | mapped | [[0,1],[1,2]] ", "set iterator | set | 2 ", "map iterator | none | [] ", "map iterator | names | [1,3] ", "map iterator | assigned | [1,3] ", "map iterator | default | [1,\"e\"] ", "map iterator | rest | [1,[3]] ", "map iterator | loop | [1,3] ", "map iterator | break | [1] ", "map iterator | spread | [1,3] ", "map iterator | argument | [0,1,3] ", "map iterator | from | [1,3] ", "map iterator | mapped | [[0,1],[1,3]] ", "map iterator | set | 2 ", "string iterator | none | [] ", "string iterator | names | [\"x\",\"y\"] ", "string iterator | assigned | [\"x\",\"y\"] ", "string iterator | default | [\"x\",\"e\"] ", "string iterator | rest | [\"x\",[\"y\"]] ", "string iterator | loop | [\"x\",\"y\"] ", "string iterator | break | [\"x\"] ", "string iterator | spread | [\"x\",\"y\"] ", "string iterator | argument | [0,\"x\",\"y\"] ", "string iterator | from | [\"x\",\"y\"] ", "string iterator | mapped | [[0,\"x\"],[1,\"y\"]] ", "string iterator | set | 2 ", "matches | none | [] ", "matches | names | [[\"a1\"],[\"b2\"]] ", "matches | assigned | [[\"a1\"],[\"b2\"]] ", "matches | default | [[\"a1\"],\"e\"] ", "matches | rest | [[\"a1\"],[[\"b2\"]]] ", "matches | loop | [[\"a1\"],[\"b2\"]] ", "matches | break | [[\"a1\"]] ", "matches | spread | [[\"a1\"],[\"b2\"]] ", "matches | argument | [0,[\"a1\"],[\"b2\"]] ", "matches | from | [[\"a1\"],[\"b2\"]] ", "matches | mapped | [[0,[\"a1\"]],[1,[\"b2\"]]] ", "matches | set | 2 ", "generator | none | [] ", "generator | names | [\"started\",2] closed", "generator | assigned | [\"started\",2] closed", "generator | default | [\"started\",\"e\"] closed", "generator | rest | [\"started\",[2]] closed", "generator | loop | [\"started\",2] closed", "generator | break | [\"started\"] closed", "generator | spread | [\"started\",2] closed", "generator | argument | [0,\"started\",2] closed", "generator | from | [\"started\",2] closed", "generator | mapped | [[0,\"started\"],[1,2]] closed", "generator | set | 2 closed"];
const wrong: number[] = [];
for (let i = 0; i < expected.length; i++) if (lines[i] !== expected[i]) wrong.push(288 + i);
for (const i of wrong) console.log(i, lines[i - 288]);
console.log(lines.length === expected.length ? "wrong" : "count " + lines.length, wrong.join());
