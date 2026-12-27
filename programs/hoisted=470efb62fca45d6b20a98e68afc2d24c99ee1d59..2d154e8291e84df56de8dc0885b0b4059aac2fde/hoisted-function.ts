// A hoisted function reads a later `const` in a loop that suspends outside of the two.
function* gen(n: number): any { for (let i = 0; i < n; i++) { yield i; { const f = g; const c = i * 2; function g() { return c; } yield f() + 0; } } }
function* genOneState(n: number, out: number[]): any { for (let i = 0; i < n; i++) { yield i; const c = i * 2; function g() { return c; } out.push(g()); } }
async function asyncOneState(n: number, out: number[]): Promise<void> { for (let i = 0; i < n; i++) { await 0; const c = i * 3; function g() { return c; } out.push(g()); } }
async function asyncLater(n: number, out: number[]): Promise<void> { for (let i = 0; i < n; i++) { const c = i * 3; function g() { return c; } await 0; out.push(g()); } }
const a: number[] = [], b: number[] = [], c: number[] = [];
console.log([...gen(3)].join(), [...genOneState(3, a)].join(), a.join());
asyncOneState(3, b).then(() => asyncLater(3, c)).then(() => console.log(b.join(), c.join()));
