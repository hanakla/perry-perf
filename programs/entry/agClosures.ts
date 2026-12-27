const failure = (e: any): string => e.name + ": " + e.message;
const read = (f: () => any): string => { try { return String(f()); } catch (e) { return failure(e); } };
const readAll = (fs: (() => any)[]): string => fs.map(read).join("|");
async function* agClosures(ops: number[], out: any[]): any { const fs: any[] = []; for (const op of ops) { switch (op) { case 0: const n = fs.length; fs.push(() => n); yield 1; break; default: fs.push(() => n); yield 1; } } out.push(readAll(fs)); }
async function main(): Promise<void> {
  for (const ops of [[1, 0], [0, 0, 1]]) {
    const out: any[] = [];
    try { for await (const _ of agClosures(ops, out)); } catch (e) { out.push(failure(e)); }
    console.log(ops.join(""), out.join());
  }
}
main();
