const failure = (e: any): string => e.name + ": " + e.message;
const read = (f: () => any): string => { try { return String(f()); } catch (e) { return failure(e); } };
const readAll = (fs: (() => any)[]): string => fs.map(read).join("|");
async function asyncAwaits(ops: number[], out: any[]): Promise<void> { for (const op of ops) { switch (op) { case 0: const n = 3; await 0; out.push(n); break; default: await 0; out.push(n); } } }
async function main(): Promise<void> {
  for (const ops of [[1, 0], [0, 0, 1]]) {
    const out: any[] = [];
    try { await asyncAwaits(ops, out); } catch (e) { out.push(failure(e)); }
    console.log(ops.join(""), out.join());
  }
}
main();
