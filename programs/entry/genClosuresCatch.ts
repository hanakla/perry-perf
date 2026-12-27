const failure = (e: any): string => e.name + ": " + e.message;
const read = (f: () => any): string => { try { return String(f()); } catch (e) { return failure(e); } };
const readAll = (fs: (() => any)[]): string => fs.map(read).join("|");
function* genClosuresCatch(ops: number[], out: any[]): any { const fs: any[] = []; for (const op of ops) { try { yield 1; throw new Error("e"); } catch (e) { switch (op) { case 0: const n = fs.length; fs.push(() => n); break; default: fs.push(() => n); } } } out.push(readAll(fs)); }
async function main(): Promise<void> {
  for (const ops of [[1, 0], [0, 0, 1]]) {
    const out: any[] = [];
    try { for (const _ of genClosuresCatch(ops, out)); } catch (e) { out.push(failure(e)); }
    console.log(ops.join(""), out.join());
  }
}
main();
