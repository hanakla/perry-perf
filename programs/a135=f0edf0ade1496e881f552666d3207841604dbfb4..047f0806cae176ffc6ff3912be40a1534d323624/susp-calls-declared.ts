// A call of a known function in a function that suspends, with a declaration that has run and with a skipped one.
function add(a: any, b: any): any { return `${a}${b}`; }
function tag(parts: any, v: any): any { return parts.join(v); }
const yes = (v: any): any => v;
const pair = [1, 2];
const all: string[] = [];
const collect = async (r: any): Promise<string> => { if (r[Symbol.asyncIterator] || r[Symbol.iterator]) { let last: unknown; for await (const v of r) last = v; return String(last); } return String(await r); };
const t = async (name: string, run: () => unknown): Promise<void> => { let r: string; try { r = await collect(run()); } catch (e) { r = (e as Error).name.slice(0, 3); } all.push(`${name}=${r}`); };
function* g_call_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = add;  result = f(op, 2); break;
    default:  result = f(op, 2);
  }
  yield String(result ?? target.k);
}
function* g_call_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = add; yield 0; result = f(op, 2); break;
    default: yield 0; result = f(op, 2);
  }
  yield String(result ?? target.k);
}
function* g_call_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const f: any = add;  result = f(op, 2); break;
    default: yield 0; result = f(op, 2);
  }
  yield String(result ?? target.k);
}
function* g_tag_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = tag;  result = f`x${op}y`; break;
    default:  result = f`x${op}y`;
  }
  yield String(result ?? target.k);
}
function* g_tag_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = tag; yield 0; result = f`x${op}y`; break;
    default: yield 0; result = f`x${op}y`;
  }
  yield String(result ?? target.k);
}
function* g_tag_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const f: any = tag;  result = f`x${op}y`; break;
    default: yield 0; result = f`x${op}y`;
  }
  yield String(result ?? target.k);
}
function* g_spread_n(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = add;  result = f(...pair); break;
    default:  result = f(...pair);
  }
  yield String(result ?? target.k);
}
function* g_spread_w(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = add; yield 0; result = f(...pair); break;
    default: yield 0; result = f(...pair);
  }
  yield String(result ?? target.k);
}
function* g_spread_b(op: number): Generator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; const f: any = add;  result = f(...pair); break;
    default: yield 0; result = f(...pair);
  }
  yield String(result ?? target.k);
}
async function a_call_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = add;  result = f(op, 2); break;
    default:  result = f(op, 2);
  }
  return String(result ?? target.k);
}
async function a_call_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = add; await null; result = f(op, 2); break;
    default: await null; result = f(op, 2);
  }
  return String(result ?? target.k);
}
async function a_call_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const f: any = add;  result = f(op, 2); break;
    default: await null; result = f(op, 2);
  }
  return String(result ?? target.k);
}
async function a_tag_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = tag;  result = f`x${op}y`; break;
    default:  result = f`x${op}y`;
  }
  return String(result ?? target.k);
}
async function a_tag_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = tag; await null; result = f`x${op}y`; break;
    default: await null; result = f`x${op}y`;
  }
  return String(result ?? target.k);
}
async function a_tag_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const f: any = tag;  result = f`x${op}y`; break;
    default: await null; result = f`x${op}y`;
  }
  return String(result ?? target.k);
}
async function a_spread_n(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = add;  result = f(...pair); break;
    default:  result = f(...pair);
  }
  return String(result ?? target.k);
}
async function a_spread_w(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = add; await null; result = f(...pair); break;
    default: await null; result = f(...pair);
  }
  return String(result ?? target.k);
}
async function a_spread_b(op: number): Promise<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: await null; const f: any = add;  result = f(...pair); break;
    default: await null; result = f(...pair);
  }
  return String(result ?? target.k);
}
async function* ag_call_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = add;  result = f(op, 2); break;
    default:  result = f(op, 2);
  }
  yield String(result ?? target.k);
}
async function* ag_call_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = add; yield 0; await null; result = f(op, 2); break;
    default: yield 0; await null; result = f(op, 2);
  }
  yield String(result ?? target.k);
}
async function* ag_call_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const f: any = add;  result = f(op, 2); break;
    default: yield 0; await null; result = f(op, 2);
  }
  yield String(result ?? target.k);
}
async function* ag_tag_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = tag;  result = f`x${op}y`; break;
    default:  result = f`x${op}y`;
  }
  yield String(result ?? target.k);
}
async function* ag_tag_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = tag; yield 0; await null; result = f`x${op}y`; break;
    default: yield 0; await null; result = f`x${op}y`;
  }
  yield String(result ?? target.k);
}
async function* ag_tag_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const f: any = tag;  result = f`x${op}y`; break;
    default: yield 0; await null; result = f`x${op}y`;
  }
  yield String(result ?? target.k);
}
async function* ag_spread_n(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = add;  result = f(...pair); break;
    default:  result = f(...pair);
  }
  yield String(result ?? target.k);
}
async function* ag_spread_w(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0:  const f: any = add; yield 0; await null; result = f(...pair); break;
    default: yield 0; await null; result = f(...pair);
  }
  yield String(result ?? target.k);
}
async function* ag_spread_b(op: number): AsyncGenerator<unknown> {
  const target: any = { k: "o" };
  let result: any;
  switch (op) {
    case 0: yield 0; await null; const f: any = add;  result = f(...pair); break;
    default: yield 0; await null; result = f(...pair);
  }
  yield String(result ?? target.k);
}
async function main(): Promise<void> {
  await t("g_call_n", () => g_call_n(0));
  await t("g_call_w", () => g_call_w(0));
  await t("g_call_b", () => g_call_b(0));
  await t("g_tag_n", () => g_tag_n(0));
  await t("g_tag_w", () => g_tag_w(0));
  await t("g_tag_b", () => g_tag_b(0));
  await t("g_spread_n", () => g_spread_n(0));
  await t("g_spread_w", () => g_spread_w(0));
  await t("g_spread_b", () => g_spread_b(0));
  await t("a_call_n", () => a_call_n(0));
  await t("a_call_w", () => a_call_w(0));
  await t("a_call_b", () => a_call_b(0));
  await t("a_tag_n", () => a_tag_n(0));
  await t("a_tag_w", () => a_tag_w(0));
  await t("a_tag_b", () => a_tag_b(0));
  await t("a_spread_n", () => a_spread_n(0));
  await t("a_spread_w", () => a_spread_w(0));
  await t("a_spread_b", () => a_spread_b(0));
  await t("ag_call_n", () => ag_call_n(0));
  await t("ag_call_w", () => ag_call_w(0));
  await t("ag_call_b", () => ag_call_b(0));
  await t("ag_tag_n", () => ag_tag_n(0));
  await t("ag_tag_w", () => ag_tag_w(0));
  await t("ag_tag_b", () => ag_tag_b(0));
  await t("ag_spread_n", () => ag_spread_n(0));
  await t("ag_spread_w", () => ag_spread_w(0));
  await t("ag_spread_b", () => ag_spread_b(0));
  const wrong = all.filter((r) => (/=(Ref|undefined|TypeE?r?r?o?r?|Typ)$/.test(r)));
  console.log(all.join(" "));
  console.log(all.length, "wrong:", wrong.length, wrong.join(" "));
}
main();
export {};
