// Every alias is declared before anything can call through it.
const keys = Object.keys;
const isArray = Array.isArray;
const NativeURL = globalThis.URL;
const Encoder = globalThis.TextEncoder;
const max = Math.max;

function countKeys(o: object) { return keys(o).length; }
function firstKey(o: object) { return keys(o).slice(0, 1).join(); }
function isList(v: unknown) { return isArray(v); }
function pathOf(s: string) { return new NativeURL(s).pathname; }
function size(s: string) { return new Encoder().encode(s).length; }
function larger(a: number, b: number) { return max(a, b); }

let total = 0;
for (let i = 0; i < 1000; i++) {
  total += countKeys({ a: i, b: i }) + firstKey({ c: i }).length + (isList([i]) ? 1 : 0);
  total += larger(i, 500) + size("ab") + pathOf("http://a.b/cd").length;
}
console.log(total);
