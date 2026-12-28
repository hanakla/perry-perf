// The largest resident size, in MB, of a program that builds one text of 2000 rows again and again.
import { readFileSync } from "node:fs";
type Row = { id: number; name: string; note: string | null };
const rows: Row[] = JSON.parse(JSON.stringify(Array.from({ length: 2000 }, (_, i) => ({ id: i, name: "user-" + i, note: i % 5 ? "note " + i : null }))));
let sink = 0;
const text = (): number => { let s = "["; for (const r of rows) s += `{"id":${r.id},"name":"${r.name}","note":${r.note === null ? "null" : `"${r.note}"`}},`; return s.charCodeAt(s.length >> 1); };
for (let pass = 0; pass < 2000000 / 2000; pass++) sink += text();
if (sink === 0.5) console.log(sink);
const peak = readFileSync("/proc/self/status", "utf8").split("\n").find((l) => l.startsWith("VmHWM"))!;
console.log("2000 rows MB", Math.round(Number(peak.replace(/[^0-9]/g, "")) / 1024));
