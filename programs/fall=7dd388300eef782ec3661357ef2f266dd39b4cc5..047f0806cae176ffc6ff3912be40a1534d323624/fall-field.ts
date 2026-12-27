const failure = (e: any): string => e.name + ": " + e.message;
class P { v: any = 0; constructor(a: number) { this.v = a; } }
function inFunction(op: number, n: number): any[] { const out: any[] = []; switch (op) { case 0: const p = new P(n); p.v = n + 5; out.push(p.v); case 1: out.push(p.v); break; default: out.push(-1); } return out; }
function* inGenerator(op: number, n: number): any { const out: any[] = []; yield 0; switch (op) { case 0: const p = new P(n); p.v = n + 5; out.push(p.v); case 1: out.push(p.v); break; default: out.push(-1); } yield out; }
async function inAsync(op: number, n: number): Promise<any[]> { const out: any[] = []; await 0; switch (op) { case 0: const p = new P(n); p.v = n + 5; out.push(p.v); case 1: out.push(p.v); break; default: out.push(-1); } return out; }
for (const op of [0, 1]) {
  try { console.log("function", op, inFunction(op, 4).join()); } catch (e) { console.log("function", op, failure(e)); }
  try { console.log("generator", op, [...inGenerator(op, 4)][1].join()); } catch (e) { console.log("generator", op, failure(e)); }
}
async function main(): Promise<void> { for (const op of [0, 1]) try { console.log("async", op, (await inAsync(op, 4)).join()); } catch (e) { console.log("async", op, failure(e)); } }
main();
