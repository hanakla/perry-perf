// Closures that await, in functions that run before the declarations: one result per form.
const step = async (n: number) => n;
const t = async (f: () => any): Promise<string> => { try { return String(await f()); } catch (e) { return (e as Error).name[0]; } };
const early = [t(() => readConst()), t(() => readLet()), t(() => make()), t(() => argument()), t(() => written()), t(() => after()), t(() => callback())];
const rate = 3;
let count = 4;
class Order { total: number; constructor(total: number) { this.total = total; } }
function readConst() { return (async () => rate + (await step(1)))(); }
function readLet() { return (async () => count + (await step(1)))(); }
function make() { return (async () => { const o = new Order(5); await step(1); return o.total; })(); }
function argument() { return (async () => new Order(await step(6)).total)(); }
function written() { return (async () => { count = await step(4); return count; })(); }
function after() { return (async () => { await step(1); return rate + new Order(7).total; })(); }
function callback() { return Promise.all([1, 2].map(async (n) => rate * (await step(n)))); }
(async () => {
  const first = await Promise.all(early);
  const late = [];
  for (const f of [readConst, readLet, make, argument, written, after, callback]) late.push(await t(f));
  console.log("const let new argument written after callback:", first.join(" "), "|", late.join(" "));
})();
