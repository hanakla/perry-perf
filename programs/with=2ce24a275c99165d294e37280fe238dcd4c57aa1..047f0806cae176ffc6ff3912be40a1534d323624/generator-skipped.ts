const name = (run: () => unknown) => { try { return String(run()); } catch (e) { return (e as Error).name; } };
function* g(op: number): Generator<unknown> { switch (op) { case 0: const S = [10, 20]; yield S[0]; break; default: yield S[1]; } }
function* k(op: number): Generator<unknown> { const o: any = {}; switch (op) { case 0: const KEY = "a"; yield 1; o[KEY] = 1; break; default: o[KEY] = 2; yield JSON.stringify(o); } }
function* w(op: number): Generator<unknown> { const a = new Float64Array(64).fill(1); let s = 0; switch (op) { case 0: const W = 8; yield W; break; default: for (let i = 0; i < 8; i++) for (let j = 0; j < W; j++) s += a[i * 8 + j]; yield s; } }
console.log([g, k, w].map((f) => name(() => [...f(1)].join(","))).join(" "));
export {};
