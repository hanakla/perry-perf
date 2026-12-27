async function* f(op: number, out: any[]): any { yield 0; switch (op) { case 0: const v = [{ x: 1 }, { x: 2 }]; out.push(v[0].x); yield 0; case 1: yield 0; out.push(v[1].x); } }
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
