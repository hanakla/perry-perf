// The value handed to `await`, and a declared number that is none.
async function awaited() { const a = [10, 20, 30]; const v = await a[5]; return v === undefined; }
async function awaitedReturn(i: number) { const a = [1.5, 2.5]; return await a[i]; }
async function awaitedParam(a: number[], i: number) { await 0; return a[i]; }
async function lying(a: number[]) { await 0; return a[0]; }
class Box { n: number; constructor(n: number) { this.n = n; } async get() { await 0; return this.n; } }
async function kept(a: number[], i: number) { const v = a[i]; await 0; return v; }
async function tried(a: number[], i: number) { try { await 0; return a[i]; } finally { a.push(1); } }
async function ints(i: number) { const a = [1, 2, 3]; await 0; return a[i] | 0; }
async function bytes(i: number) { const b = new Uint8Array(2); await 0; return b[i]; }
async function floats(i: number) { const b = new Float64Array(2); await 0; return b[i]; }
async function text(s: string, i: number) { await 0; return s.charCodeAt(i); }
async function main() {
  console.log(await awaited(), await awaitedReturn(1), await awaitedReturn(2));
  console.log(await awaitedParam([1, 2], 1), await awaitedParam([1, 2], 2), await awaitedParam([1, 2], -1));
  console.log(await lying(JSON.parse('["7"]')), await lying(JSON.parse("[null]")), await lying(JSON.parse("[true]")));
  const box = new Box(4); console.log(await box.get());
  (box as any).n = "text"; console.log(await box.get());
  (box as any).n = undefined; console.log(await box.get());
  console.log(await kept([1], 0), await kept([1], 1), await tried([1], 0), await tried([1], 9));
  console.log(await ints(1), await ints(9), await bytes(1), await bytes(2), await floats(1), await floats(2));
  console.log(await text("a", 0), await text("a", 1));
}
main();
