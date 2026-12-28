// A Set with another prototype.
function two(s: Set<any>): string { const [a, b] = s; return `${String(a)}|${String(b)}`; }
const plain = new Set([1, 2]), moved = new Set([1, 2]);
Object.setPrototypeOf(moved, { [Symbol.iterator]: function* () { yield "proto"; } });
console.log(two(moved), two(plain));
