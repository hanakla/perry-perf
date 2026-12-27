async function f(op: number, out: any[]): any { await 0; switch (op) { case 0: const v = (x: number): number => x + 1; out.push(v(4)); await 0; case 1: await 0; out.push(v(5)); } }
async function main(): Promise<void> {
  const line: string[] = [];
  for (const op of [0, 1]) {
    const out: any[] = [];
    try { await f(op, out); } catch (e) { out.push((e as Error).name); }
    line.push(out.join());
  }
  console.log(line.join(" / "));
}
main();
