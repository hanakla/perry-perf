import { readFileSync } from "node:fs";
function mapOf(m: Map<number, number>): number { let t = 0; for (const [k, v] of m) t += k + v; return t; }
function setOf(s: Set<number>): number { let t = 0; for (const v of s) t += v; return t; }
function mapValues(m: Map<number, number>): number { let t = 0; for (const v of m.values()) t += v; return t; }
function mapKeys(m: Map<number, number>): number { let t = 0; for (const k of m.keys()) t += k; return t; }
function mapEntries(m: Map<number, number>): number { let t = 0; for (const [k, v] of m.entries()) t += k + v; return t; }
const m = new Map<number, number>(), s = new Set<number>();
for (let i = 0; i < 100; i++) { m.set(i, i + 1); s.add(i); }
console.log(mapOf(m), setOf(s), mapValues(m), mapKeys(m), mapEntries(m));
// The size of the .text section of this executable, from its own ELF section headers.
const elf = readFileSync("/proc/self/exe");
const table = Number(elf.readBigUInt64LE(0x28)), size = elf.readUInt16LE(0x3a), count = elf.readUInt16LE(0x3c), names = elf.readUInt16LE(0x3e);
const strings = Number(elf.readBigUInt64LE(table + names * size + 0x18));
for (let i = 0; i < count; i++) {
  const at = table + i * size, name = strings + elf.readUInt32LE(at);
  if (elf.toString("latin1", name, name + 6) === ".text\0") console.log(".text", Number(elf.readBigUInt64LE(at + 0x20)), "file", elf.length);
}
