const failure = (e: any): string => e.name + ": " + e.message;
const read = (f: () => any): string => { try { return String(f()); } catch (e) { return failure(e); } };
const readAll = (fs: (() => any)[]): string => fs.map(read).join("|");
async function* agCatch(ops: number[], out: any[]): any { for (const op of ops) { try { yield 1; throw new Error("e"); } catch (e) { switch (op) { case 0: const n = 3; out.push(n); break; default: out.push(n); } } } }
async function main(): Promise<void> {
  for (const ops of [[1, 0], [0, 0, 1]]) {
    const out: any[] = [];
    try { for await (const _ of agCatch(ops, out)); } catch (e) { out.push(failure(e)); }
    console.log(ops.join(""), out.join());
  }
}
main();
