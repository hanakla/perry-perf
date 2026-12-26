// The slow loop of patterns.ts at several addresses, beside loops that differ in one thing.
const N = 1000;
const rows: any[] = JSON.parse(JSON.stringify(Array.from({ length: N }, (_, i) => ({ x: i, y: i + 1, name: "n" + i }))));
function first(rows: any[]): number { let t = 0; for (const r of rows) { const { x, name } = r; if (name === "n7") t += x; } return t; }
function second(rows: any[]): number { let t = 0; for (const r of rows) { const { x, name } = r; if (name === "n6") t += x; } return t; }
function noPattern(rows: any[]): number { let t = 0; for (const r of rows) { const x = r.x, name = r.name; if (name === "n7") t += x; } return t; }
function third(rows: any[]): number { let t = 0; for (const r of rows) { const { x, name } = r; if (name === "n5") t += x; } return t; }
function numberTest(rows: any[]): number { let t = 0; for (const r of rows) { const { x, y } = r; if (y === 8) t += x; } return t; }
function longText(rows: any[]): number { let t = 0; for (const r of rows) { const { x, name } = r; if (name === "no such name") t += x; } return t; }
function onlyName(rows: any[]): number { let t = 0; for (const r of rows) { const { name } = r; if (name === "n7") t += 1; } return t; }
function fourth(rows: any[]): number { let t = 0; for (const r of rows) { const { x, name } = r; if (name === "n4") t += x; } return t; }
const cases: [string, (rows: any[]) => number][] = [["first", first], ["second", second], ["third", third], ["fourth", fourth], ["no pattern", noPattern], ["number test", numberTest], ["long text", longText], ["only name", onlyName]];
let sink = 0;
for (const [name, f] of cases) {
  for (let i = 0; i < 300; i++) sink += f(rows);
  let best = 1e9;
  for (let r = 0; r < 12; r++) {
    const t = performance.now();
    for (let i = 0; i < 200; i++) sink += f(rows);
    best = Math.min(best, ((performance.now() - t) / 200) * 1e6 / N);
  }
  console.log(name.padEnd(14) + best.toFixed(2));
}
console.log("sink " + (sink === 0.5));
