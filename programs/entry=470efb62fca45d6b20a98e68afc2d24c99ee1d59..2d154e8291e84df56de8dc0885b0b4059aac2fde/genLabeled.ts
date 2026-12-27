const failure = (e: any): string => e.name + ": " + e.message;
const read = (f: () => any): string => { try { return String(f()); } catch (e) { return failure(e); } };
const readAll = (fs: (() => any)[]): string => fs.map(read).join("|");
function* genLabeled(ops: number[], out: any[]): any { outer: for (const op of ops) { for (;;) { switch (op) { case 0: const n = 3; yield 1; out.push(n); continue outer; default: yield 1; out.push(n); continue outer; } } } }
async function main(): Promise<void> {
  for (const ops of [[1, 0], [0, 0, 1]]) {
    const out: any[] = [];
    try { for (const _ of genLabeled(ops, out)); } catch (e) { out.push(failure(e)); }
    console.log(ops.join(""), out.join());
  }
}
main();
