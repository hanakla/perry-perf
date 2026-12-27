// Which bodies leave a local array without a declared type: one line, 0 where the test sees the absent element.
async function* agen(i: number) { yield 0; const a = [10, 20, 30]; yield a[i] === undefined; }
async function* agenBefore(i: number) { const a = [10, 20, 30]; yield 0; yield a[i] === undefined; }
async function* agenNone(i: number) { yield 0; const a = [10, 20, 30]; const seen = a[i] === undefined; yield seen; }
class Shelf { async *walk(i: number) { yield 0; const a = [10, 20, 30]; yield a[i] === undefined; } *plain(i: number) { yield 0; const a = [10, 20, 30]; yield a[i] === undefined; } async one(i: number) { await 0; const a = [10, 20, 30]; const seen = a[i] === undefined; return seen; } }
const arrow = async (i: number) => { await 0; const a = [10, 20, 30]; const seen = a[i] === undefined; return seen; };
async function stored(i: number) { await 0; const a = [10, 20, 30]; const o = { seen: a[i] === undefined }; return o.seen; }
async function passed(i: number) { await 0; const a = [10, 20, 30]; return ((v: boolean) => v)(a[i] === undefined); }
async function awaitedTest(i: number) { await 0; const a = [10, 20, 30]; return await (a[i] === undefined); }
function* gen(i: number) { yield 0; const a = [10, 20, 30]; const seen = a[i] === undefined; yield seen; }
function untyped(i: any) { const a: any = [10, 20, 30]; return a[i] === undefined; }
function reassigned(i: number) { let a: any; a = [10, 20, 30]; return a[i] === undefined; }
function block(i: number) { { const a = [10, 20, 30]; if (i > 0) { const b: any = a; return b[i] === undefined; } } return true; }
function* pick(g: any): any { g.next(); yield g.next().value; }
async function second(g: any) { await g.next(); return (await g.next()).value; }
async function main() {
  const s = new Shelf(); const got = { agen: await second(agen(5)), agenBefore: await second(agenBefore(5)), agenLocal: await second(agenNone(5)), method: await second(s.walk(5)), genMethod: [...pick(s.plain(5))][0], asyncMethod: await s.one(5), arrow: await arrow(5), stored: await stored(5), passed: await passed(5), awaited: await awaitedTest(5), gen: [...pick(gen(5))][0], untyped: untyped(5), reassigned: reassigned(5), block: block(5) } as Record<string, boolean>;
  console.log("wrong: " + Object.keys(got).filter((k) => got[k] !== true).join(" "));
}
main();
