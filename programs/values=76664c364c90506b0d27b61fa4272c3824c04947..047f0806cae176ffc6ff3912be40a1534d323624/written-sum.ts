function* namedCounter(op: number, n: number): any { yield 0; switch (op) { case 0: let t = 0; yield 1; for (let i = 0; i < n; i++) t += i & 3; yield t; break; default: yield t; } }
let total = 0; for (let r = 0; r < 100; r++) for (const v of namedCounter(0, 4000)) total += v;
console.log(total, [...namedCounter(0, 10)].join());
