const failure = (e: any): string => e.name + ": " + e.message;
function collect(k: number): number[] { const res: number[] = []; for (let i = 0; i < k; i++) res.push(i * 2); return res; }
function inFunction(op: number, n: number): any[] { const out: any[] = []; switch (op) { case 0: const got = collect(3); for (let j = 0; j < got.length; j++) out.push(got[j]); case 1: out.push(got.length); break; default: out.push(-1); } return out; }
function* inGenerator(op: number, n: number): any { const out: any[] = []; yield 0; switch (op) { case 0: const got = collect(3); for (let j = 0; j < got.length; j++) out.push(got[j]); case 1: out.push(got.length); break; default: out.push(-1); } yield out; }
async function inAsync(op: number, n: number): Promise<any[]> { const out: any[] = []; await 0; switch (op) { case 0: const got = collect(3); for (let j = 0; j < got.length; j++) out.push(got[j]); case 1: out.push(got.length); break; default: out.push(-1); } return out; }
for (const op of [0, 1]) {
  try { console.log("function", op, inFunction(op, 4).join()); } catch (e) { console.log("function", op, failure(e)); }
  try { console.log("generator", op, [...inGenerator(op, 4)][1].join()); } catch (e) { console.log("generator", op, failure(e)); }
}
async function main(): Promise<void> { for (const op of [0, 1]) try { console.log("async", op, (await inAsync(op, 4)).join()); } catch (e) { console.log("async", op, failure(e)); } }
main();
