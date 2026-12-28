// Functions that suspend, where no code can read a binding before its declaration.
async function loop(n: number): Promise<number> { let t = 0; for (let i = 0; i < n; i++) { const a = i + 1; await 0; t += a; } return t; }
async function objects(n: number): Promise<number> { let t = 0; for (let i = 0; i < n; i++) { const o = { x: i, y: i + 1 }; await 0; t += o.x + o.y; } return t; }
async function ownCase(op: number, n: number): Promise<number> { let t = 0; for (let i = 0; i < n; i++) { switch (op) { case 0: { const a = i + 1; await 0; t += a; break; } default: t += op; } } return t; }
async function captured(n: number): Promise<number> { const fs: (() => number)[] = []; for (let i = 0; i < n; i++) { const a = i + 1; await 0; fs.push(() => a); } let t = 0; for (const f of fs) t += f(); return t; }
async function* counted(n: number): any { for (let i = 0; i < n; i++) { const a = i + 1; yield a; } }
async function sum(n: number): Promise<number> { let t = 0; for await (const v of counted(n)) t += v; return t; }
async function main(): Promise<void> { for (const n of [0, 1, 5, 300]) console.log(n, await loop(n), await objects(n), await ownCase(0, n), await ownCase(1, n), await captured(n), await sum(n)); }
main();
