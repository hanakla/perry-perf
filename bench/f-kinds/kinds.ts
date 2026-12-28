// What a replacer function, a list of keys and a toJSON answer, for every kind of value without a JSON text.
class Named {} class Built { static of() { return 1; } }
const kinds: [string, any][] = [["undefined", undefined], ["function", () => 1], ["class", Named], ["static", Built], ["constructor", Map], ["bound", (() => 1).bind(null)], ["symbol", Symbol("s")], ["proxy of a function", new Proxy(() => 1, {})], ["proxy of an object", new Proxy({ a: 1 }, {})], ["null", null], ["NaN", NaN], ["zero", -0], ["empty text", ""], ["text", "long enough text"], ["false", false], ["date", new Date(0)], ["regexp", /x/], ["array", [1]], ["map", new Map()], ["boxed", new Number(3)], ["method", [].map]];
const attempt = (f: () => any): string => { try { return String(f()).replaceAll("\n", "~"); } catch (e) { return "throws " + (e as Error).name; } };
for (const [name, value] of kinds) {
  console.log(name, "| function |", attempt(() => JSON.stringify({ a: 1, b: 2 }, (k, v) => (k === "a" ? value : v))), attempt(() => JSON.stringify([1, 2], (k, v) => (k === "0" ? value : v), 1)), attempt(() => JSON.stringify(1, () => value)));
  console.log(name, "| member |", attempt(() => JSON.stringify({ a: value, b: 2 })), attempt(() => JSON.stringify({ a: value, b: 2 }, null, 1)), attempt(() => JSON.stringify({ a: value, b: 2 }, ["a", "b"])), attempt(() => JSON.stringify(value)), attempt(() => JSON.stringify(value, null, 1)));
  console.log(name, "| toJSON |", attempt(() => JSON.stringify({ a: { toJSON: () => value }, b: 2 })), attempt(() => JSON.stringify({ a: { toJSON: () => value }, b: 2 }, null, 1)), attempt(() => JSON.stringify([{ toJSON: () => value }])), attempt(() => JSON.stringify({ toJSON: () => value })));
}
