function collect(k: number): number[] { const res: number[] = []; for (let i = 0; i < k; i++) res.push(i * 2); return res; }
async function* f(op: number, out: any[]): any { yield 0; switch (op) { case 0: const v = collect(3); for (let j = 0; j < v.length; j++) out.push(v[j]); yield 0; case 1: yield 0; out.push(v.length); } }
async function main(): Promise<void> {
  const line: string[] = [];
  for (const op of [0, 1]) {
    const out: any[] = [];
    try { for await (const _ of f(op, out)); } catch (e) { out.push((e as Error).name); }
    line.push(out.join());
  }
  console.log(line.join(" / "));
}
main();
