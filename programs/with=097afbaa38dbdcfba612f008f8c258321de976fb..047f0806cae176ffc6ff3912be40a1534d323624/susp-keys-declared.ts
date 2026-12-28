// A store by a known key in a function that suspends, with a declaration that has run and with a skipped one.
function add(a: any, b: any): any { return `${a}${b}`; }
function tag(parts: any, v: any): any { return parts.join(v); }
const yes = (v: any): any => v;
const pair = [1, 2];
const all: string[] = [];
const collect = async (r: any): Promise<string> => { if (r[Symbol.asyncIterator] || r[Symbol.iterator]) { let last: unknown; for await (const v of r) last = v; return String(last); } return String(await r); };
const t = async (name: string, run: () => unknown): Promise<void> => { let r: string; try { r = await collect(run()); } catch (e) { r = (e as Error).name.slice(0, 3); } all.push(`${name}=${r}`); };
function* g_store_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k";  target[KEY] = op; break;
    default:  target[KEY] = op;
  }
  yield String(result ?? target.k);
}
function* g_store_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k"; yield 0; target[KEY] = op; break;
    default: yield 0; target[KEY] = op;
  }
  yield String(result ?? target.k);
}
function* g_store_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const KEY = "k";  target[KEY] = op; break;
    default: yield 0; target[KEY] = op;
  }
  yield String(result ?? target.k);
}
function* g_add_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k";  target[KEY] += "z"; break;
    default:  target[KEY] += "z";
  }
  yield String(result ?? target.k);
}
function* g_add_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k"; yield 0; target[KEY] += "z"; break;
    default: yield 0; target[KEY] += "z";
  }
  yield String(result ?? target.k);
}
function* g_add_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const KEY = "k";  target[KEY] += "z"; break;
    default: yield 0; target[KEY] += "z";
  }
  yield String(result ?? target.k);
}
function* g_pattern_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k";  [target[KEY]] = [op]; break;
    default:  [target[KEY]] = [op];
  }
  yield String(result ?? target.k);
}
function* g_pattern_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k"; yield 0; [target[KEY]] = [op]; break;
    default: yield 0; [target[KEY]] = [op];
  }
  yield String(result ?? target.k);
}
function* g_pattern_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const KEY = "k";  [target[KEY]] = [op]; break;
    default: yield 0; [target[KEY]] = [op];
  }
  yield String(result ?? target.k);
}
function* g_head_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k";  for (target[KEY] of [op]); break;
    default:  for (target[KEY] of [op]);
  }
  yield String(result ?? target.k);
}
function* g_head_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k"; yield 0; for (target[KEY] of [op]); break;
    default: yield 0; for (target[KEY] of [op]);
  }
  yield String(result ?? target.k);
}
function* g_head_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const KEY = "k";  for (target[KEY] of [op]); break;
    default: yield 0; for (target[KEY] of [op]);
  }
  yield String(result ?? target.k);
}
function* g_this_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k";  target[KEY] = yes(op); break;
    default:  target[KEY] = yes(op);
  }
  yield String(result ?? target.k);
}
function* g_this_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k"; yield 0; target[KEY] = yes(op); break;
    default: yield 0; target[KEY] = yes(op);
  }
  yield String(result ?? target.k);
}
function* g_this_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const KEY = "k";  target[KEY] = yes(op); break;
    default: yield 0; target[KEY] = yes(op);
  }
  yield String(result ?? target.k);
}
async function a_store_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k";  target[KEY] = op; break;
    default:  target[KEY] = op;
  }
  return String(result ?? target.k);
}
async function a_store_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k"; await null; target[KEY] = op; break;
    default: await null; target[KEY] = op;
  }
  return String(result ?? target.k);
}
async function a_store_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const KEY = "k";  target[KEY] = op; break;
    default: await null; target[KEY] = op;
  }
  return String(result ?? target.k);
}
async function a_add_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k";  target[KEY] += "z"; break;
    default:  target[KEY] += "z";
  }
  return String(result ?? target.k);
}
async function a_add_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k"; await null; target[KEY] += "z"; break;
    default: await null; target[KEY] += "z";
  }
  return String(result ?? target.k);
}
async function a_add_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const KEY = "k";  target[KEY] += "z"; break;
    default: await null; target[KEY] += "z";
  }
  return String(result ?? target.k);
}
async function a_pattern_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k";  [target[KEY]] = [op]; break;
    default:  [target[KEY]] = [op];
  }
  return String(result ?? target.k);
}
async function a_pattern_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k"; await null; [target[KEY]] = [op]; break;
    default: await null; [target[KEY]] = [op];
  }
  return String(result ?? target.k);
}
async function a_pattern_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const KEY = "k";  [target[KEY]] = [op]; break;
    default: await null; [target[KEY]] = [op];
  }
  return String(result ?? target.k);
}
async function a_head_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k";  for (target[KEY] of [op]); break;
    default:  for (target[KEY] of [op]);
  }
  return String(result ?? target.k);
}
async function a_head_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k"; await null; for (target[KEY] of [op]); break;
    default: await null; for (target[KEY] of [op]);
  }
  return String(result ?? target.k);
}
async function a_head_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const KEY = "k";  for (target[KEY] of [op]); break;
    default: await null; for (target[KEY] of [op]);
  }
  return String(result ?? target.k);
}
async function a_this_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k";  target[KEY] = yes(op); break;
    default:  target[KEY] = yes(op);
  }
  return String(result ?? target.k);
}
async function a_this_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k"; await null; target[KEY] = yes(op); break;
    default: await null; target[KEY] = yes(op);
  }
  return String(result ?? target.k);
}
async function a_this_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const KEY = "k";  target[KEY] = yes(op); break;
    default: await null; target[KEY] = yes(op);
  }
  return String(result ?? target.k);
}
async function* ag_store_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k";  target[KEY] = op; break;
    default:  target[KEY] = op;
  }
  yield String(result ?? target.k);
}
async function* ag_store_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k"; yield 0; await null; target[KEY] = op; break;
    default: yield 0; await null; target[KEY] = op;
  }
  yield String(result ?? target.k);
}
async function* ag_store_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const KEY = "k";  target[KEY] = op; break;
    default: yield 0; await null; target[KEY] = op;
  }
  yield String(result ?? target.k);
}
async function* ag_add_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k";  target[KEY] += "z"; break;
    default:  target[KEY] += "z";
  }
  yield String(result ?? target.k);
}
async function* ag_add_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k"; yield 0; await null; target[KEY] += "z"; break;
    default: yield 0; await null; target[KEY] += "z";
  }
  yield String(result ?? target.k);
}
async function* ag_add_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const KEY = "k";  target[KEY] += "z"; break;
    default: yield 0; await null; target[KEY] += "z";
  }
  yield String(result ?? target.k);
}
async function* ag_pattern_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k";  [target[KEY]] = [op]; break;
    default:  [target[KEY]] = [op];
  }
  yield String(result ?? target.k);
}
async function* ag_pattern_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k"; yield 0; await null; [target[KEY]] = [op]; break;
    default: yield 0; await null; [target[KEY]] = [op];
  }
  yield String(result ?? target.k);
}
async function* ag_pattern_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const KEY = "k";  [target[KEY]] = [op]; break;
    default: yield 0; await null; [target[KEY]] = [op];
  }
  yield String(result ?? target.k);
}
async function* ag_head_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k";  for (target[KEY] of [op]); break;
    default:  for (target[KEY] of [op]);
  }
  yield String(result ?? target.k);
}
async function* ag_head_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k"; yield 0; await null; for (target[KEY] of [op]); break;
    default: yield 0; await null; for (target[KEY] of [op]);
  }
  yield String(result ?? target.k);
}
async function* ag_head_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const KEY = "k";  for (target[KEY] of [op]); break;
    default: yield 0; await null; for (target[KEY] of [op]);
  }
  yield String(result ?? target.k);
}
async function* ag_this_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k";  target[KEY] = yes(op); break;
    default:  target[KEY] = yes(op);
  }
  yield String(result ?? target.k);
}
async function* ag_this_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const KEY = "k"; yield 0; await null; target[KEY] = yes(op); break;
    default: yield 0; await null; target[KEY] = yes(op);
  }
  yield String(result ?? target.k);
}
async function* ag_this_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const KEY = "k";  target[KEY] = yes(op); break;
    default: yield 0; await null; target[KEY] = yes(op);
  }
  yield String(result ?? target.k);
}
async function main(): Promise<void> {
  await t("g_store_n", () => g_store_n(0));
  await t("g_store_w", () => g_store_w(0));
  await t("g_store_b", () => g_store_b(0));
  await t("g_add_n", () => g_add_n(0));
  await t("g_add_w", () => g_add_w(0));
  await t("g_add_b", () => g_add_b(0));
  await t("g_pattern_n", () => g_pattern_n(0));
  await t("g_pattern_w", () => g_pattern_w(0));
  await t("g_pattern_b", () => g_pattern_b(0));
  await t("g_head_n", () => g_head_n(0));
  await t("g_head_w", () => g_head_w(0));
  await t("g_head_b", () => g_head_b(0));
  await t("g_this_n", () => g_this_n(0));
  await t("g_this_w", () => g_this_w(0));
  await t("g_this_b", () => g_this_b(0));
  await t("a_store_n", () => a_store_n(0));
  await t("a_store_w", () => a_store_w(0));
  await t("a_store_b", () => a_store_b(0));
  await t("a_add_n", () => a_add_n(0));
  await t("a_add_w", () => a_add_w(0));
  await t("a_add_b", () => a_add_b(0));
  await t("a_pattern_n", () => a_pattern_n(0));
  await t("a_pattern_w", () => a_pattern_w(0));
  await t("a_pattern_b", () => a_pattern_b(0));
  await t("a_head_n", () => a_head_n(0));
  await t("a_head_w", () => a_head_w(0));
  await t("a_head_b", () => a_head_b(0));
  await t("a_this_n", () => a_this_n(0));
  await t("a_this_w", () => a_this_w(0));
  await t("a_this_b", () => a_this_b(0));
  await t("ag_store_n", () => ag_store_n(0));
  await t("ag_store_w", () => ag_store_w(0));
  await t("ag_store_b", () => ag_store_b(0));
  await t("ag_add_n", () => ag_add_n(0));
  await t("ag_add_w", () => ag_add_w(0));
  await t("ag_add_b", () => ag_add_b(0));
  await t("ag_pattern_n", () => ag_pattern_n(0));
  await t("ag_pattern_w", () => ag_pattern_w(0));
  await t("ag_pattern_b", () => ag_pattern_b(0));
  await t("ag_head_n", () => ag_head_n(0));
  await t("ag_head_w", () => ag_head_w(0));
  await t("ag_head_b", () => ag_head_b(0));
  await t("ag_this_n", () => ag_this_n(0));
  await t("ag_this_w", () => ag_this_w(0));
  await t("ag_this_b", () => ag_this_b(0));
  const wrong = all.filter((r) => (/=(Ref|undefined|TypeE?r?r?o?r?|Typ)$/.test(r)));
  console.log(all.join(" "));
  console.log(all.length, "wrong:", wrong.length, wrong.join(" "));
}
main();
export {};
