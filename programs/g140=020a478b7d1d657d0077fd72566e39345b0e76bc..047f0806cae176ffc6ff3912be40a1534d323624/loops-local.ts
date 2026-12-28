// A loop whose variables live between two waits, with a known bound.
type Item = { x: number };
const numbers = new Float64Array(64).fill(3);
const make = (): Item[] => Array.from({ length: 64 }, () => ({ x: -1 }));
const all: string[] = [];
const t = async (name: string, run: () => any): Promise<void> => { let r: string; try { const v = run(); let last: unknown = v; if (v[Symbol.iterator] || v[Symbol.asyncIterator]) { for await (const x of v) last = x; } else last = await v; r = String(last); } catch (e) { r = (e as Error).name.slice(0, 3); } all.push(`${name}=${r}`); };
function* g_nested_n(op: number) {
  let r: any;
  yield 0;
  switch (op) {
    case 0: const W = 8;  { const a = new Float64Array(64).fill(3); let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += a[i * 8 + j]; } } r = s; } break;
    default:  { const a = new Float64Array(64).fill(3); let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += a[i * 8 + j]; } } r = s; }
  }
  yield r;
}
function* g_nested_w(op: number) {
  let r: any;
  yield 0;
  switch (op) {
    case 0: const W = 8; yield 0; { const a = new Float64Array(64).fill(3); let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += a[i * 8 + j]; } } r = s; } break;
    default: yield 0; { const a = new Float64Array(64).fill(3); let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += a[i * 8 + j]; } } r = s; }
  }
  yield r;
}
function* g_param_n(op: number) {
  let r: any;
  yield 0;
  switch (op) {
    case 0: const W = 8;  { let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += numbers[i * 8 + j]; } } r = s; } break;
    default:  { let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += numbers[i * 8 + j]; } } r = s; }
  }
  yield r;
}
function* g_param_w(op: number) {
  let r: any;
  yield 0;
  switch (op) {
    case 0: const W = 8; yield 0; { let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += numbers[i * 8 + j]; } } r = s; } break;
    default: yield 0; { let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += numbers[i * 8 + j]; } } r = s; }
  }
  yield r;
}
function* g_rounds_n(op: number) {
  let r: any;
  yield 0;
  switch (op) {
    case 0: const W = 5;  { const items: Item[] = make(); for (let q = 0; q < W; q++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = q + i; } r = items[63].x; } break;
    default:  { const items: Item[] = make(); for (let q = 0; q < W; q++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = q + i; } r = items[63].x; }
  }
  yield r;
}
function* g_rounds_w(op: number) {
  let r: any;
  yield 0;
  switch (op) {
    case 0: const W = 5; yield 0; { const items: Item[] = make(); for (let q = 0; q < W; q++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = q + i; } r = items[63].x; } break;
    default: yield 0; { const items: Item[] = make(); for (let q = 0; q < W; q++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = q + i; } r = items[63].x; }
  }
  yield r;
}
async function a_nested_n(op: number) {
  let r: any;
  await null;
  switch (op) {
    case 0: const W = 8;  { const a = new Float64Array(64).fill(3); let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += a[i * 8 + j]; } } r = s; } break;
    default:  { const a = new Float64Array(64).fill(3); let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += a[i * 8 + j]; } } r = s; }
  }
  return r;
}
async function a_nested_w(op: number) {
  let r: any;
  await null;
  switch (op) {
    case 0: const W = 8; await null; { const a = new Float64Array(64).fill(3); let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += a[i * 8 + j]; } } r = s; } break;
    default: await null; { const a = new Float64Array(64).fill(3); let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += a[i * 8 + j]; } } r = s; }
  }
  return r;
}
async function a_param_n(op: number) {
  let r: any;
  await null;
  switch (op) {
    case 0: const W = 8;  { let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += numbers[i * 8 + j]; } } r = s; } break;
    default:  { let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += numbers[i * 8 + j]; } } r = s; }
  }
  return r;
}
async function a_param_w(op: number) {
  let r: any;
  await null;
  switch (op) {
    case 0: const W = 8; await null; { let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += numbers[i * 8 + j]; } } r = s; } break;
    default: await null; { let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += numbers[i * 8 + j]; } } r = s; }
  }
  return r;
}
async function a_rounds_n(op: number) {
  let r: any;
  await null;
  switch (op) {
    case 0: const W = 5;  { const items: Item[] = make(); for (let q = 0; q < W; q++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = q + i; } r = items[63].x; } break;
    default:  { const items: Item[] = make(); for (let q = 0; q < W; q++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = q + i; } r = items[63].x; }
  }
  return r;
}
async function a_rounds_w(op: number) {
  let r: any;
  await null;
  switch (op) {
    case 0: const W = 5; await null; { const items: Item[] = make(); for (let q = 0; q < W; q++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = q + i; } r = items[63].x; } break;
    default: await null; { const items: Item[] = make(); for (let q = 0; q < W; q++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = q + i; } r = items[63].x; }
  }
  return r;
}
async function* ag_nested_n(op: number) {
  let r: any;
  yield 0; await null;
  switch (op) {
    case 0: const W = 8;  { const a = new Float64Array(64).fill(3); let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += a[i * 8 + j]; } } r = s; } break;
    default:  { const a = new Float64Array(64).fill(3); let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += a[i * 8 + j]; } } r = s; }
  }
  yield r;
}
async function* ag_nested_w(op: number) {
  let r: any;
  yield 0; await null;
  switch (op) {
    case 0: const W = 8; yield 0; await null; { const a = new Float64Array(64).fill(3); let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += a[i * 8 + j]; } } r = s; } break;
    default: yield 0; await null; { const a = new Float64Array(64).fill(3); let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += a[i * 8 + j]; } } r = s; }
  }
  yield r;
}
async function* ag_param_n(op: number) {
  let r: any;
  yield 0; await null;
  switch (op) {
    case 0: const W = 8;  { let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += numbers[i * 8 + j]; } } r = s; } break;
    default:  { let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += numbers[i * 8 + j]; } } r = s; }
  }
  yield r;
}
async function* ag_param_w(op: number) {
  let r: any;
  yield 0; await null;
  switch (op) {
    case 0: const W = 8; yield 0; await null; { let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += numbers[i * 8 + j]; } } r = s; } break;
    default: yield 0; await null; { let s = 0; for (let i = 0; i < 8; i++) { for (let j = 0; j < W; j++) { s += numbers[i * 8 + j]; } } r = s; }
  }
  yield r;
}
async function* ag_rounds_n(op: number) {
  let r: any;
  yield 0; await null;
  switch (op) {
    case 0: const W = 5;  { const items: Item[] = make(); for (let q = 0; q < W; q++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = q + i; } r = items[63].x; } break;
    default:  { const items: Item[] = make(); for (let q = 0; q < W; q++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = q + i; } r = items[63].x; }
  }
  yield r;
}
async function* ag_rounds_w(op: number) {
  let r: any;
  yield 0; await null;
  switch (op) {
    case 0: const W = 5; yield 0; await null; { const items: Item[] = make(); for (let q = 0; q < W; q++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = q + i; } r = items[63].x; } break;
    default: yield 0; await null; { const items: Item[] = make(); for (let q = 0; q < W; q++) for (let i = 0; i < 64; i++) { const o = items[i]; o.x = q + i; } r = items[63].x; }
  }
  yield r;
}
async function main(): Promise<void> {
  await t("g_nested_n0", () => g_nested_n(0));
  await t("g_nested_n1", () => g_nested_n(1));
  await t("g_nested_w0", () => g_nested_w(0));
  await t("g_nested_w1", () => g_nested_w(1));
  await t("g_param_n0", () => g_param_n(0));
  await t("g_param_n1", () => g_param_n(1));
  await t("g_param_w0", () => g_param_w(0));
  await t("g_param_w1", () => g_param_w(1));
  await t("g_rounds_n0", () => g_rounds_n(0));
  await t("g_rounds_n1", () => g_rounds_n(1));
  await t("g_rounds_w0", () => g_rounds_w(0));
  await t("g_rounds_w1", () => g_rounds_w(1));
  await t("a_nested_n0", () => a_nested_n(0));
  await t("a_nested_n1", () => a_nested_n(1));
  await t("a_nested_w0", () => a_nested_w(0));
  await t("a_nested_w1", () => a_nested_w(1));
  await t("a_param_n0", () => a_param_n(0));
  await t("a_param_n1", () => a_param_n(1));
  await t("a_param_w0", () => a_param_w(0));
  await t("a_param_w1", () => a_param_w(1));
  await t("a_rounds_n0", () => a_rounds_n(0));
  await t("a_rounds_n1", () => a_rounds_n(1));
  await t("a_rounds_w0", () => a_rounds_w(0));
  await t("a_rounds_w1", () => a_rounds_w(1));
  await t("ag_nested_n0", () => ag_nested_n(0));
  await t("ag_nested_n1", () => ag_nested_n(1));
  await t("ag_nested_w0", () => ag_nested_w(0));
  await t("ag_nested_w1", () => ag_nested_w(1));
  await t("ag_param_n0", () => ag_param_n(0));
  await t("ag_param_n1", () => ag_param_n(1));
  await t("ag_param_w0", () => ag_param_w(0));
  await t("ag_param_w1", () => ag_param_w(1));
  await t("ag_rounds_n0", () => ag_rounds_n(0));
  await t("ag_rounds_n1", () => ag_rounds_n(1));
  await t("ag_rounds_w0", () => ag_rounds_w(0));
  await t("ag_rounds_w1", () => ag_rounds_w(1));
  const wrong = all.filter((r) => /1=/.test(r) !== r.endsWith("=Ref"));
  console.log(all.join(" "));
  console.log(all.length, "wrong:", wrong.length, wrong.join(" "));
}
main();
export {};
