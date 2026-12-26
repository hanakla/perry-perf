// The loop of patterns.ts that PR 61 makes slower.
const N = 1000;
const rows: any[] = JSON.parse(JSON.stringify(Array.from({ length: N }, (_, i) => ({ x: i, y: i + 1, name: "n" + i }))));
function run(rows: any[]): number { let t = 0; for (const r of rows) { const { x, name } = r; if (name === "n7") t += x; } return t; }
const cases: [string, (rows: any[]) => number][] = [["branch", run]];
let sink = 0;
for (const [, f] of cases) for (let i = 0; i < 500; i++) sink += f(rows);
console.log(sink);
