let seen = "";
const s = (n: string): number => { seen += n; return 1; };
const w = async (n: string): Promise<number> => { seen += n; return 2; };
const twice = (a: number, b?: number) => a * 2;
class Thing { constructor(n: number) {} }
async function call(op: number) { switch (op) { case 0: const f = twice; return f(1); default: return f(s("a"), await w("b")); } }
async function local(op: number) { switch (op) { case 0: const f = (n: number) => n + 1; return f(1); default: return f(await w("b")); } }
async function make(op: number) { switch (op) { case 0: const T = Thing; return new T(1); default: return new T(await w("b")); } }
async function member(op: number) { switch (op) { case 0: const o = { m: twice }; return o.m(1); default: return o.m(await w("b")); } }
async function plain(op: number) { await null; switch (op) { case 0: const f = twice; return f(1); default: return f(s("a")); } }
async function closure() { const read = async () => g(await w("b")); const p = read(); const g = twice; return p; }
const run = async (f: () => Promise<unknown>) => { seen = ""; let r: unknown; try { r = await f(); } catch (e) { r = (e as Error).name.slice(0, 3); } return r + ":" + seen; };
(async () => {
  const out: string[] = [];
  for (const f of [() => call(1), () => local(1), () => make(1), () => member(1), () => plain(1), closure]) out.push(await run(f));
  console.log(out.join(" "));
})();
