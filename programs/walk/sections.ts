import { readFileSync } from "node:fs";
function mapOf(m: Map<number, number>): number { let t = 0; for (const [k, v] of m) t += k + v; return t; }
function setOf(s: Set<number>): number { let t = 0; for (const v of s) t += v; return t; }
function mapValues(m: Map<number, number>): number { let t = 0; for (const v of m.values()) t += v; return t; }
function mapKeys(m: Map<number, number>): number { let t = 0; for (const k of m.keys()) t += k; return t; }
function mapEntries(m: Map<number, number>): number { let t = 0; for (const [k, v] of m.entries()) t += k + v; return t; }
const m = new Map<number, number>(), s = new Set<number>();
for (let i = 0; i < 100; i++) { m.set(i, i + 1); s.add(i); }
if (mapOf(m) + setOf(s) + mapValues(m) + mapKeys(m) + mapEntries(m) !== 34900) console.log("wrong sum");
// The code sections of this executable, and in .text the filler: runs of at least 32 bytes of zeros or arm64 no-ops.
const elf = readFileSync("/proc/self/exe");
const table = Number(elf.readBigUInt64LE(0x28)), size = elf.readUInt16LE(0x3a), count = elf.readUInt16LE(0x3c), names = elf.readUInt16LE(0x3e);
const strings = Number(elf.readBigUInt64LE(table + names * size + 0x18));
const out: string[] = [];
for (let i = 0; i < count; i++) {
  const at = table + i * size, name = strings + elf.readUInt32LE(at);
  const isText = elf.toString("latin1", name, name + 6) === ".text\0", isJs = elf.toString("latin1", name, name + 14) === "perry_js_text\0";
  if (!isText && !isJs) continue;
  const from = Number(elf.readBigUInt64LE(at + 0x18)), bytes = Number(elf.readBigUInt64LE(at + 0x20));
  out.push((isText ? ".text " : "perry_js_text ") + bytes);
  if (!isText) continue;
  let filler = 0, big = 0, run = 0;
  for (let p = from; p + 4 <= from + bytes; p += 4) {
    const w = elf.readUInt32LE(p);
    if (w === 0 || w === 0xd503201f) { run += 4; continue; }
    if (run >= 32) { filler += run; if (run >= 1024) big += run; }
    run = 0;
  }
  if (run >= 32) { filler += run; if (run >= 1024) big += run; }
  out.push("filler " + filler + " in runs of 1 KiB or more " + big);
}
console.log(out.join(" | "));
