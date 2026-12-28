// A Set whose own `@@iterator` was assigned, then deleted.
function two(s: Set<any>): string { const [a, b] = s; return `${String(a)}|${String(b)}`; }
const plain = new Set([1, 2]), own: any = new Set([1, 2]);
console.log(two(plain), two(own));
own[Symbol.iterator] = function* () { yield "own"; };
console.log(two(own), two(plain));
delete own[Symbol.iterator];
console.log(two(own));
