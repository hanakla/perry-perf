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
for (const [name, make] of sources.slice(30, 36)) {
  for (const [consumer, use] of consumers) {
    let result: string;
    try { result = text(use(make())); } catch (e) { result = (e as Error).name; }
    lines.push(`${name} | ${consumer} | ${result} ${calls.splice(0).join("+")}`);
  }
}
const expected: string[] = ["class | none | [] ", "class | names | [1,\"class\"] ", "class | assigned | [1,\"class\"] ", "class | default | [1,\"e\"] ", "class | rest | [1,[\"class\"]] ", "class | loop | [1,\"class\"] ", "class | break | [1] ", "class | spread | [1,\"class\"] ", "class | argument | [0,1,\"class\"] ", "class | from | [1,\"class\"] ", "class | mapped | [[0,1],[1,\"class\"]] ", "class | set | 2 ", "inherited | none | [] ", "inherited | names | [3,\"class\"] ", "inherited | assigned | [3,\"class\"] ", "inherited | default | [3,\"e\"] ", "inherited | rest | [3,[\"class\"]] ", "inherited | loop | [3,\"class\"] ", "inherited | break | [3] ", "inherited | spread | [3,\"class\"] ", "inherited | argument | [0,3,\"class\"] ", "inherited | from | [3,\"class\"] ", "inherited | mapped | [[0,3],[1,\"class\"]] ", "inherited | set | 2 ", "object | none | [] ", "object | names | [0,1] ", "object | assigned | [0,1] ", "object | default | [0,\"e\"] ", "object | rest | [0,[1,2]] ", "object | loop | [0,1,2] ", "object | break | [0] ", "object | spread | [0,1,2] ", "object | argument | [0,0,1,2] ", "object | from | [0,1,2] ", "object | mapped | [[0,0],[1,1],[2,2]] ", "object | set | 3 ", "created | none | [] ", "created | names | [\"proto\",2] closed", "created | assigned | [\"proto\",2] closed", "created | default | [\"proto\",\"e\"] closed", "created | rest | [\"proto\",[2]] closed", "created | loop | [\"proto\",2] closed", "created | break | [\"proto\"] closed", "created | spread | [\"proto\",2] closed", "created | argument | [0,\"proto\",2] closed", "created | from | [\"proto\",2] closed", "created | mapped | [[0,\"proto\"],[1,2]] closed", "created | set | 2 closed", "proxy of an array | none | [] ", "proxy of an array | names | [1,2] ", "proxy of an array | assigned | [1,2] ", "proxy of an array | default | [1,\"e\"] ", "proxy of an array | rest | [1,[2]] ", "proxy of an array | loop | [1,2] ", "proxy of an array | break | [1] ", "proxy of an array | spread | [1,2] ", "proxy of an array | argument | [0,1,2] ", "proxy of an array | from | [1,2] ", "proxy of an array | mapped | [[0,1],[1,2]] ", "proxy of an array | set | 2 ", "proxy of an object | none | [] ", "proxy of an object | names | [\"target\",2] closed", "proxy of an object | assigned | [\"target\",2] closed", "proxy of an object | default | [\"target\",\"e\"] closed", "proxy of an object | rest | [\"target\",[2]] closed", "proxy of an object | loop | [\"target\",2] closed", "proxy of an object | break | [\"target\"] closed", "proxy of an object | spread | [\"target\",2] closed", "proxy of an object | argument | [0,\"target\",2] closed", "proxy of an object | from | [\"target\",2] closed", "proxy of an object | mapped | [[0,\"target\"],[1,2]] closed", "proxy of an object | set | 2 closed"];
const wrong: number[] = [];
for (let i = 0; i < expected.length; i++) if (lines[i] !== expected[i]) wrong.push(360 + i);
for (const i of wrong) console.log(i, lines[i - 360]);
console.log(lines.length === expected.length ? "wrong" : "count " + lines.length, wrong.join());
