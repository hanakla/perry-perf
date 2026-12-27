// Generators and async functions that read only bindings whose declaration ran.
function* counter(n: number): any { let total = 0; for (let i = 0; i < n; i++) { total += i; yield total; } }
function* walk(items: number[]): any { for (const item of items) { const doubled = item * 2; if (doubled >= 0) yield doubled; } }
function* straight(n: number): any { const a = [n, 2]; yield a[0]; let b = a[1] + 1; yield b; b += n; yield a.length + b; }
function* closures(n: number): any { for (let i = 0; i < n; i++) { const add = (v: number) => v + i; yield add(1); } }
function* blocks(op: number): any { yield 0; switch (op) { case 0: { const a = op + 1; yield a; yield a + 1; break; } default: { const b = op + 2; yield b; yield b + 1; } } }
function* oneCase(op: number): any { yield 0; switch (op) { case 0: const a = op + 1; yield a; yield a + 1; break; default: yield op; } }
function* tries(n: number): any { try { const a = n + 1; yield a; yield a * 2; } finally { yield n; } }
async function awaits(n: number): Promise<any> { const a = n + 1; await 0; let b = a * 2; await 0; b += a; return b; }
console.log([...counter(4)].join(), [...walk([1, 2, 3])].join(), [...straight(5)].join(), [...closures(3)].join());
console.log([...blocks(0)].join(), [...blocks(1)].join(), [...oneCase(0)].join(), [...oneCase(1)].join(), [...tries(2)].join());
awaits(3).then((v) => console.log(v));
