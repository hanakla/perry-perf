// A closure in a function that suspends reads a known constant before and after its declaration.
function twice(v: any): any { return v * 2; }
const all: string[] = [];
const t = (f: () => unknown): string => { try { return String(f()); } catch (e) { return (e as Error).name.slice(0, 3); } };
const collect = async (r: any): Promise<string> => { let last: unknown = r; if (r[Symbol.asyncIterator] || r[Symbol.iterator]) { for await (const v of r) last = v; } else last = await r; return String(last); };

function* g_item_n() { const read = () => S[1];  const early = t(read);  const S = [10, 20];  const late = t(read);  yield `${early}/${late}`; }
function* gh_item_n() {  const early = t(read); const S = [10, 20];  const late = t(read); yield `${early}/${late}`; function read() { return S[1]; } }
function* g_item_w() { const read = () => S[1]; yield 0; const early = t(read); yield 0; const S = [10, 20];  const late = t(read);  yield `${early}/${late}`; }
function* gh_item_w() { yield 0; const early = t(read); const S = [10, 20];  const late = t(read); yield `${early}/${late}`; function read() { return S[1]; } }
function* g_item_d() { const read = () => S[1];  const early = t(read);  const S = [10, 20]; yield 0; const late = t(read); yield 0; yield `${early}/${late}`; }
function* gh_item_d() {  const early = t(read); const S = [10, 20]; yield 0; const late = t(read); yield `${early}/${late}`; function read() { return S[1]; } }
function* g_callee_n() { const read = () => S(21);  const early = t(read);  const S = twice;  const late = t(read);  yield `${early}/${late}`; }
function* gh_callee_n() {  const early = t(read); const S = twice;  const late = t(read); yield `${early}/${late}`; function read() { return S(21); } }
function* g_callee_w() { const read = () => S(21); yield 0; const early = t(read); yield 0; const S = twice;  const late = t(read);  yield `${early}/${late}`; }
function* gh_callee_w() { yield 0; const early = t(read); const S = twice;  const late = t(read); yield `${early}/${late}`; function read() { return S(21); } }
function* g_callee_d() { const read = () => S(21);  const early = t(read);  const S = twice; yield 0; const late = t(read); yield 0; yield `${early}/${late}`; }
function* gh_callee_d() {  const early = t(read); const S = twice; yield 0; const late = t(read); yield `${early}/${late}`; function read() { return S(21); } }
async function a_item_n() { const read = () => S[1];  const early = t(read);  const S = [10, 20];  const late = t(read);  return `${early}/${late}`; }
async function ah_item_n() {  const early = t(read); const S = [10, 20];  const late = t(read); return `${early}/${late}`; function read() { return S[1]; } }
async function a_item_w() { const read = () => S[1]; await null; const early = t(read); await null; const S = [10, 20];  const late = t(read);  return `${early}/${late}`; }
async function ah_item_w() { await null; const early = t(read); const S = [10, 20];  const late = t(read); return `${early}/${late}`; function read() { return S[1]; } }
async function a_item_d() { const read = () => S[1];  const early = t(read);  const S = [10, 20]; await null; const late = t(read); await null; return `${early}/${late}`; }
async function ah_item_d() {  const early = t(read); const S = [10, 20]; await null; const late = t(read); return `${early}/${late}`; function read() { return S[1]; } }
async function a_callee_n() { const read = () => S(21);  const early = t(read);  const S = twice;  const late = t(read);  return `${early}/${late}`; }
async function ah_callee_n() {  const early = t(read); const S = twice;  const late = t(read); return `${early}/${late}`; function read() { return S(21); } }
async function a_callee_w() { const read = () => S(21); await null; const early = t(read); await null; const S = twice;  const late = t(read);  return `${early}/${late}`; }
async function ah_callee_w() { await null; const early = t(read); const S = twice;  const late = t(read); return `${early}/${late}`; function read() { return S(21); } }
async function a_callee_d() { const read = () => S(21);  const early = t(read);  const S = twice; await null; const late = t(read); await null; return `${early}/${late}`; }
async function ah_callee_d() {  const early = t(read); const S = twice; await null; const late = t(read); return `${early}/${late}`; function read() { return S(21); } }
async function* ag_item_n() { const read = () => S[1];  const early = t(read);  const S = [10, 20];  const late = t(read);  yield `${early}/${late}`; }
async function* agh_item_n() {  const early = t(read); const S = [10, 20];  const late = t(read); yield `${early}/${late}`; function read() { return S[1]; } }
async function* ag_item_w() { const read = () => S[1]; yield 0; await null; const early = t(read); yield 0; await null; const S = [10, 20];  const late = t(read);  yield `${early}/${late}`; }
async function* agh_item_w() { yield 0; await null; const early = t(read); const S = [10, 20];  const late = t(read); yield `${early}/${late}`; function read() { return S[1]; } }
async function* ag_item_d() { const read = () => S[1];  const early = t(read);  const S = [10, 20]; yield 0; await null; const late = t(read); yield 0; await null; yield `${early}/${late}`; }
async function* agh_item_d() {  const early = t(read); const S = [10, 20]; yield 0; await null; const late = t(read); yield `${early}/${late}`; function read() { return S[1]; } }
async function* ag_callee_n() { const read = () => S(21);  const early = t(read);  const S = twice;  const late = t(read);  yield `${early}/${late}`; }
async function* agh_callee_n() {  const early = t(read); const S = twice;  const late = t(read); yield `${early}/${late}`; function read() { return S(21); } }
async function* ag_callee_w() { const read = () => S(21); yield 0; await null; const early = t(read); yield 0; await null; const S = twice;  const late = t(read);  yield `${early}/${late}`; }
async function* agh_callee_w() { yield 0; await null; const early = t(read); const S = twice;  const late = t(read); yield `${early}/${late}`; function read() { return S(21); } }
async function* ag_callee_d() { const read = () => S(21);  const early = t(read);  const S = twice; yield 0; await null; const late = t(read); yield 0; await null; yield `${early}/${late}`; }
async function* agh_callee_d() {  const early = t(read); const S = twice; yield 0; await null; const late = t(read); yield `${early}/${late}`; function read() { return S(21); } }
async function main(): Promise<void> {
  all.push("g_item_n=" + await collect(g_item_n()));
  all.push("gh_item_n=" + await collect(gh_item_n()));
  all.push("g_item_w=" + await collect(g_item_w()));
  all.push("gh_item_w=" + await collect(gh_item_w()));
  all.push("g_item_d=" + await collect(g_item_d()));
  all.push("gh_item_d=" + await collect(gh_item_d()));
  all.push("g_callee_n=" + await collect(g_callee_n()));
  all.push("gh_callee_n=" + await collect(gh_callee_n()));
  all.push("g_callee_w=" + await collect(g_callee_w()));
  all.push("gh_callee_w=" + await collect(gh_callee_w()));
  all.push("g_callee_d=" + await collect(g_callee_d()));
  all.push("gh_callee_d=" + await collect(gh_callee_d()));
  all.push("a_item_n=" + await collect(a_item_n()));
  all.push("ah_item_n=" + await collect(ah_item_n()));
  all.push("a_item_w=" + await collect(a_item_w()));
  all.push("ah_item_w=" + await collect(ah_item_w()));
  all.push("a_item_d=" + await collect(a_item_d()));
  all.push("ah_item_d=" + await collect(ah_item_d()));
  all.push("a_callee_n=" + await collect(a_callee_n()));
  all.push("ah_callee_n=" + await collect(ah_callee_n()));
  all.push("a_callee_w=" + await collect(a_callee_w()));
  all.push("ah_callee_w=" + await collect(ah_callee_w()));
  all.push("a_callee_d=" + await collect(a_callee_d()));
  all.push("ah_callee_d=" + await collect(ah_callee_d()));
  all.push("ag_item_n=" + await collect(ag_item_n()));
  all.push("agh_item_n=" + await collect(agh_item_n()));
  all.push("ag_item_w=" + await collect(ag_item_w()));
  all.push("agh_item_w=" + await collect(agh_item_w()));
  all.push("ag_item_d=" + await collect(ag_item_d()));
  all.push("agh_item_d=" + await collect(agh_item_d()));
  all.push("ag_callee_n=" + await collect(ag_callee_n()));
  all.push("agh_callee_n=" + await collect(agh_callee_n()));
  all.push("ag_callee_w=" + await collect(ag_callee_w()));
  all.push("agh_callee_w=" + await collect(agh_callee_w()));
  all.push("ag_callee_d=" + await collect(ag_callee_d()));
  all.push("agh_callee_d=" + await collect(agh_callee_d()));
  const wrong = all.filter((r) => !/=Ref\/(20|42)$/.test(r));
  console.log(all.join(" "));
  console.log(all.length, "wrong:", wrong.length, wrong.join(" "));
}
main();
export {};
