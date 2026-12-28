// A loop with a known bound or callee in a function that suspends, with a declaration that has run and with a skipped one.
function add(a: any, b: any): any { return `${a}${b}`; }
function tag(parts: any, v: any): any { return parts.join(v); }
const yes = (v: any): any => v;
const pair = [1, 2];
function twice(v: number): number { return v * 2; }
const numbers = new Float64Array(64).fill(3);
const out = new Float64Array(64);
const items: { x: number }[] = Array.from({ length: 64 }, () => ({ x: -1 }));
const all: string[] = [];
const collect = async (r: any): Promise<string> => { if (r[Symbol.asyncIterator] || r[Symbol.iterator]) { let last: unknown; for await (const v of r) last = v; return String(last); } return String(await r); };
const t = async (name: string, run: () => unknown): Promise<void> => { let r: string; try { r = await collect(run()); } catch (e) { r = (e as Error).name.slice(0, 3); } all.push(`${name}=${r}`); };
function* g_nested_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8;  result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default:  result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  yield String(result ?? target.k);
}
function* g_nested_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8; yield 0; result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default: yield 0; result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  yield String(result ?? target.k);
}
function* g_nested_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const W = 8;  result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default: yield 0; result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  yield String(result ?? target.k);
}
function* g_rounds_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 5;  for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x; break;
    default:  for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x;
  }
  yield String(result ?? target.k);
}
function* g_rounds_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 5; yield 0; for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x; break;
    default: yield 0; for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x;
  }
  yield String(result ?? target.k);
}
function* g_rounds_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const W = 5;  for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x; break;
    default: yield 0; for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x;
  }
  yield String(result ?? target.k);
}
function* g_callee_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f = twice;  for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63]; break;
    default:  for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63];
  }
  yield String(result ?? target.k);
}
function* g_callee_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f = twice; yield 0; for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63]; break;
    default: yield 0; for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63];
  }
  yield String(result ?? target.k);
}
function* g_callee_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const f = twice;  for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63]; break;
    default: yield 0; for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63];
  }
  yield String(result ?? target.k);
}
function* g_inside_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8;  result = 0; for (let i = 0; i < W; i++) { yield 0; result += numbers[i]; } break;
    default:  result = 0; for (let i = 0; i < W; i++) { yield 0; result += numbers[i]; }
  }
  yield String(result ?? target.k);
}
function* g_inside_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8; yield 0; result = 0; for (let i = 0; i < W; i++) { yield 0; result += numbers[i]; } break;
    default: yield 0; result = 0; for (let i = 0; i < W; i++) { yield 0; result += numbers[i]; }
  }
  yield String(result ?? target.k);
}
function* g_inside_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const W = 8;  result = 0; for (let i = 0; i < W; i++) { yield 0; result += numbers[i]; } break;
    default: yield 0; result = 0; for (let i = 0; i < W; i++) { yield 0; result += numbers[i]; }
  }
  yield String(result ?? target.k);
}
function* g_insidenest_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8;  result = 0; for (let i = 0; i < 3; i++) { yield 0; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default:  result = 0; for (let i = 0; i < 3; i++) { yield 0; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  yield String(result ?? target.k);
}
function* g_insidenest_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8; yield 0; result = 0; for (let i = 0; i < 3; i++) { yield 0; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default: yield 0; result = 0; for (let i = 0; i < 3; i++) { yield 0; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  yield String(result ?? target.k);
}
function* g_insidenest_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const W = 8;  result = 0; for (let i = 0; i < 3; i++) { yield 0; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default: yield 0; result = 0; for (let i = 0; i < 3; i++) { yield 0; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  yield String(result ?? target.k);
}
function* g_insidecall_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f = twice;  result = 0; for (let i = 0; i < 4; i++) { yield 0; result += f(numbers[i]); } break;
    default:  result = 0; for (let i = 0; i < 4; i++) { yield 0; result += f(numbers[i]); }
  }
  yield String(result ?? target.k);
}
function* g_insidecall_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f = twice; yield 0; result = 0; for (let i = 0; i < 4; i++) { yield 0; result += f(numbers[i]); } break;
    default: yield 0; result = 0; for (let i = 0; i < 4; i++) { yield 0; result += f(numbers[i]); }
  }
  yield String(result ?? target.k);
}
function* g_insidecall_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const f = twice;  result = 0; for (let i = 0; i < 4; i++) { yield 0; result += f(numbers[i]); } break;
    default: yield 0; result = 0; for (let i = 0; i < 4; i++) { yield 0; result += f(numbers[i]); }
  }
  yield String(result ?? target.k);
}
async function a_nested_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8;  result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default:  result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  return String(result ?? target.k);
}
async function a_nested_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8; await null; result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default: await null; result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  return String(result ?? target.k);
}
async function a_nested_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const W = 8;  result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default: await null; result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  return String(result ?? target.k);
}
async function a_rounds_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 5;  for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x; break;
    default:  for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x;
  }
  return String(result ?? target.k);
}
async function a_rounds_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 5; await null; for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x; break;
    default: await null; for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x;
  }
  return String(result ?? target.k);
}
async function a_rounds_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const W = 5;  for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x; break;
    default: await null; for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x;
  }
  return String(result ?? target.k);
}
async function a_callee_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f = twice;  for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63]; break;
    default:  for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63];
  }
  return String(result ?? target.k);
}
async function a_callee_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f = twice; await null; for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63]; break;
    default: await null; for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63];
  }
  return String(result ?? target.k);
}
async function a_callee_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const f = twice;  for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63]; break;
    default: await null; for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63];
  }
  return String(result ?? target.k);
}
async function a_inside_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8;  result = 0; for (let i = 0; i < W; i++) { await null; result += numbers[i]; } break;
    default:  result = 0; for (let i = 0; i < W; i++) { await null; result += numbers[i]; }
  }
  return String(result ?? target.k);
}
async function a_inside_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8; await null; result = 0; for (let i = 0; i < W; i++) { await null; result += numbers[i]; } break;
    default: await null; result = 0; for (let i = 0; i < W; i++) { await null; result += numbers[i]; }
  }
  return String(result ?? target.k);
}
async function a_inside_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const W = 8;  result = 0; for (let i = 0; i < W; i++) { await null; result += numbers[i]; } break;
    default: await null; result = 0; for (let i = 0; i < W; i++) { await null; result += numbers[i]; }
  }
  return String(result ?? target.k);
}
async function a_insidenest_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8;  result = 0; for (let i = 0; i < 3; i++) { await null; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default:  result = 0; for (let i = 0; i < 3; i++) { await null; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  return String(result ?? target.k);
}
async function a_insidenest_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8; await null; result = 0; for (let i = 0; i < 3; i++) { await null; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default: await null; result = 0; for (let i = 0; i < 3; i++) { await null; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  return String(result ?? target.k);
}
async function a_insidenest_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const W = 8;  result = 0; for (let i = 0; i < 3; i++) { await null; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default: await null; result = 0; for (let i = 0; i < 3; i++) { await null; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  return String(result ?? target.k);
}
async function a_insidecall_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f = twice;  result = 0; for (let i = 0; i < 4; i++) { await null; result += f(numbers[i]); } break;
    default:  result = 0; for (let i = 0; i < 4; i++) { await null; result += f(numbers[i]); }
  }
  return String(result ?? target.k);
}
async function a_insidecall_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f = twice; await null; result = 0; for (let i = 0; i < 4; i++) { await null; result += f(numbers[i]); } break;
    default: await null; result = 0; for (let i = 0; i < 4; i++) { await null; result += f(numbers[i]); }
  }
  return String(result ?? target.k);
}
async function a_insidecall_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const f = twice;  result = 0; for (let i = 0; i < 4; i++) { await null; result += f(numbers[i]); } break;
    default: await null; result = 0; for (let i = 0; i < 4; i++) { await null; result += f(numbers[i]); }
  }
  return String(result ?? target.k);
}
async function* ag_nested_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8;  result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default:  result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  yield String(result ?? target.k);
}
async function* ag_nested_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8; yield 0; await null; result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default: yield 0; await null; result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  yield String(result ?? target.k);
}
async function* ag_nested_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const W = 8;  result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default: yield 0; await null; result = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  yield String(result ?? target.k);
}
async function* ag_rounds_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 5;  for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x; break;
    default:  for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x;
  }
  yield String(result ?? target.k);
}
async function* ag_rounds_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 5; yield 0; await null; for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x; break;
    default: yield 0; await null; for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x;
  }
  yield String(result ?? target.k);
}
async function* ag_rounds_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const W = 5;  for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x; break;
    default: yield 0; await null; for (let r = 0; r < W; r++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = r + i; } result = items[63].x;
  }
  yield String(result ?? target.k);
}
async function* ag_callee_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f = twice;  for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63]; break;
    default:  for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63];
  }
  yield String(result ?? target.k);
}
async function* ag_callee_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f = twice; yield 0; await null; for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63]; break;
    default: yield 0; await null; for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63];
  }
  yield String(result ?? target.k);
}
async function* ag_callee_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const f = twice;  for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63]; break;
    default: yield 0; await null; for (let i = 0; i < 64; i++) { out[i] = f(numbers[i]); } result = out[63];
  }
  yield String(result ?? target.k);
}
async function* ag_inside_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8;  result = 0; for (let i = 0; i < W; i++) { yield 0; await null; result += numbers[i]; } break;
    default:  result = 0; for (let i = 0; i < W; i++) { yield 0; await null; result += numbers[i]; }
  }
  yield String(result ?? target.k);
}
async function* ag_inside_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8; yield 0; await null; result = 0; for (let i = 0; i < W; i++) { yield 0; await null; result += numbers[i]; } break;
    default: yield 0; await null; result = 0; for (let i = 0; i < W; i++) { yield 0; await null; result += numbers[i]; }
  }
  yield String(result ?? target.k);
}
async function* ag_inside_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const W = 8;  result = 0; for (let i = 0; i < W; i++) { yield 0; await null; result += numbers[i]; } break;
    default: yield 0; await null; result = 0; for (let i = 0; i < W; i++) { yield 0; await null; result += numbers[i]; }
  }
  yield String(result ?? target.k);
}
async function* ag_insidenest_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8;  result = 0; for (let i = 0; i < 3; i++) { yield 0; await null; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default:  result = 0; for (let i = 0; i < 3; i++) { yield 0; await null; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  yield String(result ?? target.k);
}
async function* ag_insidenest_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const W = 8; yield 0; await null; result = 0; for (let i = 0; i < 3; i++) { yield 0; await null; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default: yield 0; await null; result = 0; for (let i = 0; i < 3; i++) { yield 0; await null; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  yield String(result ?? target.k);
}
async function* ag_insidenest_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const W = 8;  result = 0; for (let i = 0; i < 3; i++) { yield 0; await null; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } } break;
    default: yield 0; await null; result = 0; for (let i = 0; i < 3; i++) { yield 0; await null; for (let j = 0; j < W; j++) { result += numbers[i * 8 + j]; } }
  }
  yield String(result ?? target.k);
}
async function* ag_insidecall_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f = twice;  result = 0; for (let i = 0; i < 4; i++) { yield 0; await null; result += f(numbers[i]); } break;
    default:  result = 0; for (let i = 0; i < 4; i++) { yield 0; await null; result += f(numbers[i]); }
  }
  yield String(result ?? target.k);
}
async function* ag_insidecall_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f = twice; yield 0; await null; result = 0; for (let i = 0; i < 4; i++) { yield 0; await null; result += f(numbers[i]); } break;
    default: yield 0; await null; result = 0; for (let i = 0; i < 4; i++) { yield 0; await null; result += f(numbers[i]); }
  }
  yield String(result ?? target.k);
}
async function* ag_insidecall_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const f = twice;  result = 0; for (let i = 0; i < 4; i++) { yield 0; await null; result += f(numbers[i]); } break;
    default: yield 0; await null; result = 0; for (let i = 0; i < 4; i++) { yield 0; await null; result += f(numbers[i]); }
  }
  yield String(result ?? target.k);
}
async function main(): Promise<void> {
  await t("g_nested_n", () => g_nested_n(0));
  await t("g_nested_w", () => g_nested_w(0));
  await t("g_nested_b", () => g_nested_b(0));
  await t("g_rounds_n", () => g_rounds_n(0));
  await t("g_rounds_w", () => g_rounds_w(0));
  await t("g_rounds_b", () => g_rounds_b(0));
  await t("g_callee_n", () => g_callee_n(0));
  await t("g_callee_w", () => g_callee_w(0));
  await t("g_callee_b", () => g_callee_b(0));
  await t("g_inside_n", () => g_inside_n(0));
  await t("g_inside_w", () => g_inside_w(0));
  await t("g_inside_b", () => g_inside_b(0));
  await t("g_insidenest_n", () => g_insidenest_n(0));
  await t("g_insidenest_w", () => g_insidenest_w(0));
  await t("g_insidenest_b", () => g_insidenest_b(0));
  await t("g_insidecall_n", () => g_insidecall_n(0));
  await t("g_insidecall_w", () => g_insidecall_w(0));
  await t("g_insidecall_b", () => g_insidecall_b(0));
  await t("a_nested_n", () => a_nested_n(0));
  await t("a_nested_w", () => a_nested_w(0));
  await t("a_nested_b", () => a_nested_b(0));
  await t("a_rounds_n", () => a_rounds_n(0));
  await t("a_rounds_w", () => a_rounds_w(0));
  await t("a_rounds_b", () => a_rounds_b(0));
  await t("a_callee_n", () => a_callee_n(0));
  await t("a_callee_w", () => a_callee_w(0));
  await t("a_callee_b", () => a_callee_b(0));
  await t("a_inside_n", () => a_inside_n(0));
  await t("a_inside_w", () => a_inside_w(0));
  await t("a_inside_b", () => a_inside_b(0));
  await t("a_insidenest_n", () => a_insidenest_n(0));
  await t("a_insidenest_w", () => a_insidenest_w(0));
  await t("a_insidenest_b", () => a_insidenest_b(0));
  await t("a_insidecall_n", () => a_insidecall_n(0));
  await t("a_insidecall_w", () => a_insidecall_w(0));
  await t("a_insidecall_b", () => a_insidecall_b(0));
  await t("ag_nested_n", () => ag_nested_n(0));
  await t("ag_nested_w", () => ag_nested_w(0));
  await t("ag_nested_b", () => ag_nested_b(0));
  await t("ag_rounds_n", () => ag_rounds_n(0));
  await t("ag_rounds_w", () => ag_rounds_w(0));
  await t("ag_rounds_b", () => ag_rounds_b(0));
  await t("ag_callee_n", () => ag_callee_n(0));
  await t("ag_callee_w", () => ag_callee_w(0));
  await t("ag_callee_b", () => ag_callee_b(0));
  await t("ag_inside_n", () => ag_inside_n(0));
  await t("ag_inside_w", () => ag_inside_w(0));
  await t("ag_inside_b", () => ag_inside_b(0));
  await t("ag_insidenest_n", () => ag_insidenest_n(0));
  await t("ag_insidenest_w", () => ag_insidenest_w(0));
  await t("ag_insidenest_b", () => ag_insidenest_b(0));
  await t("ag_insidecall_n", () => ag_insidecall_n(0));
  await t("ag_insidecall_w", () => ag_insidecall_w(0));
  await t("ag_insidecall_b", () => ag_insidecall_b(0));
  const wrong = all.filter((r) => (/=(Ref|undefined|TypeE?r?r?o?r?|Typ)$/.test(r)));
  console.log(all.join(" "));
  console.log(all.length, "wrong:", wrong.length, wrong.join(" "));
}
main();
export {};
