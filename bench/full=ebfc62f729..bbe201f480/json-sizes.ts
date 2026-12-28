// One text of many rows: the size decides where the text is copied to a larger place.
type Row = { id: number; name: string; note: string | null };
const all: Row[] = JSON.parse(JSON.stringify(Array.from({ length: 4000 }, (_, i) => ({ id: i, name: "user-" + i, note: i % 5 ? "note " + i : null }))));
let sink = 0;
const text = (rows: Row[]): number => { let s = "["; for (const r of rows) s += `{"id":${r.id},"name":"${r.name}","note":${r.note === null ? "null" : `"${r.note}"`}},`; return s.charCodeAt(s.length >> 1); };
for (const size of [100, 300, 450, 600, 750, 900, 1050, 1200, 1500, 2000, 3000, 4000]) {
  const rows = all.slice(0, size);
  for (let r = 0; r < 60; r++) sink += text(rows);
  let best = 1e9; const end = performance.now() + 250;
  while (performance.now() < end) { const t = performance.now(); for (let r = 0; r < 5; r++) sink += text(rows); best = Math.min(best, (performance.now() - t) / 5 * 1e6 / size); }
  console.log((size + " rows in one text").padEnd(44) + best.toFixed(2));
}
if (sink === 0.5) console.log(sink);
