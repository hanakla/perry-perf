async function* f(op: number, out: any[]): any { yield 0; switch (op) { case 0: const v = (x: number): number => x + 1; out.push(v(4)); yield 0; case 1: yield 0; out.push(v(5)); } }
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
