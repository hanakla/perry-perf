function mapOf(m: Map<number, number>): number { let t = 0; for (const [k, v] of m) t += k + v; return t; }
function setOf(s: Set<number>): number { let t = 0; for (const v of s) t += v; return t; }
function mapValues(m: Map<number, number>): number { let t = 0; for (const v of m.values()) t += v; return t; }
function mapKeys(m: Map<number, number>): number { let t = 0; for (const k of m.keys()) t += k; return t; }
function mapEntries(m: Map<number, number>): number { let t = 0; for (const [k, v] of m.entries()) t += k + v; return t; }
class SubMap extends Map<number, number> {}
function mapAsked(m: Map<number, number>): number { let t = 0; for (const [k, v] of m) t += k + v; return t; }
const m = new Map<number, number>(), s = new Set<number>();
for (let i = 0; i < 100; i++) { m.set(i, i + 1); s.add(i); }
console.log(mapOf(m), setOf(s), mapValues(m), mapKeys(m), mapEntries(m), mapAsked(m), mapAsked(new SubMap(m)));
