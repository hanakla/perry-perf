// A test against undefined or null of an element past the end, where a suspension comes before it.
async function* same() { yield 0; const a = [10, 20, 30]; return a[5] === undefined; }
async function* other() { yield 0; const a = [10, 20, 30]; return a[5] !== undefined; }
async function* loose() { yield 0; const a = [10, 20, 30]; return a[5] == null; }
async function* branch(i: number) { yield 0; const a = [10, 20, 30]; if (a[i] === undefined) return "none"; return "some"; }
async function* yielded(i: number) { yield 0; const a = [10, 20, 30]; yield a[i] === undefined; return 0; }
async function* abs(i: number) { yield 0; const a = [10, 20, 30]; return Math.abs(a[i]); }
function* plain(i: number): any { yield 0; const a = [10, 20, 30]; if (a[i] === undefined) return "none"; return "some"; }
async function awaited(i: number) { await 0; const a = [10, 20, 30]; if (a[i] === undefined) return "none"; return "some"; }
async function passed(i: number) { await 0; const a = [10, 20, 30]; return String(a[i] === undefined) + [a[i] == null]; }
async function second(g: any) { await g.next(); return (await g.next()).value; }
async function main() {
  const p = plain(5); p.next();
  console.log([await second(same()), await second(other()), await second(loose()), await second(branch(5)), await second(yielded(5)), await second(abs(5)), p.next().value, await awaited(5), await passed(5)].map(String).join(" "));
}
main();
