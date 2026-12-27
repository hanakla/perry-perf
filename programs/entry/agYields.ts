const failure = (e: any): string => e.name + ": " + e.message;
const read = (f: () => any): string => { try { return String(f()); } catch (e) { return failure(e); } };
const readAll = (fs: (() => any)[]): string => fs.map(read).join("|");
async function* agYields(ops: number[], out: any[]): any { for (const op of ops) { switch (op) { case 0: const n = 3; yield 1; out.push(n); break; default: yield 1; out.push(n); } } }
async function main(): Promise<void> {
  for (const ops of [[1, 0], [0, 0, 1]]) {
    const out: any[] = [];
    try { for await (const _ of agYields(ops, out)); } catch (e) { out.push(failure(e)); }
    console.log(ops.join(""), out.join());
  }
}
main();
