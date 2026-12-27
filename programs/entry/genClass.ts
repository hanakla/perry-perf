const failure = (e: any): string => e.name + ": " + e.message;
const read = (f: () => any): string => { try { return String(f()); } catch (e) { return failure(e); } };
const readAll = (fs: (() => any)[]): string => fs.map(read).join("|");
function* genClass(ops: number[], out: any[]): any { for (const op of ops) { yield 1; switch (op) { case 0: class Box { v = op + 5; } out.push(new Box().v); break; default: out.push(new Box().v); } } }
async function main(): Promise<void> {
  for (const ops of [[1, 0], [0, 0, 1]]) {
    const out: any[] = [];
    try { for (const _ of genClass(ops, out)); } catch (e) { out.push(failure(e)); }
    console.log(ops.join(""), out.join());
  }
}
main();
