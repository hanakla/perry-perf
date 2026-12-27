class Num { n: number; constructor(n: number) { this.n = n; } }
function lose(o: any) { o.n = undefined; }
const SRC: number[] = [1, 2];
function last(g: any): any { let r = g.next(); while (!r.done) r = g.next(); return r.value; }
async function alast(g: any): Promise<any> { let r = await g.next(); while (!r.done) r = await g.next(); return r.value; }
const T = (v: any): string => typeof v + ":" + String(v);
function* f0_0(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return a[I] === undefined; }
function* f0_1(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return a[I] !== undefined; }
function* f0_2(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return a[I] == null; }
function* f0_3(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return a[I] != null; }
function* f0_4(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return a[I] === null; }
function* f0_5(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return undefined === a[I]; }
function* f0_6(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return a[I] ?? "d"; }
function* f0_7(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return (a[I] as any)?.toString(); }
function* f0_8(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return typeof a[I]; }
function* f0_9(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return a[I] ? 1 : 0; }
function* f0_10(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return !a[I]; }
function* f0_11(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; if (a[I] === undefined) return 1; return 0; }
function* f0_12(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; const v = a[I]; return v === undefined; }
function* f0_13(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return a[I] || "z"; }
function* f0_14(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return String(a[I]); }
function* f0_15(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return -a[I]; }
function* f0_16(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return a[I] + 1; }
function* f0_17(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return a[I] < 1; }
function* f0_18(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return a[I] === a[I]; }
function* f0_19(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return Object.is(a[I], undefined); }
function* f0_20(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; switch (a[I]) { case undefined: return 1; default: return 0; } }
function* f0_21(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return Math.abs(a[I] as number); }
function* f0_22(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; return Math.max(a[I] as number, 1); }
function* f0_23(I: number, P: number[]): any { yield 0; const a = [10, 20, 30]; let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }
function* f1_0(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] === undefined; }
function* f1_1(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] !== undefined; }
function* f1_2(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] == null; }
function* f1_3(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] != null; }
function* f1_4(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] === null; }
function* f1_5(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return undefined === a[I]; }
function* f1_6(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] ?? "d"; }
function* f1_7(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return (a[I] as any)?.toString(); }
function* f1_8(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return typeof a[I]; }
function* f1_9(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] ? 1 : 0; }
function* f1_10(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return !a[I]; }
function* f1_11(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); if (a[I] === undefined) return 1; return 0; }
function* f1_12(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const v = a[I]; return v === undefined; }
function* f1_13(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] || "z"; }
function* f1_14(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return String(a[I]); }
function* f1_15(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return -a[I]; }
function* f1_16(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] + 1; }
function* f1_17(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] < 1; }
function* f1_18(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return a[I] === a[I]; }
function* f1_19(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return Object.is(a[I], undefined); }
function* f1_20(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); switch (a[I]) { case undefined: return 1; default: return 0; } }
function* f1_21(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return Math.abs(a[I] as number); }
function* f1_22(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); return Math.max(a[I] as number, 1); }
function* f1_23(I: number, P: number[]): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }
function* f2_0(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return a[I] === undefined; }
function* f2_1(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return a[I] !== undefined; }
function* f2_2(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return a[I] == null; }
function* f2_3(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return a[I] != null; }
function* f2_4(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return a[I] === null; }
function* f2_5(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return undefined === a[I]; }
function* f2_6(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return a[I] ?? "d"; }
function* f2_7(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return (a[I] as any)?.toString(); }
function* f2_8(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return typeof a[I]; }
function* f2_9(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return a[I] ? 1 : 0; }
function* f2_10(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return !a[I]; }
function* f2_11(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; if (a[I] === undefined) return 1; return 0; }
function* f2_12(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; const v = a[I]; return v === undefined; }
function* f2_13(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return a[I] || "z"; }
function* f2_14(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return String(a[I]); }
function* f2_15(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return -a[I]; }
function* f2_16(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return a[I] + 1; }
function* f2_17(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return a[I] < 1; }
function* f2_18(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return a[I] === a[I]; }
function* f2_19(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return Object.is(a[I], undefined); }
function* f2_20(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; switch (a[I]) { case undefined: return 1; default: return 0; } }
function* f2_21(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return Math.abs(a[I] as number); }
function* f2_22(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; return Math.max(a[I] as number, 1); }
function* f2_23(I: number, P: number[]): any { yield 0; const a = new Array<number>(9); a[0] = 1; let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }
function* f3_0(I: number, P: number[]): any { yield 0; const a = P; return a[I] === undefined; }
function* f3_1(I: number, P: number[]): any { yield 0; const a = P; return a[I] !== undefined; }
function* f3_2(I: number, P: number[]): any { yield 0; const a = P; return a[I] == null; }
function* f3_3(I: number, P: number[]): any { yield 0; const a = P; return a[I] != null; }
function* f3_4(I: number, P: number[]): any { yield 0; const a = P; return a[I] === null; }
function* f3_5(I: number, P: number[]): any { yield 0; const a = P; return undefined === a[I]; }
function* f3_6(I: number, P: number[]): any { yield 0; const a = P; return a[I] ?? "d"; }
function* f3_7(I: number, P: number[]): any { yield 0; const a = P; return (a[I] as any)?.toString(); }
function* f3_8(I: number, P: number[]): any { yield 0; const a = P; return typeof a[I]; }
function* f3_9(I: number, P: number[]): any { yield 0; const a = P; return a[I] ? 1 : 0; }
function* f3_10(I: number, P: number[]): any { yield 0; const a = P; return !a[I]; }
function* f3_11(I: number, P: number[]): any { yield 0; const a = P; if (a[I] === undefined) return 1; return 0; }
function* f3_12(I: number, P: number[]): any { yield 0; const a = P; const v = a[I]; return v === undefined; }
function* f3_13(I: number, P: number[]): any { yield 0; const a = P; return a[I] || "z"; }
function* f3_14(I: number, P: number[]): any { yield 0; const a = P; return String(a[I]); }
function* f3_15(I: number, P: number[]): any { yield 0; const a = P; return -a[I]; }
function* f3_16(I: number, P: number[]): any { yield 0; const a = P; return a[I] + 1; }
function* f3_17(I: number, P: number[]): any { yield 0; const a = P; return a[I] < 1; }
function* f3_18(I: number, P: number[]): any { yield 0; const a = P; return a[I] === a[I]; }
function* f3_19(I: number, P: number[]): any { yield 0; const a = P; return Object.is(a[I], undefined); }
function* f3_20(I: number, P: number[]): any { yield 0; const a = P; switch (a[I]) { case undefined: return 1; default: return 0; } }
function* f3_21(I: number, P: number[]): any { yield 0; const a = P; return Math.abs(a[I] as number); }
function* f3_22(I: number, P: number[]): any { yield 0; const a = P; return Math.max(a[I] as number, 1); }
function* f3_23(I: number, P: number[]): any { yield 0; const a = P; let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }
function* f4_0(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return a[I] === undefined; }
function* f4_1(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return a[I] !== undefined; }
function* f4_2(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return a[I] == null; }
function* f4_3(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return a[I] != null; }
function* f4_4(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return a[I] === null; }
function* f4_5(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return undefined === a[I]; }
function* f4_6(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return a[I] ?? "d"; }
function* f4_7(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return (a[I] as any)?.toString(); }
function* f4_8(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return typeof a[I]; }
function* f4_9(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return a[I] ? 1 : 0; }
function* f4_10(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return !a[I]; }
function* f4_11(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); if (a[I] === undefined) return 1; return 0; }
function* f4_12(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); const v = a[I]; return v === undefined; }
function* f4_13(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return a[I] || "z"; }
function* f4_14(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return String(a[I]); }
function* f4_15(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return -a[I]; }
function* f4_16(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return a[I] + 1; }
function* f4_17(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return a[I] < 1; }
function* f4_18(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return a[I] === a[I]; }
function* f4_19(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return Object.is(a[I], undefined); }
function* f4_20(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); switch (a[I]) { case undefined: return 1; default: return 0; } }
function* f4_21(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return Math.abs(a[I] as number); }
function* f4_22(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); return Math.max(a[I] as number, 1); }
function* f4_23(I: number, P: number[]): any { yield 0; const a = new Uint8Array(3); let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }
function* f5_0(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return a[I] === undefined; }
function* f5_1(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return a[I] !== undefined; }
function* f5_2(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return a[I] == null; }
function* f5_3(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return a[I] != null; }
function* f5_4(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return a[I] === null; }
function* f5_5(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return undefined === a[I]; }
function* f5_6(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return a[I] ?? "d"; }
function* f5_7(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return (a[I] as any)?.toString(); }
function* f5_8(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return typeof a[I]; }
function* f5_9(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return a[I] ? 1 : 0; }
function* f5_10(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return !a[I]; }
function* f5_11(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); if (a[I] === undefined) return 1; return 0; }
function* f5_12(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); const v = a[I]; return v === undefined; }
function* f5_13(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return a[I] || "z"; }
function* f5_14(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return String(a[I]); }
function* f5_15(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return -a[I]; }
function* f5_16(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return a[I] + 1; }
function* f5_17(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return a[I] < 1; }
function* f5_18(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return a[I] === a[I]; }
function* f5_19(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return Object.is(a[I], undefined); }
function* f5_20(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); switch (a[I]) { case undefined: return 1; default: return 0; } }
function* f5_21(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return Math.abs(a[I] as number); }
function* f5_22(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); return Math.max(a[I] as number, 1); }
function* f5_23(I: number, P: number[]): any { yield 0; const a = new Float64Array(3); let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }
function* f6_0(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return a.get(I) === undefined; }
function* f6_1(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return a.get(I) !== undefined; }
function* f6_2(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return a.get(I) == null; }
function* f6_3(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return a.get(I) != null; }
function* f6_4(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return a.get(I) === null; }
function* f6_5(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return undefined === a.get(I); }
function* f6_6(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return a.get(I) ?? "d"; }
function* f6_7(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return (a.get(I) as any)?.toString(); }
function* f6_8(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return typeof a.get(I); }
function* f6_9(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return a.get(I) ? 1 : 0; }
function* f6_10(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return !a.get(I); }
function* f6_11(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); if (a.get(I) === undefined) return 1; return 0; }
function* f6_12(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); const v = a.get(I); return v === undefined; }
function* f6_13(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return a.get(I) || "z"; }
function* f6_14(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return String(a.get(I)); }
function* f6_15(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return -a.get(I); }
function* f6_16(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return a.get(I) + 1; }
function* f6_17(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return a.get(I) < 1; }
function* f6_18(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return a.get(I) === a.get(I); }
function* f6_19(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return Object.is(a.get(I), undefined); }
function* f6_20(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); switch (a.get(I)) { case undefined: return 1; default: return 0; } }
function* f6_21(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return Math.abs(a.get(I) as number); }
function* f6_22(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); return Math.max(a.get(I) as number, 1); }
function* f6_23(I: number, P: number[]): any { yield 0; const a = new Map<number, number>([[1, 2]]); let n = 0; while (a.get(I) !== undefined) { if (++n > 2) break; } return n; }
function* f7_0(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return a.n === undefined; }
function* f7_1(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return a.n !== undefined; }
function* f7_2(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return a.n == null; }
function* f7_3(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return a.n != null; }
function* f7_4(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return a.n === null; }
function* f7_5(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return undefined === a.n; }
function* f7_6(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return a.n ?? "d"; }
function* f7_7(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return (a.n as any)?.toString(); }
function* f7_8(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return typeof a.n; }
function* f7_9(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return a.n ? 1 : 0; }
function* f7_10(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return !a.n; }
function* f7_11(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); if (a.n === undefined) return 1; return 0; }
function* f7_12(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); const v = a.n; return v === undefined; }
function* f7_13(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return a.n || "z"; }
function* f7_14(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return String(a.n); }
function* f7_15(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return -a.n; }
function* f7_16(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return a.n + 1; }
function* f7_17(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return a.n < 1; }
function* f7_18(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return a.n === a.n; }
function* f7_19(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return Object.is(a.n, undefined); }
function* f7_20(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); switch (a.n) { case undefined: return 1; default: return 0; } }
function* f7_21(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return Math.abs(a.n as number); }
function* f7_22(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); return Math.max(a.n as number, 1); }
function* f7_23(I: number, P: number[]): any { yield 0; const a = new Num(1); lose(a); let n = 0; while (a.n !== undefined) { if (++n > 2) break; } return n; }
function* f8_0(I: number, P: number[]): any { yield 0; const a = "abc"; return a[I] === undefined; }
function* f8_1(I: number, P: number[]): any { yield 0; const a = "abc"; return a[I] !== undefined; }
function* f8_2(I: number, P: number[]): any { yield 0; const a = "abc"; return a[I] == null; }
function* f8_3(I: number, P: number[]): any { yield 0; const a = "abc"; return a[I] != null; }
function* f8_4(I: number, P: number[]): any { yield 0; const a = "abc"; return a[I] === null; }
function* f8_5(I: number, P: number[]): any { yield 0; const a = "abc"; return undefined === a[I]; }
function* f8_6(I: number, P: number[]): any { yield 0; const a = "abc"; return a[I] ?? "d"; }
function* f8_7(I: number, P: number[]): any { yield 0; const a = "abc"; return (a[I] as any)?.toString(); }
function* f8_8(I: number, P: number[]): any { yield 0; const a = "abc"; return typeof a[I]; }
function* f8_9(I: number, P: number[]): any { yield 0; const a = "abc"; return a[I] ? 1 : 0; }
function* f8_10(I: number, P: number[]): any { yield 0; const a = "abc"; return !a[I]; }
function* f8_11(I: number, P: number[]): any { yield 0; const a = "abc"; if (a[I] === undefined) return 1; return 0; }
function* f8_12(I: number, P: number[]): any { yield 0; const a = "abc"; const v = a[I]; return v === undefined; }
function* f8_13(I: number, P: number[]): any { yield 0; const a = "abc"; return a[I] || "z"; }
function* f8_14(I: number, P: number[]): any { yield 0; const a = "abc"; return String(a[I]); }
function* f8_15(I: number, P: number[]): any { yield 0; const a = "abc"; return -a[I]; }
function* f8_16(I: number, P: number[]): any { yield 0; const a = "abc"; return a[I] + 1; }
function* f8_17(I: number, P: number[]): any { yield 0; const a = "abc"; return a[I] < 1; }
function* f8_18(I: number, P: number[]): any { yield 0; const a = "abc"; return a[I] === a[I]; }
function* f8_19(I: number, P: number[]): any { yield 0; const a = "abc"; return Object.is(a[I], undefined); }
function* f8_20(I: number, P: number[]): any { yield 0; const a = "abc"; switch (a[I]) { case undefined: return 1; default: return 0; } }
function* f8_21(I: number, P: number[]): any { yield 0; const a = "abc"; return Math.abs(a[I] as number); }
function* f8_22(I: number, P: number[]): any { yield 0; const a = "abc"; return Math.max(a[I] as number, 1); }
function* f8_23(I: number, P: number[]): any { yield 0; const a = "abc"; let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }
async function main() {
  const got: string[] = [];
  got.push(T(last(f0_0(5, SRC))));
  got.push(T(last(f0_1(5, SRC))));
  got.push(T(last(f0_2(5, SRC))));
  got.push(T(last(f0_3(5, SRC))));
  got.push(T(last(f0_4(5, SRC))));
  got.push(T(last(f0_5(5, SRC))));
  got.push(T(last(f0_6(5, SRC))));
  got.push(T(last(f0_7(5, SRC))));
  got.push(T(last(f0_8(5, SRC))));
  got.push(T(last(f0_9(5, SRC))));
  got.push(T(last(f0_10(5, SRC))));
  got.push(T(last(f0_11(5, SRC))));
  got.push(T(last(f0_12(5, SRC))));
  got.push(T(last(f0_13(5, SRC))));
  got.push(T(last(f0_14(5, SRC))));
  got.push(T(last(f0_15(5, SRC))));
  got.push(T(last(f0_16(5, SRC))));
  got.push(T(last(f0_17(5, SRC))));
  got.push(T(last(f0_18(5, SRC))));
  got.push(T(last(f0_19(5, SRC))));
  got.push(T(last(f0_20(5, SRC))));
  got.push(T(last(f0_21(5, SRC))));
  got.push(T(last(f0_22(5, SRC))));
  got.push(T(last(f0_23(5, SRC))));
  got.push(T(last(f1_0(5, SRC))));
  got.push(T(last(f1_1(5, SRC))));
  got.push(T(last(f1_2(5, SRC))));
  got.push(T(last(f1_3(5, SRC))));
  got.push(T(last(f1_4(5, SRC))));
  got.push(T(last(f1_5(5, SRC))));
  got.push(T(last(f1_6(5, SRC))));
  got.push(T(last(f1_7(5, SRC))));
  got.push(T(last(f1_8(5, SRC))));
  got.push(T(last(f1_9(5, SRC))));
  got.push(T(last(f1_10(5, SRC))));
  got.push(T(last(f1_11(5, SRC))));
  got.push(T(last(f1_12(5, SRC))));
  got.push(T(last(f1_13(5, SRC))));
  got.push(T(last(f1_14(5, SRC))));
  got.push(T(last(f1_15(5, SRC))));
  got.push(T(last(f1_16(5, SRC))));
  got.push(T(last(f1_17(5, SRC))));
  got.push(T(last(f1_18(5, SRC))));
  got.push(T(last(f1_19(5, SRC))));
  got.push(T(last(f1_20(5, SRC))));
  got.push(T(last(f1_21(5, SRC))));
  got.push(T(last(f1_22(5, SRC))));
  got.push(T(last(f1_23(5, SRC))));
  got.push(T(last(f2_0(5, SRC))));
  got.push(T(last(f2_1(5, SRC))));
  got.push(T(last(f2_2(5, SRC))));
  got.push(T(last(f2_3(5, SRC))));
  got.push(T(last(f2_4(5, SRC))));
  got.push(T(last(f2_5(5, SRC))));
  got.push(T(last(f2_6(5, SRC))));
  got.push(T(last(f2_7(5, SRC))));
  got.push(T(last(f2_8(5, SRC))));
  got.push(T(last(f2_9(5, SRC))));
  got.push(T(last(f2_10(5, SRC))));
  got.push(T(last(f2_11(5, SRC))));
  got.push(T(last(f2_12(5, SRC))));
  got.push(T(last(f2_13(5, SRC))));
  got.push(T(last(f2_14(5, SRC))));
  got.push(T(last(f2_15(5, SRC))));
  got.push(T(last(f2_16(5, SRC))));
  got.push(T(last(f2_17(5, SRC))));
  got.push(T(last(f2_18(5, SRC))));
  got.push(T(last(f2_19(5, SRC))));
  got.push(T(last(f2_20(5, SRC))));
  got.push(T(last(f2_21(5, SRC))));
  got.push(T(last(f2_22(5, SRC))));
  got.push(T(last(f2_23(5, SRC))));
  got.push(T(last(f3_0(5, SRC))));
  got.push(T(last(f3_1(5, SRC))));
  got.push(T(last(f3_2(5, SRC))));
  got.push(T(last(f3_3(5, SRC))));
  got.push(T(last(f3_4(5, SRC))));
  got.push(T(last(f3_5(5, SRC))));
  got.push(T(last(f3_6(5, SRC))));
  got.push(T(last(f3_7(5, SRC))));
  got.push(T(last(f3_8(5, SRC))));
  got.push(T(last(f3_9(5, SRC))));
  got.push(T(last(f3_10(5, SRC))));
  got.push(T(last(f3_11(5, SRC))));
  got.push(T(last(f3_12(5, SRC))));
  got.push(T(last(f3_13(5, SRC))));
  got.push(T(last(f3_14(5, SRC))));
  got.push(T(last(f3_15(5, SRC))));
  got.push(T(last(f3_16(5, SRC))));
  got.push(T(last(f3_17(5, SRC))));
  got.push(T(last(f3_18(5, SRC))));
  got.push(T(last(f3_19(5, SRC))));
  got.push(T(last(f3_20(5, SRC))));
  got.push(T(last(f3_21(5, SRC))));
  got.push(T(last(f3_22(5, SRC))));
  got.push(T(last(f3_23(5, SRC))));
  got.push(T(last(f4_0(5, SRC))));
  got.push(T(last(f4_1(5, SRC))));
  got.push(T(last(f4_2(5, SRC))));
  got.push(T(last(f4_3(5, SRC))));
  got.push(T(last(f4_4(5, SRC))));
  got.push(T(last(f4_5(5, SRC))));
  got.push(T(last(f4_6(5, SRC))));
  got.push(T(last(f4_7(5, SRC))));
  got.push(T(last(f4_8(5, SRC))));
  got.push(T(last(f4_9(5, SRC))));
  got.push(T(last(f4_10(5, SRC))));
  got.push(T(last(f4_11(5, SRC))));
  got.push(T(last(f4_12(5, SRC))));
  got.push(T(last(f4_13(5, SRC))));
  got.push(T(last(f4_14(5, SRC))));
  got.push(T(last(f4_15(5, SRC))));
  got.push(T(last(f4_16(5, SRC))));
  got.push(T(last(f4_17(5, SRC))));
  got.push(T(last(f4_18(5, SRC))));
  got.push(T(last(f4_19(5, SRC))));
  got.push(T(last(f4_20(5, SRC))));
  got.push(T(last(f4_21(5, SRC))));
  got.push(T(last(f4_22(5, SRC))));
  got.push(T(last(f4_23(5, SRC))));
  got.push(T(last(f5_0(5, SRC))));
  got.push(T(last(f5_1(5, SRC))));
  got.push(T(last(f5_2(5, SRC))));
  got.push(T(last(f5_3(5, SRC))));
  got.push(T(last(f5_4(5, SRC))));
  got.push(T(last(f5_5(5, SRC))));
  got.push(T(last(f5_6(5, SRC))));
  got.push(T(last(f5_7(5, SRC))));
  got.push(T(last(f5_8(5, SRC))));
  got.push(T(last(f5_9(5, SRC))));
  got.push(T(last(f5_10(5, SRC))));
  got.push(T(last(f5_11(5, SRC))));
  got.push(T(last(f5_12(5, SRC))));
  got.push(T(last(f5_13(5, SRC))));
  got.push(T(last(f5_14(5, SRC))));
  got.push(T(last(f5_15(5, SRC))));
  got.push(T(last(f5_16(5, SRC))));
  got.push(T(last(f5_17(5, SRC))));
  got.push(T(last(f5_18(5, SRC))));
  got.push(T(last(f5_19(5, SRC))));
  got.push(T(last(f5_20(5, SRC))));
  got.push(T(last(f5_21(5, SRC))));
  got.push(T(last(f5_22(5, SRC))));
  got.push(T(last(f5_23(5, SRC))));
  got.push(T(last(f6_0(5, SRC))));
  got.push(T(last(f6_1(5, SRC))));
  got.push(T(last(f6_2(5, SRC))));
  got.push(T(last(f6_3(5, SRC))));
  got.push(T(last(f6_4(5, SRC))));
  got.push(T(last(f6_5(5, SRC))));
  got.push(T(last(f6_6(5, SRC))));
  got.push(T(last(f6_7(5, SRC))));
  got.push(T(last(f6_8(5, SRC))));
  got.push(T(last(f6_9(5, SRC))));
  got.push(T(last(f6_10(5, SRC))));
  got.push(T(last(f6_11(5, SRC))));
  got.push(T(last(f6_12(5, SRC))));
  got.push(T(last(f6_13(5, SRC))));
  got.push(T(last(f6_14(5, SRC))));
  got.push(T(last(f6_15(5, SRC))));
  got.push(T(last(f6_16(5, SRC))));
  got.push(T(last(f6_17(5, SRC))));
  got.push(T(last(f6_18(5, SRC))));
  got.push(T(last(f6_19(5, SRC))));
  got.push(T(last(f6_20(5, SRC))));
  got.push(T(last(f6_21(5, SRC))));
  got.push(T(last(f6_22(5, SRC))));
  got.push(T(last(f6_23(5, SRC))));
  got.push(T(last(f7_0(5, SRC))));
  got.push(T(last(f7_1(5, SRC))));
  got.push(T(last(f7_2(5, SRC))));
  got.push(T(last(f7_3(5, SRC))));
  got.push(T(last(f7_4(5, SRC))));
  got.push(T(last(f7_5(5, SRC))));
  got.push(T(last(f7_6(5, SRC))));
  got.push(T(last(f7_7(5, SRC))));
  got.push(T(last(f7_8(5, SRC))));
  got.push(T(last(f7_9(5, SRC))));
  got.push(T(last(f7_10(5, SRC))));
  got.push(T(last(f7_11(5, SRC))));
  got.push(T(last(f7_12(5, SRC))));
  got.push(T(last(f7_13(5, SRC))));
  got.push(T(last(f7_14(5, SRC))));
  got.push(T(last(f7_15(5, SRC))));
  got.push(T(last(f7_16(5, SRC))));
  got.push(T(last(f7_17(5, SRC))));
  got.push(T(last(f7_18(5, SRC))));
  got.push(T(last(f7_19(5, SRC))));
  got.push(T(last(f7_20(5, SRC))));
  got.push(T(last(f7_21(5, SRC))));
  got.push(T(last(f7_22(5, SRC))));
  got.push(T(last(f7_23(5, SRC))));
  got.push(T(last(f8_0(5, SRC))));
  got.push(T(last(f8_1(5, SRC))));
  got.push(T(last(f8_2(5, SRC))));
  got.push(T(last(f8_3(5, SRC))));
  got.push(T(last(f8_4(5, SRC))));
  got.push(T(last(f8_5(5, SRC))));
  got.push(T(last(f8_6(5, SRC))));
  got.push(T(last(f8_7(5, SRC))));
  got.push(T(last(f8_8(5, SRC))));
  got.push(T(last(f8_9(5, SRC))));
  got.push(T(last(f8_10(5, SRC))));
  got.push(T(last(f8_11(5, SRC))));
  got.push(T(last(f8_12(5, SRC))));
  got.push(T(last(f8_13(5, SRC))));
  got.push(T(last(f8_14(5, SRC))));
  got.push(T(last(f8_15(5, SRC))));
  got.push(T(last(f8_16(5, SRC))));
  got.push(T(last(f8_17(5, SRC))));
  got.push(T(last(f8_18(5, SRC))));
  got.push(T(last(f8_19(5, SRC))));
  got.push(T(last(f8_20(5, SRC))));
  got.push(T(last(f8_21(5, SRC))));
  got.push(T(last(f8_22(5, SRC))));
  got.push(T(last(f8_23(5, SRC))));
  const want: string[] = ["boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0"];
  const out: string[] = [];
  for (let i = 0; i < 9; i++) { let m = 0; for (let j = 0; j < 24; j++) if (got[i * 24 + j] !== want[i * 24 + j]) m += 2 ** j; out.push(m.toString(16)); }
  console.log(out.join("."));
}
main();
