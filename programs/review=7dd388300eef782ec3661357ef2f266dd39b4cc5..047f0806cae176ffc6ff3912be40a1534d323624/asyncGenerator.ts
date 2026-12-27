class Point { x = 2; get(): number { return this.x; } }
const failure = (e: any): string => e.name + ": " + e.message;
async function asyncNumber(op: number): Promise<any> { await 0; switch (op) { case 0: const n = 3; await 0; return n; default: await 0; return n; } }
async function asyncArray(op: number): Promise<any> { await 0; switch (op) { case 0: const a = [10, 20, 30]; await 0; return a[0]; default: await 0; return a[0]; } }
async function asyncObject(op: number): Promise<any> { await 0; switch (op) { case 0: const p = new Point(); await 0; return p.get(); default: await 0; return p.get(); } }
async function asyncLoop(op: number): Promise<any> { let out = ""; for (const o of [0, op]) { await 0; switch (o) { case 0: const n = 3; await 0; out += n; break; default: await 0; out += n; } } return out; }
async function* asyncGenerator(op: number): any { yield 0; switch (op) { case 0: const a = [10, 20, 30]; yield a[0]; break; default: yield a[0]; } }
async function lastValue(op: number): Promise<any> { let last: any; for await (const v of asyncGenerator(op)) last = v; return last; }
async function main(): Promise<void> {
  const functions: [string, (op: number) => Promise<any>][] = [
    ["asyncNumber", asyncNumber], ["asyncArray", asyncArray], ["asyncObject", asyncObject], ["asyncLoop", asyncLoop], ["asyncGenerator", lastValue],
  ];
  for (const [name, run] of functions) for (const op of [0, 1]) {
    try { console.log(name, op, String(await run(op))); } catch (e) { console.log(name, op, failure(e)); }
  }
}
async function main(): Promise<void> { for (const op of [0, 1]) try { console.log("asyncGenerator", op, String(await lastValue(op))); } catch (e) { console.log("asyncGenerator", op, failure(e)); } }
main();
