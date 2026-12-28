const N = 2000; let sink = 0; class Row { x: number; y = 0; constructor(x: number) { this.x = x; } add(d: number): number { return this.x + d; } } const s: Map<string, Row> = new Map<string, Row>(); for (let i = 0; i < 1000; i++) s.set('key' + i, new Row(i));
const g = (s: Map<string, Row>): number => { let t = 0; for (const [k, v] of s) { t += k.length + v.x; } return t; };
const f = (): number => { let t = 0; for (let r = 0; r < 2; r++) t += g(s); return t; };
for (let r = 0; r < 200; r++) sink += f(); let b = 1e9; const end = performance.now() + 250; while (performance.now() < end) { const t = performance.now(); for (let r = 0; r < 20; r++) sink += f(); b = Math.min(b, (performance.now() - t) / 20 * 1e6 / N); } console.log(b.toFixed(2) + " ns"); if (sink === 0.5) console.log(sink);
