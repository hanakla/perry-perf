// A loop that awaits, with a `const` of a `case` that another `case` names: the binding has a dead zone.
async function awaitInCase(op: number, n: number): Promise<number> { let t = 0; for (let i = 0; i < n; i++) { switch (op) { case 0: const a = i + 1; await 0; t += a; break; default: t += a; } } return t; }
async function awaitBefore(op: number, n: number): Promise<number> { let t = 0; for (let i = 0; i < n; i++) { await 0; switch (op) { case 0: const a = i + 1; t += a; break; default: t += a; } } return t; }
async function fallsThrough(op: number, n: number): Promise<number> { let t = 0; for (let i = 0; i < n; i++) { switch (op) { case 0: const a = i + 1; await 0; case 1: t += a; } } return t; }
async function* yieldInCase(op: number, n: number): any { for (let i = 0; i < n; i++) { switch (op) { case 0: const a = i + 1; yield a; break; default: yield a; } } }
async function sum(op: number, n: number): Promise<number> { let t = 0; for await (const v of yieldInCase(op, n)) t += v; return t; }
async function attempt(name: string, f: () => Promise<number>): Promise<void> { try { console.log(name, await f()); } catch (e) { console.log(name, (e as Error).name); } }
async function main(): Promise<void> {
  for (const [name, f] of [["awaitInCase", awaitInCase], ["awaitBefore", awaitBefore], ["fallsThrough", fallsThrough], ["yieldInCase", sum]] as [string, (op: number, n: number) => Promise<number>][]) {
    for (const op of [0, 1]) for (const n of [0, 1, 5, 300]) await attempt(name + " " + op + " " + n, () => f(op, n));
  }
}
main();
