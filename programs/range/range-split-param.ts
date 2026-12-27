class Num { n: number; constructor(n: number) { this.n = n; } }
function lose(o: any) { o.n = undefined; }
const SRC: number[] = [1, 2];
function last(g: any): any { let r = g.next(); while (!r.done) r = g.next(); return r.value; }
async function alast(g: any): Promise<any> { let r = await g.next(); while (!r.done) r = await g.next(); return r.value; }
const T = (v: any): string => typeof v + ":" + String(v);
async function f0_0(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return a[I] === undefined; }
async function f0_1(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return a[I] !== undefined; }
async function f0_2(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return a[I] == null; }
async function f0_3(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return a[I] != null; }
async function f0_4(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return a[I] === null; }
async function f0_5(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return undefined === a[I]; }
async function f0_6(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return a[I] ?? "d"; }
async function f0_7(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return (a[I] as any)?.toString(); }
async function f0_8(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return typeof a[I]; }
async function f0_9(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return a[I] ? 1 : 0; }
async function f0_10(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return !a[I]; }
async function f0_11(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; if (a[I] === undefined) return 1; return 0; }
async function f0_12(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; const v = a[I]; return v === undefined; }
async function f0_13(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return a[I] || "z"; }
async function f0_14(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return String(a[I]); }
async function f0_15(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return -a[I]; }
async function f0_16(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return a[I] + 1; }
async function f0_17(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return a[I] < 1; }
async function f0_18(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return a[I] === a[I]; }
async function f0_19(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return Object.is(a[I], undefined); }
async function f0_20(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; switch (a[I]) { case undefined: return 1; default: return 0; } }
async function f0_21(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return Math.abs(a[I] as number); }
async function f0_22(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; return Math.max(a[I] as number, 1); }
async function f0_23(I: number, P: number[]): Promise<any> { const a = [10, 20, 30]; await 0; let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }
async function f1_0(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return a[I] === undefined; }
async function f1_1(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return a[I] !== undefined; }
async function f1_2(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return a[I] == null; }
async function f1_3(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return a[I] != null; }
async function f1_4(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return a[I] === null; }
async function f1_5(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return undefined === a[I]; }
async function f1_6(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return a[I] ?? "d"; }
async function f1_7(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return (a[I] as any)?.toString(); }
async function f1_8(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return typeof a[I]; }
async function f1_9(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return a[I] ? 1 : 0; }
async function f1_10(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return !a[I]; }
async function f1_11(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; if (a[I] === undefined) return 1; return 0; }
async function f1_12(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; const v = a[I]; return v === undefined; }
async function f1_13(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return a[I] || "z"; }
async function f1_14(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return String(a[I]); }
async function f1_15(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return -a[I]; }
async function f1_16(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return a[I] + 1; }
async function f1_17(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return a[I] < 1; }
async function f1_18(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return a[I] === a[I]; }
async function f1_19(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return Object.is(a[I], undefined); }
async function f1_20(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; switch (a[I]) { case undefined: return 1; default: return 0; } }
async function f1_21(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return Math.abs(a[I] as number); }
async function f1_22(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; return Math.max(a[I] as number, 1); }
async function f1_23(I: number, P: number[]): Promise<any> { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); await 0; let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }
async function f2_0(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return a[I] === undefined; }
async function f2_1(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return a[I] !== undefined; }
async function f2_2(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return a[I] == null; }
async function f2_3(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return a[I] != null; }
async function f2_4(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return a[I] === null; }
async function f2_5(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return undefined === a[I]; }
async function f2_6(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return a[I] ?? "d"; }
async function f2_7(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return (a[I] as any)?.toString(); }
async function f2_8(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return typeof a[I]; }
async function f2_9(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return a[I] ? 1 : 0; }
async function f2_10(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return !a[I]; }
async function f2_11(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; if (a[I] === undefined) return 1; return 0; }
async function f2_12(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; const v = a[I]; return v === undefined; }
async function f2_13(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return a[I] || "z"; }
async function f2_14(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return String(a[I]); }
async function f2_15(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return -a[I]; }
async function f2_16(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return a[I] + 1; }
async function f2_17(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return a[I] < 1; }
async function f2_18(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return a[I] === a[I]; }
async function f2_19(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return Object.is(a[I], undefined); }
async function f2_20(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; switch (a[I]) { case undefined: return 1; default: return 0; } }
async function f2_21(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return Math.abs(a[I] as number); }
async function f2_22(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; return Math.max(a[I] as number, 1); }
async function f2_23(I: number, P: number[]): Promise<any> { const a = new Array<number>(9); a[0] = 1; await 0; let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }
async function f3_0(I: number, P: number[]): Promise<any> { const a = P; await 0; return a[I] === undefined; }
async function f3_1(I: number, P: number[]): Promise<any> { const a = P; await 0; return a[I] !== undefined; }
async function f3_2(I: number, P: number[]): Promise<any> { const a = P; await 0; return a[I] == null; }
async function f3_3(I: number, P: number[]): Promise<any> { const a = P; await 0; return a[I] != null; }
async function f3_4(I: number, P: number[]): Promise<any> { const a = P; await 0; return a[I] === null; }
async function f3_5(I: number, P: number[]): Promise<any> { const a = P; await 0; return undefined === a[I]; }
async function f3_6(I: number, P: number[]): Promise<any> { const a = P; await 0; return a[I] ?? "d"; }
async function f3_7(I: number, P: number[]): Promise<any> { const a = P; await 0; return (a[I] as any)?.toString(); }
async function f3_8(I: number, P: number[]): Promise<any> { const a = P; await 0; return typeof a[I]; }
async function f3_9(I: number, P: number[]): Promise<any> { const a = P; await 0; return a[I] ? 1 : 0; }
async function f3_10(I: number, P: number[]): Promise<any> { const a = P; await 0; return !a[I]; }
async function f3_11(I: number, P: number[]): Promise<any> { const a = P; await 0; if (a[I] === undefined) return 1; return 0; }
async function f3_12(I: number, P: number[]): Promise<any> { const a = P; await 0; const v = a[I]; return v === undefined; }
async function f3_13(I: number, P: number[]): Promise<any> { const a = P; await 0; return a[I] || "z"; }
async function f3_14(I: number, P: number[]): Promise<any> { const a = P; await 0; return String(a[I]); }
async function f3_15(I: number, P: number[]): Promise<any> { const a = P; await 0; return -a[I]; }
async function f3_16(I: number, P: number[]): Promise<any> { const a = P; await 0; return a[I] + 1; }
async function f3_17(I: number, P: number[]): Promise<any> { const a = P; await 0; return a[I] < 1; }
async function f3_18(I: number, P: number[]): Promise<any> { const a = P; await 0; return a[I] === a[I]; }
async function f3_19(I: number, P: number[]): Promise<any> { const a = P; await 0; return Object.is(a[I], undefined); }
async function f3_20(I: number, P: number[]): Promise<any> { const a = P; await 0; switch (a[I]) { case undefined: return 1; default: return 0; } }
async function f3_21(I: number, P: number[]): Promise<any> { const a = P; await 0; return Math.abs(a[I] as number); }
async function f3_22(I: number, P: number[]): Promise<any> { const a = P; await 0; return Math.max(a[I] as number, 1); }
async function f3_23(I: number, P: number[]): Promise<any> { const a = P; await 0; let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }
async function f4_0(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return a[I] === undefined; }
async function f4_1(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return a[I] !== undefined; }
async function f4_2(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return a[I] == null; }
async function f4_3(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return a[I] != null; }
async function f4_4(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return a[I] === null; }
async function f4_5(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return undefined === a[I]; }
async function f4_6(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return a[I] ?? "d"; }
async function f4_7(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return (a[I] as any)?.toString(); }
async function f4_8(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return typeof a[I]; }
async function f4_9(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return a[I] ? 1 : 0; }
async function f4_10(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return !a[I]; }
async function f4_11(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; if (a[I] === undefined) return 1; return 0; }
async function f4_12(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; const v = a[I]; return v === undefined; }
async function f4_13(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return a[I] || "z"; }
async function f4_14(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return String(a[I]); }
async function f4_15(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return -a[I]; }
async function f4_16(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return a[I] + 1; }
async function f4_17(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return a[I] < 1; }
async function f4_18(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return a[I] === a[I]; }
async function f4_19(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return Object.is(a[I], undefined); }
async function f4_20(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; switch (a[I]) { case undefined: return 1; default: return 0; } }
async function f4_21(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return Math.abs(a[I] as number); }
async function f4_22(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; return Math.max(a[I] as number, 1); }
async function f4_23(I: number, P: number[]): Promise<any> { const a = new Uint8Array(3); await 0; let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }
async function f5_0(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return a[I] === undefined; }
async function f5_1(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return a[I] !== undefined; }
async function f5_2(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return a[I] == null; }
async function f5_3(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return a[I] != null; }
async function f5_4(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return a[I] === null; }
async function f5_5(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return undefined === a[I]; }
async function f5_6(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return a[I] ?? "d"; }
async function f5_7(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return (a[I] as any)?.toString(); }
async function f5_8(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return typeof a[I]; }
async function f5_9(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return a[I] ? 1 : 0; }
async function f5_10(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return !a[I]; }
async function f5_11(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; if (a[I] === undefined) return 1; return 0; }
async function f5_12(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; const v = a[I]; return v === undefined; }
async function f5_13(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return a[I] || "z"; }
async function f5_14(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return String(a[I]); }
async function f5_15(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return -a[I]; }
async function f5_16(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return a[I] + 1; }
async function f5_17(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return a[I] < 1; }
async function f5_18(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return a[I] === a[I]; }
async function f5_19(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return Object.is(a[I], undefined); }
async function f5_20(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; switch (a[I]) { case undefined: return 1; default: return 0; } }
async function f5_21(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return Math.abs(a[I] as number); }
async function f5_22(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; return Math.max(a[I] as number, 1); }
async function f5_23(I: number, P: number[]): Promise<any> { const a = new Float64Array(3); await 0; let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }
async function f6_0(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return a.get(I) === undefined; }
async function f6_1(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return a.get(I) !== undefined; }
async function f6_2(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return a.get(I) == null; }
async function f6_3(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return a.get(I) != null; }
async function f6_4(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return a.get(I) === null; }
async function f6_5(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return undefined === a.get(I); }
async function f6_6(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return a.get(I) ?? "d"; }
async function f6_7(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return (a.get(I) as any)?.toString(); }
async function f6_8(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return typeof a.get(I); }
async function f6_9(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return a.get(I) ? 1 : 0; }
async function f6_10(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return !a.get(I); }
async function f6_11(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; if (a.get(I) === undefined) return 1; return 0; }
async function f6_12(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; const v = a.get(I); return v === undefined; }
async function f6_13(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return a.get(I) || "z"; }
async function f6_14(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return String(a.get(I)); }
async function f6_15(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return -a.get(I); }
async function f6_16(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return a.get(I) + 1; }
async function f6_17(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return a.get(I) < 1; }
async function f6_18(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return a.get(I) === a.get(I); }
async function f6_19(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return Object.is(a.get(I), undefined); }
async function f6_20(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; switch (a.get(I)) { case undefined: return 1; default: return 0; } }
async function f6_21(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return Math.abs(a.get(I) as number); }
async function f6_22(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; return Math.max(a.get(I) as number, 1); }
async function f6_23(I: number, P: number[]): Promise<any> { const a = new Map<number, number>([[1, 2]]); await 0; let n = 0; while (a.get(I) !== undefined) { if (++n > 2) break; } return n; }
async function f7_0(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return a.n === undefined; }
async function f7_1(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return a.n !== undefined; }
async function f7_2(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return a.n == null; }
async function f7_3(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return a.n != null; }
async function f7_4(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return a.n === null; }
async function f7_5(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return undefined === a.n; }
async function f7_6(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return a.n ?? "d"; }
async function f7_7(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return (a.n as any)?.toString(); }
async function f7_8(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return typeof a.n; }
async function f7_9(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return a.n ? 1 : 0; }
async function f7_10(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return !a.n; }
async function f7_11(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; if (a.n === undefined) return 1; return 0; }
async function f7_12(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; const v = a.n; return v === undefined; }
async function f7_13(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return a.n || "z"; }
async function f7_14(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return String(a.n); }
async function f7_15(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return -a.n; }
async function f7_16(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return a.n + 1; }
async function f7_17(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return a.n < 1; }
async function f7_18(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return a.n === a.n; }
async function f7_19(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return Object.is(a.n, undefined); }
async function f7_20(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; switch (a.n) { case undefined: return 1; default: return 0; } }
async function f7_21(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return Math.abs(a.n as number); }
async function f7_22(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; return Math.max(a.n as number, 1); }
async function f7_23(I: number, P: number[]): Promise<any> { const a = new Num(1); lose(a); await 0; let n = 0; while (a.n !== undefined) { if (++n > 2) break; } return n; }
async function f8_0(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return a[I] === undefined; }
async function f8_1(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return a[I] !== undefined; }
async function f8_2(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return a[I] == null; }
async function f8_3(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return a[I] != null; }
async function f8_4(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return a[I] === null; }
async function f8_5(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return undefined === a[I]; }
async function f8_6(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return a[I] ?? "d"; }
async function f8_7(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return (a[I] as any)?.toString(); }
async function f8_8(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return typeof a[I]; }
async function f8_9(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return a[I] ? 1 : 0; }
async function f8_10(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return !a[I]; }
async function f8_11(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; if (a[I] === undefined) return 1; return 0; }
async function f8_12(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; const v = a[I]; return v === undefined; }
async function f8_13(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return a[I] || "z"; }
async function f8_14(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return String(a[I]); }
async function f8_15(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return -a[I]; }
async function f8_16(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return a[I] + 1; }
async function f8_17(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return a[I] < 1; }
async function f8_18(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return a[I] === a[I]; }
async function f8_19(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return Object.is(a[I], undefined); }
async function f8_20(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; switch (a[I]) { case undefined: return 1; default: return 0; } }
async function f8_21(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return Math.abs(a[I] as number); }
async function f8_22(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; return Math.max(a[I] as number, 1); }
async function f8_23(I: number, P: number[]): Promise<any> { const a = "abc"; await 0; let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }
async function main() {
  const got: string[] = [];
  got.push(T(await f0_0(5, SRC)));
  got.push(T(await f0_1(5, SRC)));
  got.push(T(await f0_2(5, SRC)));
  got.push(T(await f0_3(5, SRC)));
  got.push(T(await f0_4(5, SRC)));
  got.push(T(await f0_5(5, SRC)));
  got.push(T(await f0_6(5, SRC)));
  got.push(T(await f0_7(5, SRC)));
  got.push(T(await f0_8(5, SRC)));
  got.push(T(await f0_9(5, SRC)));
  got.push(T(await f0_10(5, SRC)));
  got.push(T(await f0_11(5, SRC)));
  got.push(T(await f0_12(5, SRC)));
  got.push(T(await f0_13(5, SRC)));
  got.push(T(await f0_14(5, SRC)));
  got.push(T(await f0_15(5, SRC)));
  got.push(T(await f0_16(5, SRC)));
  got.push(T(await f0_17(5, SRC)));
  got.push(T(await f0_18(5, SRC)));
  got.push(T(await f0_19(5, SRC)));
  got.push(T(await f0_20(5, SRC)));
  got.push(T(await f0_21(5, SRC)));
  got.push(T(await f0_22(5, SRC)));
  got.push(T(await f0_23(5, SRC)));
  got.push(T(await f1_0(5, SRC)));
  got.push(T(await f1_1(5, SRC)));
  got.push(T(await f1_2(5, SRC)));
  got.push(T(await f1_3(5, SRC)));
  got.push(T(await f1_4(5, SRC)));
  got.push(T(await f1_5(5, SRC)));
  got.push(T(await f1_6(5, SRC)));
  got.push(T(await f1_7(5, SRC)));
  got.push(T(await f1_8(5, SRC)));
  got.push(T(await f1_9(5, SRC)));
  got.push(T(await f1_10(5, SRC)));
  got.push(T(await f1_11(5, SRC)));
  got.push(T(await f1_12(5, SRC)));
  got.push(T(await f1_13(5, SRC)));
  got.push(T(await f1_14(5, SRC)));
  got.push(T(await f1_15(5, SRC)));
  got.push(T(await f1_16(5, SRC)));
  got.push(T(await f1_17(5, SRC)));
  got.push(T(await f1_18(5, SRC)));
  got.push(T(await f1_19(5, SRC)));
  got.push(T(await f1_20(5, SRC)));
  got.push(T(await f1_21(5, SRC)));
  got.push(T(await f1_22(5, SRC)));
  got.push(T(await f1_23(5, SRC)));
  got.push(T(await f2_0(5, SRC)));
  got.push(T(await f2_1(5, SRC)));
  got.push(T(await f2_2(5, SRC)));
  got.push(T(await f2_3(5, SRC)));
  got.push(T(await f2_4(5, SRC)));
  got.push(T(await f2_5(5, SRC)));
  got.push(T(await f2_6(5, SRC)));
  got.push(T(await f2_7(5, SRC)));
  got.push(T(await f2_8(5, SRC)));
  got.push(T(await f2_9(5, SRC)));
  got.push(T(await f2_10(5, SRC)));
  got.push(T(await f2_11(5, SRC)));
  got.push(T(await f2_12(5, SRC)));
  got.push(T(await f2_13(5, SRC)));
  got.push(T(await f2_14(5, SRC)));
  got.push(T(await f2_15(5, SRC)));
  got.push(T(await f2_16(5, SRC)));
  got.push(T(await f2_17(5, SRC)));
  got.push(T(await f2_18(5, SRC)));
  got.push(T(await f2_19(5, SRC)));
  got.push(T(await f2_20(5, SRC)));
  got.push(T(await f2_21(5, SRC)));
  got.push(T(await f2_22(5, SRC)));
  got.push(T(await f2_23(5, SRC)));
  got.push(T(await f3_0(5, SRC)));
  got.push(T(await f3_1(5, SRC)));
  got.push(T(await f3_2(5, SRC)));
  got.push(T(await f3_3(5, SRC)));
  got.push(T(await f3_4(5, SRC)));
  got.push(T(await f3_5(5, SRC)));
  got.push(T(await f3_6(5, SRC)));
  got.push(T(await f3_7(5, SRC)));
  got.push(T(await f3_8(5, SRC)));
  got.push(T(await f3_9(5, SRC)));
  got.push(T(await f3_10(5, SRC)));
  got.push(T(await f3_11(5, SRC)));
  got.push(T(await f3_12(5, SRC)));
  got.push(T(await f3_13(5, SRC)));
  got.push(T(await f3_14(5, SRC)));
  got.push(T(await f3_15(5, SRC)));
  got.push(T(await f3_16(5, SRC)));
  got.push(T(await f3_17(5, SRC)));
  got.push(T(await f3_18(5, SRC)));
  got.push(T(await f3_19(5, SRC)));
  got.push(T(await f3_20(5, SRC)));
  got.push(T(await f3_21(5, SRC)));
  got.push(T(await f3_22(5, SRC)));
  got.push(T(await f3_23(5, SRC)));
  got.push(T(await f4_0(5, SRC)));
  got.push(T(await f4_1(5, SRC)));
  got.push(T(await f4_2(5, SRC)));
  got.push(T(await f4_3(5, SRC)));
  got.push(T(await f4_4(5, SRC)));
  got.push(T(await f4_5(5, SRC)));
  got.push(T(await f4_6(5, SRC)));
  got.push(T(await f4_7(5, SRC)));
  got.push(T(await f4_8(5, SRC)));
  got.push(T(await f4_9(5, SRC)));
  got.push(T(await f4_10(5, SRC)));
  got.push(T(await f4_11(5, SRC)));
  got.push(T(await f4_12(5, SRC)));
  got.push(T(await f4_13(5, SRC)));
  got.push(T(await f4_14(5, SRC)));
  got.push(T(await f4_15(5, SRC)));
  got.push(T(await f4_16(5, SRC)));
  got.push(T(await f4_17(5, SRC)));
  got.push(T(await f4_18(5, SRC)));
  got.push(T(await f4_19(5, SRC)));
  got.push(T(await f4_20(5, SRC)));
  got.push(T(await f4_21(5, SRC)));
  got.push(T(await f4_22(5, SRC)));
  got.push(T(await f4_23(5, SRC)));
  got.push(T(await f5_0(5, SRC)));
  got.push(T(await f5_1(5, SRC)));
  got.push(T(await f5_2(5, SRC)));
  got.push(T(await f5_3(5, SRC)));
  got.push(T(await f5_4(5, SRC)));
  got.push(T(await f5_5(5, SRC)));
  got.push(T(await f5_6(5, SRC)));
  got.push(T(await f5_7(5, SRC)));
  got.push(T(await f5_8(5, SRC)));
  got.push(T(await f5_9(5, SRC)));
  got.push(T(await f5_10(5, SRC)));
  got.push(T(await f5_11(5, SRC)));
  got.push(T(await f5_12(5, SRC)));
  got.push(T(await f5_13(5, SRC)));
  got.push(T(await f5_14(5, SRC)));
  got.push(T(await f5_15(5, SRC)));
  got.push(T(await f5_16(5, SRC)));
  got.push(T(await f5_17(5, SRC)));
  got.push(T(await f5_18(5, SRC)));
  got.push(T(await f5_19(5, SRC)));
  got.push(T(await f5_20(5, SRC)));
  got.push(T(await f5_21(5, SRC)));
  got.push(T(await f5_22(5, SRC)));
  got.push(T(await f5_23(5, SRC)));
  got.push(T(await f6_0(5, SRC)));
  got.push(T(await f6_1(5, SRC)));
  got.push(T(await f6_2(5, SRC)));
  got.push(T(await f6_3(5, SRC)));
  got.push(T(await f6_4(5, SRC)));
  got.push(T(await f6_5(5, SRC)));
  got.push(T(await f6_6(5, SRC)));
  got.push(T(await f6_7(5, SRC)));
  got.push(T(await f6_8(5, SRC)));
  got.push(T(await f6_9(5, SRC)));
  got.push(T(await f6_10(5, SRC)));
  got.push(T(await f6_11(5, SRC)));
  got.push(T(await f6_12(5, SRC)));
  got.push(T(await f6_13(5, SRC)));
  got.push(T(await f6_14(5, SRC)));
  got.push(T(await f6_15(5, SRC)));
  got.push(T(await f6_16(5, SRC)));
  got.push(T(await f6_17(5, SRC)));
  got.push(T(await f6_18(5, SRC)));
  got.push(T(await f6_19(5, SRC)));
  got.push(T(await f6_20(5, SRC)));
  got.push(T(await f6_21(5, SRC)));
  got.push(T(await f6_22(5, SRC)));
  got.push(T(await f6_23(5, SRC)));
  got.push(T(await f7_0(5, SRC)));
  got.push(T(await f7_1(5, SRC)));
  got.push(T(await f7_2(5, SRC)));
  got.push(T(await f7_3(5, SRC)));
  got.push(T(await f7_4(5, SRC)));
  got.push(T(await f7_5(5, SRC)));
  got.push(T(await f7_6(5, SRC)));
  got.push(T(await f7_7(5, SRC)));
  got.push(T(await f7_8(5, SRC)));
  got.push(T(await f7_9(5, SRC)));
  got.push(T(await f7_10(5, SRC)));
  got.push(T(await f7_11(5, SRC)));
  got.push(T(await f7_12(5, SRC)));
  got.push(T(await f7_13(5, SRC)));
  got.push(T(await f7_14(5, SRC)));
  got.push(T(await f7_15(5, SRC)));
  got.push(T(await f7_16(5, SRC)));
  got.push(T(await f7_17(5, SRC)));
  got.push(T(await f7_18(5, SRC)));
  got.push(T(await f7_19(5, SRC)));
  got.push(T(await f7_20(5, SRC)));
  got.push(T(await f7_21(5, SRC)));
  got.push(T(await f7_22(5, SRC)));
  got.push(T(await f7_23(5, SRC)));
  got.push(T(await f8_0(5, SRC)));
  got.push(T(await f8_1(5, SRC)));
  got.push(T(await f8_2(5, SRC)));
  got.push(T(await f8_3(5, SRC)));
  got.push(T(await f8_4(5, SRC)));
  got.push(T(await f8_5(5, SRC)));
  got.push(T(await f8_6(5, SRC)));
  got.push(T(await f8_7(5, SRC)));
  got.push(T(await f8_8(5, SRC)));
  got.push(T(await f8_9(5, SRC)));
  got.push(T(await f8_10(5, SRC)));
  got.push(T(await f8_11(5, SRC)));
  got.push(T(await f8_12(5, SRC)));
  got.push(T(await f8_13(5, SRC)));
  got.push(T(await f8_14(5, SRC)));
  got.push(T(await f8_15(5, SRC)));
  got.push(T(await f8_16(5, SRC)));
  got.push(T(await f8_17(5, SRC)));
  got.push(T(await f8_18(5, SRC)));
  got.push(T(await f8_19(5, SRC)));
  got.push(T(await f8_20(5, SRC)));
  got.push(T(await f8_21(5, SRC)));
  got.push(T(await f8_22(5, SRC)));
  got.push(T(await f8_23(5, SRC)));
  const want: string[] = ["boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0"];
  const out: string[] = [];
  for (let i = 0; i < 9; i++) { let m = 0; for (let j = 0; j < 24; j++) if (got[i * 24 + j] !== want[i * 24 + j]) m += 2 ** j; out.push(m.toString(16)); }
  console.log(out.join("."));
}
main();
