// A Set whose own `@@iterator` was defined, as data and as a getter.
function two(s: Set<any>): string { const [a, b] = s; return `${String(a)}|${String(b)}`; }
const plain = new Set([1, 2]), data = new Set([1, 2]), getter = new Set([1, 2]);
console.log(two(plain), two(data));
Object.defineProperty(data, Symbol.iterator, { value: function* () { yield "data"; }, configurable: true });
console.log(two(data), two(plain));
Object.defineProperty(getter, Symbol.iterator, { get() { return function* () { yield "getter"; }; } });
console.log(two(getter), two(plain));
