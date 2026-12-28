// An element of a known array in a function that suspends, with a declaration that has run and with a skipped one.
function add(a: any, b: any): any { return `${a}${b}`; }
function tag(parts: any, v: any): any { return parts.join(v); }
const yes = (v: any): any => v;
const pair = [1, 2];
const all: string[] = [];
const collect = async (r: any): Promise<string> => { if (r[Symbol.asyncIterator] || r[Symbol.iterator]) { let last: unknown; for await (const v of r) last = v; return String(last); } return String(await r); };
const t = async (name: string, run: () => unknown): Promise<void> => { let r: string; try { r = await collect(run()); } catch (e) { r = (e as Error).name.slice(0, 3); } all.push(`${name}=${r}`); };
function* g_item_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20];  result = S[1]; break;
    default:  result = S[1];
  }
  yield String(result ?? target.k);
}
function* g_item_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20]; yield 0; result = S[1]; break;
    default: yield 0; result = S[1];
  }
  yield String(result ?? target.k);
}
function* g_item_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const S = [10, 20];  result = S[1]; break;
    default: yield 0; result = S[1];
  }
  yield String(result ?? target.k);
}
function* g_sum_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20];  result = S[0] + S[1] * 2; break;
    default:  result = S[0] + S[1] * 2;
  }
  yield String(result ?? target.k);
}
function* g_sum_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20]; yield 0; result = S[0] + S[1] * 2; break;
    default: yield 0; result = S[0] + S[1] * 2;
  }
  yield String(result ?? target.k);
}
function* g_sum_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const S = [10, 20];  result = S[0] + S[1] * 2; break;
    default: yield 0; result = S[0] + S[1] * 2;
  }
  yield String(result ?? target.k);
}
function* g_index_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [1, 0];  result = pair[S[0]]; break;
    default:  result = pair[S[0]];
  }
  yield String(result ?? target.k);
}
function* g_index_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [1, 0]; yield 0; result = pair[S[0]]; break;
    default: yield 0; result = pair[S[0]];
  }
  yield String(result ?? target.k);
}
function* g_index_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const S = [1, 0];  result = pair[S[0]]; break;
    default: yield 0; result = pair[S[0]];
  }
  yield String(result ?? target.k);
}
function* g_loop_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20];  result = 0; for (let i = 0; i < 4; i++) result += S[1]; break;
    default:  result = 0; for (let i = 0; i < 4; i++) result += S[1];
  }
  yield String(result ?? target.k);
}
function* g_loop_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20]; yield 0; result = 0; for (let i = 0; i < 4; i++) result += S[1]; break;
    default: yield 0; result = 0; for (let i = 0; i < 4; i++) result += S[1];
  }
  yield String(result ?? target.k);
}
function* g_loop_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const S = [10, 20];  result = 0; for (let i = 0; i < 4; i++) result += S[1]; break;
    default: yield 0; result = 0; for (let i = 0; i < 4; i++) result += S[1];
  }
  yield String(result ?? target.k);
}
function* g_inside_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20];  result = 0; for (let i = 0; i < 4; i++) { yield 0; result += S[1]; } break;
    default:  result = 0; for (let i = 0; i < 4; i++) { yield 0; result += S[1]; }
  }
  yield String(result ?? target.k);
}
function* g_inside_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20]; yield 0; result = 0; for (let i = 0; i < 4; i++) { yield 0; result += S[1]; } break;
    default: yield 0; result = 0; for (let i = 0; i < 4; i++) { yield 0; result += S[1]; }
  }
  yield String(result ?? target.k);
}
function* g_inside_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const S = [10, 20];  result = 0; for (let i = 0; i < 4; i++) { yield 0; result += S[1]; } break;
    default: yield 0; result = 0; for (let i = 0; i < 4; i++) { yield 0; result += S[1]; }
  }
  yield String(result ?? target.k);
}
async function a_item_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20];  result = S[1]; break;
    default:  result = S[1];
  }
  return String(result ?? target.k);
}
async function a_item_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20]; await null; result = S[1]; break;
    default: await null; result = S[1];
  }
  return String(result ?? target.k);
}
async function a_item_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const S = [10, 20];  result = S[1]; break;
    default: await null; result = S[1];
  }
  return String(result ?? target.k);
}
async function a_sum_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20];  result = S[0] + S[1] * 2; break;
    default:  result = S[0] + S[1] * 2;
  }
  return String(result ?? target.k);
}
async function a_sum_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20]; await null; result = S[0] + S[1] * 2; break;
    default: await null; result = S[0] + S[1] * 2;
  }
  return String(result ?? target.k);
}
async function a_sum_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const S = [10, 20];  result = S[0] + S[1] * 2; break;
    default: await null; result = S[0] + S[1] * 2;
  }
  return String(result ?? target.k);
}
async function a_index_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [1, 0];  result = pair[S[0]]; break;
    default:  result = pair[S[0]];
  }
  return String(result ?? target.k);
}
async function a_index_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [1, 0]; await null; result = pair[S[0]]; break;
    default: await null; result = pair[S[0]];
  }
  return String(result ?? target.k);
}
async function a_index_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const S = [1, 0];  result = pair[S[0]]; break;
    default: await null; result = pair[S[0]];
  }
  return String(result ?? target.k);
}
async function a_loop_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20];  result = 0; for (let i = 0; i < 4; i++) result += S[1]; break;
    default:  result = 0; for (let i = 0; i < 4; i++) result += S[1];
  }
  return String(result ?? target.k);
}
async function a_loop_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20]; await null; result = 0; for (let i = 0; i < 4; i++) result += S[1]; break;
    default: await null; result = 0; for (let i = 0; i < 4; i++) result += S[1];
  }
  return String(result ?? target.k);
}
async function a_loop_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const S = [10, 20];  result = 0; for (let i = 0; i < 4; i++) result += S[1]; break;
    default: await null; result = 0; for (let i = 0; i < 4; i++) result += S[1];
  }
  return String(result ?? target.k);
}
async function a_inside_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20];  result = 0; for (let i = 0; i < 4; i++) { await null; result += S[1]; } break;
    default:  result = 0; for (let i = 0; i < 4; i++) { await null; result += S[1]; }
  }
  return String(result ?? target.k);
}
async function a_inside_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20]; await null; result = 0; for (let i = 0; i < 4; i++) { await null; result += S[1]; } break;
    default: await null; result = 0; for (let i = 0; i < 4; i++) { await null; result += S[1]; }
  }
  return String(result ?? target.k);
}
async function a_inside_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const S = [10, 20];  result = 0; for (let i = 0; i < 4; i++) { await null; result += S[1]; } break;
    default: await null; result = 0; for (let i = 0; i < 4; i++) { await null; result += S[1]; }
  }
  return String(result ?? target.k);
}
async function* ag_item_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20];  result = S[1]; break;
    default:  result = S[1];
  }
  yield String(result ?? target.k);
}
async function* ag_item_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20]; yield 0; await null; result = S[1]; break;
    default: yield 0; await null; result = S[1];
  }
  yield String(result ?? target.k);
}
async function* ag_item_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const S = [10, 20];  result = S[1]; break;
    default: yield 0; await null; result = S[1];
  }
  yield String(result ?? target.k);
}
async function* ag_sum_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20];  result = S[0] + S[1] * 2; break;
    default:  result = S[0] + S[1] * 2;
  }
  yield String(result ?? target.k);
}
async function* ag_sum_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20]; yield 0; await null; result = S[0] + S[1] * 2; break;
    default: yield 0; await null; result = S[0] + S[1] * 2;
  }
  yield String(result ?? target.k);
}
async function* ag_sum_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const S = [10, 20];  result = S[0] + S[1] * 2; break;
    default: yield 0; await null; result = S[0] + S[1] * 2;
  }
  yield String(result ?? target.k);
}
async function* ag_index_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [1, 0];  result = pair[S[0]]; break;
    default:  result = pair[S[0]];
  }
  yield String(result ?? target.k);
}
async function* ag_index_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [1, 0]; yield 0; await null; result = pair[S[0]]; break;
    default: yield 0; await null; result = pair[S[0]];
  }
  yield String(result ?? target.k);
}
async function* ag_index_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const S = [1, 0];  result = pair[S[0]]; break;
    default: yield 0; await null; result = pair[S[0]];
  }
  yield String(result ?? target.k);
}
async function* ag_loop_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20];  result = 0; for (let i = 0; i < 4; i++) result += S[1]; break;
    default:  result = 0; for (let i = 0; i < 4; i++) result += S[1];
  }
  yield String(result ?? target.k);
}
async function* ag_loop_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20]; yield 0; await null; result = 0; for (let i = 0; i < 4; i++) result += S[1]; break;
    default: yield 0; await null; result = 0; for (let i = 0; i < 4; i++) result += S[1];
  }
  yield String(result ?? target.k);
}
async function* ag_loop_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const S = [10, 20];  result = 0; for (let i = 0; i < 4; i++) result += S[1]; break;
    default: yield 0; await null; result = 0; for (let i = 0; i < 4; i++) result += S[1];
  }
  yield String(result ?? target.k);
}
async function* ag_inside_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20];  result = 0; for (let i = 0; i < 4; i++) { yield 0; await null; result += S[1]; } break;
    default:  result = 0; for (let i = 0; i < 4; i++) { yield 0; await null; result += S[1]; }
  }
  yield String(result ?? target.k);
}
async function* ag_inside_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const S = [10, 20]; yield 0; await null; result = 0; for (let i = 0; i < 4; i++) { yield 0; await null; result += S[1]; } break;
    default: yield 0; await null; result = 0; for (let i = 0; i < 4; i++) { yield 0; await null; result += S[1]; }
  }
  yield String(result ?? target.k);
}
async function* ag_inside_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const S = [10, 20];  result = 0; for (let i = 0; i < 4; i++) { yield 0; await null; result += S[1]; } break;
    default: yield 0; await null; result = 0; for (let i = 0; i < 4; i++) { yield 0; await null; result += S[1]; }
  }
  yield String(result ?? target.k);
}
async function main(): Promise<void> {
  await t("g_item_n", () => g_item_n(0));
  await t("g_item_w", () => g_item_w(0));
  await t("g_item_b", () => g_item_b(0));
  await t("g_sum_n", () => g_sum_n(0));
  await t("g_sum_w", () => g_sum_w(0));
  await t("g_sum_b", () => g_sum_b(0));
  await t("g_index_n", () => g_index_n(0));
  await t("g_index_w", () => g_index_w(0));
  await t("g_index_b", () => g_index_b(0));
  await t("g_loop_n", () => g_loop_n(0));
  await t("g_loop_w", () => g_loop_w(0));
  await t("g_loop_b", () => g_loop_b(0));
  await t("g_inside_n", () => g_inside_n(0));
  await t("g_inside_w", () => g_inside_w(0));
  await t("g_inside_b", () => g_inside_b(0));
  await t("a_item_n", () => a_item_n(0));
  await t("a_item_w", () => a_item_w(0));
  await t("a_item_b", () => a_item_b(0));
  await t("a_sum_n", () => a_sum_n(0));
  await t("a_sum_w", () => a_sum_w(0));
  await t("a_sum_b", () => a_sum_b(0));
  await t("a_index_n", () => a_index_n(0));
  await t("a_index_w", () => a_index_w(0));
  await t("a_index_b", () => a_index_b(0));
  await t("a_loop_n", () => a_loop_n(0));
  await t("a_loop_w", () => a_loop_w(0));
  await t("a_loop_b", () => a_loop_b(0));
  await t("a_inside_n", () => a_inside_n(0));
  await t("a_inside_w", () => a_inside_w(0));
  await t("a_inside_b", () => a_inside_b(0));
  await t("ag_item_n", () => ag_item_n(0));
  await t("ag_item_w", () => ag_item_w(0));
  await t("ag_item_b", () => ag_item_b(0));
  await t("ag_sum_n", () => ag_sum_n(0));
  await t("ag_sum_w", () => ag_sum_w(0));
  await t("ag_sum_b", () => ag_sum_b(0));
  await t("ag_index_n", () => ag_index_n(0));
  await t("ag_index_w", () => ag_index_w(0));
  await t("ag_index_b", () => ag_index_b(0));
  await t("ag_loop_n", () => ag_loop_n(0));
  await t("ag_loop_w", () => ag_loop_w(0));
  await t("ag_loop_b", () => ag_loop_b(0));
  await t("ag_inside_n", () => ag_inside_n(0));
  await t("ag_inside_w", () => ag_inside_w(0));
  await t("ag_inside_b", () => ag_inside_b(0));
  const wrong = all.filter((r) => (/=(Ref|undefined|TypeE?r?r?o?r?|Typ)$/.test(r)));
  console.log(all.join(" "));
  console.log(all.length, "wrong:", wrong.length, wrong.join(" "));
}
main();
export {};
