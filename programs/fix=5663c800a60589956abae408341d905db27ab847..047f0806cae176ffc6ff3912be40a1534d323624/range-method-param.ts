class Num { n: number; constructor(n: number) { this.n = n; } }
function lose(o: any) { o.n = undefined; }
const SRC: number[] = [1, 2];
function last(g: any): any { let r = g.next(); while (!r.done) r = g.next(); return r.value; }
async function alast(g: any): Promise<any> { let r = await g.next(); while (!r.done) r = await g.next(); return r.value; }
const T = (v: any): string => typeof v + ":" + String(v);
class C_f0_0 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return a[I] === undefined; } }
class C_f0_1 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return a[I] !== undefined; } }
class C_f0_2 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return a[I] == null; } }
class C_f0_3 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return a[I] != null; } }
class C_f0_4 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return a[I] === null; } }
class C_f0_5 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return undefined === a[I]; } }
class C_f0_6 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return a[I] ?? "d"; } }
class C_f0_7 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return (a[I] as any)?.toString(); } }
class C_f0_8 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return typeof a[I]; } }
class C_f0_9 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return a[I] ? 1 : 0; } }
class C_f0_10 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return !a[I]; } }
class C_f0_11 { run(I: number, P: number[]): any { const a = [10, 20, 30]; if (a[I] === undefined) return 1; return 0; } }
class C_f0_12 { run(I: number, P: number[]): any { const a = [10, 20, 30]; const v = a[I]; return v === undefined; } }
class C_f0_13 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return a[I] || "z"; } }
class C_f0_14 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return String(a[I]); } }
class C_f0_15 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return -a[I]; } }
class C_f0_16 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return a[I] + 1; } }
class C_f0_17 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return a[I] < 1; } }
class C_f0_18 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return a[I] === a[I]; } }
class C_f0_19 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return Object.is(a[I], undefined); } }
class C_f0_20 { run(I: number, P: number[]): any { const a = [10, 20, 30]; switch (a[I]) { case undefined: return 1; default: return 0; } } }
class C_f0_21 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return Math.abs(a[I] as number); } }
class C_f0_22 { run(I: number, P: number[]): any { const a = [10, 20, 30]; return Math.max(a[I] as number, 1); } }
class C_f0_23 { run(I: number, P: number[]): any { const a = [10, 20, 30]; let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; } }
class C_f1_0 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] === undefined; } }
class C_f1_1 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] !== undefined; } }
class C_f1_2 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] == null; } }
class C_f1_3 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] != null; } }
class C_f1_4 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] === null; } }
class C_f1_5 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return undefined === a[I]; } }
class C_f1_6 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] ?? "d"; } }
class C_f1_7 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return (a[I] as any)?.toString(); } }
class C_f1_8 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return typeof a[I]; } }
class C_f1_9 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] ? 1 : 0; } }
class C_f1_10 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return !a[I]; } }
class C_f1_11 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); if (a[I] === undefined) return 1; return 0; } }
class C_f1_12 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const v = a[I]; return v === undefined; } }
class C_f1_13 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] || "z"; } }
class C_f1_14 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return String(a[I]); } }
class C_f1_15 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return -a[I]; } }
class C_f1_16 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] + 1; } }
class C_f1_17 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] < 1; } }
class C_f1_18 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] === a[I]; } }
class C_f1_19 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return Object.is(a[I], undefined); } }
class C_f1_20 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); switch (a[I]) { case undefined: return 1; default: return 0; } } }
class C_f1_21 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return Math.abs(a[I] as number); } }
class C_f1_22 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return Math.max(a[I] as number, 1); } }
class C_f1_23 { run(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; } }
class C_f2_0 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return a[I] === undefined; } }
class C_f2_1 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return a[I] !== undefined; } }
class C_f2_2 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return a[I] == null; } }
class C_f2_3 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return a[I] != null; } }
class C_f2_4 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return a[I] === null; } }
class C_f2_5 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return undefined === a[I]; } }
class C_f2_6 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return a[I] ?? "d"; } }
class C_f2_7 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return (a[I] as any)?.toString(); } }
class C_f2_8 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return typeof a[I]; } }
class C_f2_9 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return a[I] ? 1 : 0; } }
class C_f2_10 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return !a[I]; } }
class C_f2_11 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; if (a[I] === undefined) return 1; return 0; } }
class C_f2_12 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const v = a[I]; return v === undefined; } }
class C_f2_13 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return a[I] || "z"; } }
class C_f2_14 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return String(a[I]); } }
class C_f2_15 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return -a[I]; } }
class C_f2_16 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return a[I] + 1; } }
class C_f2_17 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return a[I] < 1; } }
class C_f2_18 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return a[I] === a[I]; } }
class C_f2_19 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return Object.is(a[I], undefined); } }
class C_f2_20 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; switch (a[I]) { case undefined: return 1; default: return 0; } } }
class C_f2_21 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return Math.abs(a[I] as number); } }
class C_f2_22 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; return Math.max(a[I] as number, 1); } }
class C_f2_23 { run(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; } }
class C_f3_0 { run(I: number, P: number[]): any { const a = P; return a[I] === undefined; } }
class C_f3_1 { run(I: number, P: number[]): any { const a = P; return a[I] !== undefined; } }
class C_f3_2 { run(I: number, P: number[]): any { const a = P; return a[I] == null; } }
class C_f3_3 { run(I: number, P: number[]): any { const a = P; return a[I] != null; } }
class C_f3_4 { run(I: number, P: number[]): any { const a = P; return a[I] === null; } }
class C_f3_5 { run(I: number, P: number[]): any { const a = P; return undefined === a[I]; } }
class C_f3_6 { run(I: number, P: number[]): any { const a = P; return a[I] ?? "d"; } }
class C_f3_7 { run(I: number, P: number[]): any { const a = P; return (a[I] as any)?.toString(); } }
class C_f3_8 { run(I: number, P: number[]): any { const a = P; return typeof a[I]; } }
class C_f3_9 { run(I: number, P: number[]): any { const a = P; return a[I] ? 1 : 0; } }
class C_f3_10 { run(I: number, P: number[]): any { const a = P; return !a[I]; } }
class C_f3_11 { run(I: number, P: number[]): any { const a = P; if (a[I] === undefined) return 1; return 0; } }
class C_f3_12 { run(I: number, P: number[]): any { const a = P; const v = a[I]; return v === undefined; } }
class C_f3_13 { run(I: number, P: number[]): any { const a = P; return a[I] || "z"; } }
class C_f3_14 { run(I: number, P: number[]): any { const a = P; return String(a[I]); } }
class C_f3_15 { run(I: number, P: number[]): any { const a = P; return -a[I]; } }
class C_f3_16 { run(I: number, P: number[]): any { const a = P; return a[I] + 1; } }
class C_f3_17 { run(I: number, P: number[]): any { const a = P; return a[I] < 1; } }
class C_f3_18 { run(I: number, P: number[]): any { const a = P; return a[I] === a[I]; } }
class C_f3_19 { run(I: number, P: number[]): any { const a = P; return Object.is(a[I], undefined); } }
class C_f3_20 { run(I: number, P: number[]): any { const a = P; switch (a[I]) { case undefined: return 1; default: return 0; } } }
class C_f3_21 { run(I: number, P: number[]): any { const a = P; return Math.abs(a[I] as number); } }
class C_f3_22 { run(I: number, P: number[]): any { const a = P; return Math.max(a[I] as number, 1); } }
class C_f3_23 { run(I: number, P: number[]): any { const a = P; let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; } }
class C_f4_0 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return a[I] === undefined; } }
class C_f4_1 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return a[I] !== undefined; } }
class C_f4_2 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return a[I] == null; } }
class C_f4_3 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return a[I] != null; } }
class C_f4_4 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return a[I] === null; } }
class C_f4_5 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return undefined === a[I]; } }
class C_f4_6 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return a[I] ?? "d"; } }
class C_f4_7 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return (a[I] as any)?.toString(); } }
class C_f4_8 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return typeof a[I]; } }
class C_f4_9 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return a[I] ? 1 : 0; } }
class C_f4_10 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return !a[I]; } }
class C_f4_11 { run(I: number, P: number[]): any { const a = new Uint8Array(3); if (a[I] === undefined) return 1; return 0; } }
class C_f4_12 { run(I: number, P: number[]): any { const a = new Uint8Array(3); const v = a[I]; return v === undefined; } }
class C_f4_13 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return a[I] || "z"; } }
class C_f4_14 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return String(a[I]); } }
class C_f4_15 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return -a[I]; } }
class C_f4_16 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return a[I] + 1; } }
class C_f4_17 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return a[I] < 1; } }
class C_f4_18 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return a[I] === a[I]; } }
class C_f4_19 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return Object.is(a[I], undefined); } }
class C_f4_20 { run(I: number, P: number[]): any { const a = new Uint8Array(3); switch (a[I]) { case undefined: return 1; default: return 0; } } }
class C_f4_21 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return Math.abs(a[I] as number); } }
class C_f4_22 { run(I: number, P: number[]): any { const a = new Uint8Array(3); return Math.max(a[I] as number, 1); } }
class C_f4_23 { run(I: number, P: number[]): any { const a = new Uint8Array(3); let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; } }
class C_f5_0 { run(I: number, P: number[]): any { const a = new Float64Array(3); return a[I] === undefined; } }
class C_f5_1 { run(I: number, P: number[]): any { const a = new Float64Array(3); return a[I] !== undefined; } }
class C_f5_2 { run(I: number, P: number[]): any { const a = new Float64Array(3); return a[I] == null; } }
class C_f5_3 { run(I: number, P: number[]): any { const a = new Float64Array(3); return a[I] != null; } }
class C_f5_4 { run(I: number, P: number[]): any { const a = new Float64Array(3); return a[I] === null; } }
class C_f5_5 { run(I: number, P: number[]): any { const a = new Float64Array(3); return undefined === a[I]; } }
class C_f5_6 { run(I: number, P: number[]): any { const a = new Float64Array(3); return a[I] ?? "d"; } }
class C_f5_7 { run(I: number, P: number[]): any { const a = new Float64Array(3); return (a[I] as any)?.toString(); } }
class C_f5_8 { run(I: number, P: number[]): any { const a = new Float64Array(3); return typeof a[I]; } }
class C_f5_9 { run(I: number, P: number[]): any { const a = new Float64Array(3); return a[I] ? 1 : 0; } }
class C_f5_10 { run(I: number, P: number[]): any { const a = new Float64Array(3); return !a[I]; } }
class C_f5_11 { run(I: number, P: number[]): any { const a = new Float64Array(3); if (a[I] === undefined) return 1; return 0; } }
class C_f5_12 { run(I: number, P: number[]): any { const a = new Float64Array(3); const v = a[I]; return v === undefined; } }
class C_f5_13 { run(I: number, P: number[]): any { const a = new Float64Array(3); return a[I] || "z"; } }
class C_f5_14 { run(I: number, P: number[]): any { const a = new Float64Array(3); return String(a[I]); } }
class C_f5_15 { run(I: number, P: number[]): any { const a = new Float64Array(3); return -a[I]; } }
class C_f5_16 { run(I: number, P: number[]): any { const a = new Float64Array(3); return a[I] + 1; } }
class C_f5_17 { run(I: number, P: number[]): any { const a = new Float64Array(3); return a[I] < 1; } }
class C_f5_18 { run(I: number, P: number[]): any { const a = new Float64Array(3); return a[I] === a[I]; } }
class C_f5_19 { run(I: number, P: number[]): any { const a = new Float64Array(3); return Object.is(a[I], undefined); } }
class C_f5_20 { run(I: number, P: number[]): any { const a = new Float64Array(3); switch (a[I]) { case undefined: return 1; default: return 0; } } }
class C_f5_21 { run(I: number, P: number[]): any { const a = new Float64Array(3); return Math.abs(a[I] as number); } }
class C_f5_22 { run(I: number, P: number[]): any { const a = new Float64Array(3); return Math.max(a[I] as number, 1); } }
class C_f5_23 { run(I: number, P: number[]): any { const a = new Float64Array(3); let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; } }
class C_f6_0 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return a.get(I) === undefined; } }
class C_f6_1 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return a.get(I) !== undefined; } }
class C_f6_2 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return a.get(I) == null; } }
class C_f6_3 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return a.get(I) != null; } }
class C_f6_4 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return a.get(I) === null; } }
class C_f6_5 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return undefined === a.get(I); } }
class C_f6_6 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return a.get(I) ?? "d"; } }
class C_f6_7 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return (a.get(I) as any)?.toString(); } }
class C_f6_8 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return typeof a.get(I); } }
class C_f6_9 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return a.get(I) ? 1 : 0; } }
class C_f6_10 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return !a.get(I); } }
class C_f6_11 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); if (a.get(I) === undefined) return 1; return 0; } }
class C_f6_12 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const v = a.get(I); return v === undefined; } }
class C_f6_13 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return a.get(I) || "z"; } }
class C_f6_14 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return String(a.get(I)); } }
class C_f6_15 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return -a.get(I); } }
class C_f6_16 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return a.get(I) + 1; } }
class C_f6_17 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return a.get(I) < 1; } }
class C_f6_18 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return a.get(I) === a.get(I); } }
class C_f6_19 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return Object.is(a.get(I), undefined); } }
class C_f6_20 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); switch (a.get(I)) { case undefined: return 1; default: return 0; } } }
class C_f6_21 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return Math.abs(a.get(I) as number); } }
class C_f6_22 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); return Math.max(a.get(I) as number, 1); } }
class C_f6_23 { run(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); let n = 0; while (a.get(I) !== undefined) { if (++n > 2) break; } return n; } }
class C_f7_0 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return a.n === undefined; } }
class C_f7_1 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return a.n !== undefined; } }
class C_f7_2 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return a.n == null; } }
class C_f7_3 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return a.n != null; } }
class C_f7_4 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return a.n === null; } }
class C_f7_5 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return undefined === a.n; } }
class C_f7_6 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return a.n ?? "d"; } }
class C_f7_7 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return (a.n as any)?.toString(); } }
class C_f7_8 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return typeof a.n; } }
class C_f7_9 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return a.n ? 1 : 0; } }
class C_f7_10 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return !a.n; } }
class C_f7_11 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); if (a.n === undefined) return 1; return 0; } }
class C_f7_12 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); const v = a.n; return v === undefined; } }
class C_f7_13 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return a.n || "z"; } }
class C_f7_14 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return String(a.n); } }
class C_f7_15 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return -a.n; } }
class C_f7_16 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return a.n + 1; } }
class C_f7_17 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return a.n < 1; } }
class C_f7_18 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return a.n === a.n; } }
class C_f7_19 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return Object.is(a.n, undefined); } }
class C_f7_20 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); switch (a.n) { case undefined: return 1; default: return 0; } } }
class C_f7_21 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return Math.abs(a.n as number); } }
class C_f7_22 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); return Math.max(a.n as number, 1); } }
class C_f7_23 { run(I: number, P: number[]): any { const a = new Num(1); lose(a); let n = 0; while (a.n !== undefined) { if (++n > 2) break; } return n; } }
class C_f8_0 { run(I: number, P: number[]): any { const a = "abc"; return a[I] === undefined; } }
class C_f8_1 { run(I: number, P: number[]): any { const a = "abc"; return a[I] !== undefined; } }
class C_f8_2 { run(I: number, P: number[]): any { const a = "abc"; return a[I] == null; } }
class C_f8_3 { run(I: number, P: number[]): any { const a = "abc"; return a[I] != null; } }
class C_f8_4 { run(I: number, P: number[]): any { const a = "abc"; return a[I] === null; } }
class C_f8_5 { run(I: number, P: number[]): any { const a = "abc"; return undefined === a[I]; } }
class C_f8_6 { run(I: number, P: number[]): any { const a = "abc"; return a[I] ?? "d"; } }
class C_f8_7 { run(I: number, P: number[]): any { const a = "abc"; return (a[I] as any)?.toString(); } }
class C_f8_8 { run(I: number, P: number[]): any { const a = "abc"; return typeof a[I]; } }
class C_f8_9 { run(I: number, P: number[]): any { const a = "abc"; return a[I] ? 1 : 0; } }
class C_f8_10 { run(I: number, P: number[]): any { const a = "abc"; return !a[I]; } }
class C_f8_11 { run(I: number, P: number[]): any { const a = "abc"; if (a[I] === undefined) return 1; return 0; } }
class C_f8_12 { run(I: number, P: number[]): any { const a = "abc"; const v = a[I]; return v === undefined; } }
class C_f8_13 { run(I: number, P: number[]): any { const a = "abc"; return a[I] || "z"; } }
class C_f8_14 { run(I: number, P: number[]): any { const a = "abc"; return String(a[I]); } }
class C_f8_15 { run(I: number, P: number[]): any { const a = "abc"; return -a[I]; } }
class C_f8_16 { run(I: number, P: number[]): any { const a = "abc"; return a[I] + 1; } }
class C_f8_17 { run(I: number, P: number[]): any { const a = "abc"; return a[I] < 1; } }
class C_f8_18 { run(I: number, P: number[]): any { const a = "abc"; return a[I] === a[I]; } }
class C_f8_19 { run(I: number, P: number[]): any { const a = "abc"; return Object.is(a[I], undefined); } }
class C_f8_20 { run(I: number, P: number[]): any { const a = "abc"; switch (a[I]) { case undefined: return 1; default: return 0; } } }
class C_f8_21 { run(I: number, P: number[]): any { const a = "abc"; return Math.abs(a[I] as number); } }
class C_f8_22 { run(I: number, P: number[]): any { const a = "abc"; return Math.max(a[I] as number, 1); } }
class C_f8_23 { run(I: number, P: number[]): any { const a = "abc"; let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; } }
async function main() {
  const got: string[] = [];
  got.push(T(new C_f0_0().run(5, SRC)));
  got.push(T(new C_f0_1().run(5, SRC)));
  got.push(T(new C_f0_2().run(5, SRC)));
  got.push(T(new C_f0_3().run(5, SRC)));
  got.push(T(new C_f0_4().run(5, SRC)));
  got.push(T(new C_f0_5().run(5, SRC)));
  got.push(T(new C_f0_6().run(5, SRC)));
  got.push(T(new C_f0_7().run(5, SRC)));
  got.push(T(new C_f0_8().run(5, SRC)));
  got.push(T(new C_f0_9().run(5, SRC)));
  got.push(T(new C_f0_10().run(5, SRC)));
  got.push(T(new C_f0_11().run(5, SRC)));
  got.push(T(new C_f0_12().run(5, SRC)));
  got.push(T(new C_f0_13().run(5, SRC)));
  got.push(T(new C_f0_14().run(5, SRC)));
  got.push(T(new C_f0_15().run(5, SRC)));
  got.push(T(new C_f0_16().run(5, SRC)));
  got.push(T(new C_f0_17().run(5, SRC)));
  got.push(T(new C_f0_18().run(5, SRC)));
  got.push(T(new C_f0_19().run(5, SRC)));
  got.push(T(new C_f0_20().run(5, SRC)));
  got.push(T(new C_f0_21().run(5, SRC)));
  got.push(T(new C_f0_22().run(5, SRC)));
  got.push(T(new C_f0_23().run(5, SRC)));
  got.push(T(new C_f1_0().run(5, SRC)));
  got.push(T(new C_f1_1().run(5, SRC)));
  got.push(T(new C_f1_2().run(5, SRC)));
  got.push(T(new C_f1_3().run(5, SRC)));
  got.push(T(new C_f1_4().run(5, SRC)));
  got.push(T(new C_f1_5().run(5, SRC)));
  got.push(T(new C_f1_6().run(5, SRC)));
  got.push(T(new C_f1_7().run(5, SRC)));
  got.push(T(new C_f1_8().run(5, SRC)));
  got.push(T(new C_f1_9().run(5, SRC)));
  got.push(T(new C_f1_10().run(5, SRC)));
  got.push(T(new C_f1_11().run(5, SRC)));
  got.push(T(new C_f1_12().run(5, SRC)));
  got.push(T(new C_f1_13().run(5, SRC)));
  got.push(T(new C_f1_14().run(5, SRC)));
  got.push(T(new C_f1_15().run(5, SRC)));
  got.push(T(new C_f1_16().run(5, SRC)));
  got.push(T(new C_f1_17().run(5, SRC)));
  got.push(T(new C_f1_18().run(5, SRC)));
  got.push(T(new C_f1_19().run(5, SRC)));
  got.push(T(new C_f1_20().run(5, SRC)));
  got.push(T(new C_f1_21().run(5, SRC)));
  got.push(T(new C_f1_22().run(5, SRC)));
  got.push(T(new C_f1_23().run(5, SRC)));
  got.push(T(new C_f2_0().run(5, SRC)));
  got.push(T(new C_f2_1().run(5, SRC)));
  got.push(T(new C_f2_2().run(5, SRC)));
  got.push(T(new C_f2_3().run(5, SRC)));
  got.push(T(new C_f2_4().run(5, SRC)));
  got.push(T(new C_f2_5().run(5, SRC)));
  got.push(T(new C_f2_6().run(5, SRC)));
  got.push(T(new C_f2_7().run(5, SRC)));
  got.push(T(new C_f2_8().run(5, SRC)));
  got.push(T(new C_f2_9().run(5, SRC)));
  got.push(T(new C_f2_10().run(5, SRC)));
  got.push(T(new C_f2_11().run(5, SRC)));
  got.push(T(new C_f2_12().run(5, SRC)));
  got.push(T(new C_f2_13().run(5, SRC)));
  got.push(T(new C_f2_14().run(5, SRC)));
  got.push(T(new C_f2_15().run(5, SRC)));
  got.push(T(new C_f2_16().run(5, SRC)));
  got.push(T(new C_f2_17().run(5, SRC)));
  got.push(T(new C_f2_18().run(5, SRC)));
  got.push(T(new C_f2_19().run(5, SRC)));
  got.push(T(new C_f2_20().run(5, SRC)));
  got.push(T(new C_f2_21().run(5, SRC)));
  got.push(T(new C_f2_22().run(5, SRC)));
  got.push(T(new C_f2_23().run(5, SRC)));
  got.push(T(new C_f3_0().run(5, SRC)));
  got.push(T(new C_f3_1().run(5, SRC)));
  got.push(T(new C_f3_2().run(5, SRC)));
  got.push(T(new C_f3_3().run(5, SRC)));
  got.push(T(new C_f3_4().run(5, SRC)));
  got.push(T(new C_f3_5().run(5, SRC)));
  got.push(T(new C_f3_6().run(5, SRC)));
  got.push(T(new C_f3_7().run(5, SRC)));
  got.push(T(new C_f3_8().run(5, SRC)));
  got.push(T(new C_f3_9().run(5, SRC)));
  got.push(T(new C_f3_10().run(5, SRC)));
  got.push(T(new C_f3_11().run(5, SRC)));
  got.push(T(new C_f3_12().run(5, SRC)));
  got.push(T(new C_f3_13().run(5, SRC)));
  got.push(T(new C_f3_14().run(5, SRC)));
  got.push(T(new C_f3_15().run(5, SRC)));
  got.push(T(new C_f3_16().run(5, SRC)));
  got.push(T(new C_f3_17().run(5, SRC)));
  got.push(T(new C_f3_18().run(5, SRC)));
  got.push(T(new C_f3_19().run(5, SRC)));
  got.push(T(new C_f3_20().run(5, SRC)));
  got.push(T(new C_f3_21().run(5, SRC)));
  got.push(T(new C_f3_22().run(5, SRC)));
  got.push(T(new C_f3_23().run(5, SRC)));
  got.push(T(new C_f4_0().run(5, SRC)));
  got.push(T(new C_f4_1().run(5, SRC)));
  got.push(T(new C_f4_2().run(5, SRC)));
  got.push(T(new C_f4_3().run(5, SRC)));
  got.push(T(new C_f4_4().run(5, SRC)));
  got.push(T(new C_f4_5().run(5, SRC)));
  got.push(T(new C_f4_6().run(5, SRC)));
  got.push(T(new C_f4_7().run(5, SRC)));
  got.push(T(new C_f4_8().run(5, SRC)));
  got.push(T(new C_f4_9().run(5, SRC)));
  got.push(T(new C_f4_10().run(5, SRC)));
  got.push(T(new C_f4_11().run(5, SRC)));
  got.push(T(new C_f4_12().run(5, SRC)));
  got.push(T(new C_f4_13().run(5, SRC)));
  got.push(T(new C_f4_14().run(5, SRC)));
  got.push(T(new C_f4_15().run(5, SRC)));
  got.push(T(new C_f4_16().run(5, SRC)));
  got.push(T(new C_f4_17().run(5, SRC)));
  got.push(T(new C_f4_18().run(5, SRC)));
  got.push(T(new C_f4_19().run(5, SRC)));
  got.push(T(new C_f4_20().run(5, SRC)));
  got.push(T(new C_f4_21().run(5, SRC)));
  got.push(T(new C_f4_22().run(5, SRC)));
  got.push(T(new C_f4_23().run(5, SRC)));
  got.push(T(new C_f5_0().run(5, SRC)));
  got.push(T(new C_f5_1().run(5, SRC)));
  got.push(T(new C_f5_2().run(5, SRC)));
  got.push(T(new C_f5_3().run(5, SRC)));
  got.push(T(new C_f5_4().run(5, SRC)));
  got.push(T(new C_f5_5().run(5, SRC)));
  got.push(T(new C_f5_6().run(5, SRC)));
  got.push(T(new C_f5_7().run(5, SRC)));
  got.push(T(new C_f5_8().run(5, SRC)));
  got.push(T(new C_f5_9().run(5, SRC)));
  got.push(T(new C_f5_10().run(5, SRC)));
  got.push(T(new C_f5_11().run(5, SRC)));
  got.push(T(new C_f5_12().run(5, SRC)));
  got.push(T(new C_f5_13().run(5, SRC)));
  got.push(T(new C_f5_14().run(5, SRC)));
  got.push(T(new C_f5_15().run(5, SRC)));
  got.push(T(new C_f5_16().run(5, SRC)));
  got.push(T(new C_f5_17().run(5, SRC)));
  got.push(T(new C_f5_18().run(5, SRC)));
  got.push(T(new C_f5_19().run(5, SRC)));
  got.push(T(new C_f5_20().run(5, SRC)));
  got.push(T(new C_f5_21().run(5, SRC)));
  got.push(T(new C_f5_22().run(5, SRC)));
  got.push(T(new C_f5_23().run(5, SRC)));
  got.push(T(new C_f6_0().run(5, SRC)));
  got.push(T(new C_f6_1().run(5, SRC)));
  got.push(T(new C_f6_2().run(5, SRC)));
  got.push(T(new C_f6_3().run(5, SRC)));
  got.push(T(new C_f6_4().run(5, SRC)));
  got.push(T(new C_f6_5().run(5, SRC)));
  got.push(T(new C_f6_6().run(5, SRC)));
  got.push(T(new C_f6_7().run(5, SRC)));
  got.push(T(new C_f6_8().run(5, SRC)));
  got.push(T(new C_f6_9().run(5, SRC)));
  got.push(T(new C_f6_10().run(5, SRC)));
  got.push(T(new C_f6_11().run(5, SRC)));
  got.push(T(new C_f6_12().run(5, SRC)));
  got.push(T(new C_f6_13().run(5, SRC)));
  got.push(T(new C_f6_14().run(5, SRC)));
  got.push(T(new C_f6_15().run(5, SRC)));
  got.push(T(new C_f6_16().run(5, SRC)));
  got.push(T(new C_f6_17().run(5, SRC)));
  got.push(T(new C_f6_18().run(5, SRC)));
  got.push(T(new C_f6_19().run(5, SRC)));
  got.push(T(new C_f6_20().run(5, SRC)));
  got.push(T(new C_f6_21().run(5, SRC)));
  got.push(T(new C_f6_22().run(5, SRC)));
  got.push(T(new C_f6_23().run(5, SRC)));
  got.push(T(new C_f7_0().run(5, SRC)));
  got.push(T(new C_f7_1().run(5, SRC)));
  got.push(T(new C_f7_2().run(5, SRC)));
  got.push(T(new C_f7_3().run(5, SRC)));
  got.push(T(new C_f7_4().run(5, SRC)));
  got.push(T(new C_f7_5().run(5, SRC)));
  got.push(T(new C_f7_6().run(5, SRC)));
  got.push(T(new C_f7_7().run(5, SRC)));
  got.push(T(new C_f7_8().run(5, SRC)));
  got.push(T(new C_f7_9().run(5, SRC)));
  got.push(T(new C_f7_10().run(5, SRC)));
  got.push(T(new C_f7_11().run(5, SRC)));
  got.push(T(new C_f7_12().run(5, SRC)));
  got.push(T(new C_f7_13().run(5, SRC)));
  got.push(T(new C_f7_14().run(5, SRC)));
  got.push(T(new C_f7_15().run(5, SRC)));
  got.push(T(new C_f7_16().run(5, SRC)));
  got.push(T(new C_f7_17().run(5, SRC)));
  got.push(T(new C_f7_18().run(5, SRC)));
  got.push(T(new C_f7_19().run(5, SRC)));
  got.push(T(new C_f7_20().run(5, SRC)));
  got.push(T(new C_f7_21().run(5, SRC)));
  got.push(T(new C_f7_22().run(5, SRC)));
  got.push(T(new C_f7_23().run(5, SRC)));
  got.push(T(new C_f8_0().run(5, SRC)));
  got.push(T(new C_f8_1().run(5, SRC)));
  got.push(T(new C_f8_2().run(5, SRC)));
  got.push(T(new C_f8_3().run(5, SRC)));
  got.push(T(new C_f8_4().run(5, SRC)));
  got.push(T(new C_f8_5().run(5, SRC)));
  got.push(T(new C_f8_6().run(5, SRC)));
  got.push(T(new C_f8_7().run(5, SRC)));
  got.push(T(new C_f8_8().run(5, SRC)));
  got.push(T(new C_f8_9().run(5, SRC)));
  got.push(T(new C_f8_10().run(5, SRC)));
  got.push(T(new C_f8_11().run(5, SRC)));
  got.push(T(new C_f8_12().run(5, SRC)));
  got.push(T(new C_f8_13().run(5, SRC)));
  got.push(T(new C_f8_14().run(5, SRC)));
  got.push(T(new C_f8_15().run(5, SRC)));
  got.push(T(new C_f8_16().run(5, SRC)));
  got.push(T(new C_f8_17().run(5, SRC)));
  got.push(T(new C_f8_18().run(5, SRC)));
  got.push(T(new C_f8_19().run(5, SRC)));
  got.push(T(new C_f8_20().run(5, SRC)));
  got.push(T(new C_f8_21().run(5, SRC)));
  got.push(T(new C_f8_22().run(5, SRC)));
  got.push(T(new C_f8_23().run(5, SRC)));
  const want: string[] = ["boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0"];
  const out: string[] = [];
  for (let i = 0; i < 9; i++) { let m = 0; for (let j = 0; j < 24; j++) if (got[i * 24 + j] !== want[i * 24 + j]) m += 2 ** j; out.push(m.toString(16)); }
  console.log(out.join("."));
}
main();
