class Num { n: number; constructor(n: number) { this.n = n; } }
function lose(o: any) { o.n = undefined; }
const SRC: number[] = [1, 2];
function last(g: any): any { let r = g.next(); while (!r.done) r = g.next(); return r.value; }
async function alast(g: any): Promise<any> { let r = await g.next(); while (!r.done) r = await g.next(); return r.value; }
const T = (v: any): string => typeof v + ":" + String(v);
function f0_0(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return a[I] === undefined; }; return f(); }
function f0_1(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return a[I] !== undefined; }; return f(); }
function f0_2(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return a[I] == null; }; return f(); }
function f0_3(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return a[I] != null; }; return f(); }
function f0_4(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return a[I] === null; }; return f(); }
function f0_5(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return undefined === a[I]; }; return f(); }
function f0_6(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return a[I] ?? "d"; }; return f(); }
function f0_7(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return (a[I] as any)?.toString(); }; return f(); }
function f0_8(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return typeof a[I]; }; return f(); }
function f0_9(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return a[I] ? 1 : 0; }; return f(); }
function f0_10(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return !a[I]; }; return f(); }
function f0_11(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { if (a[I] === undefined) return 1; return 0; }; return f(); }
function f0_12(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { const v = a[I]; return v === undefined; }; return f(); }
function f0_13(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return a[I] || "z"; }; return f(); }
function f0_14(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return String(a[I]); }; return f(); }
function f0_15(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return -a[I]; }; return f(); }
function f0_16(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return a[I] + 1; }; return f(); }
function f0_17(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return a[I] < 1; }; return f(); }
function f0_18(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return a[I] === a[I]; }; return f(); }
function f0_19(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return Object.is(a[I], undefined); }; return f(); }
function f0_20(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { switch (a[I]) { case undefined: return 1; default: return 0; } }; return f(); }
function f0_21(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return Math.abs(a[I] as number); }; return f(); }
function f0_22(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { return Math.max(a[I] as number, 1); }; return f(); }
function f0_23(I: number, P: number[]): any { const a = [10, 20, 30]; const f = (): any => { let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }; return f(); }
function f1_0(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return a[I] === undefined; }; return f(); }
function f1_1(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return a[I] !== undefined; }; return f(); }
function f1_2(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return a[I] == null; }; return f(); }
function f1_3(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return a[I] != null; }; return f(); }
function f1_4(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return a[I] === null; }; return f(); }
function f1_5(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return undefined === a[I]; }; return f(); }
function f1_6(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return a[I] ?? "d"; }; return f(); }
function f1_7(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return (a[I] as any)?.toString(); }; return f(); }
function f1_8(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return typeof a[I]; }; return f(); }
function f1_9(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return a[I] ? 1 : 0; }; return f(); }
function f1_10(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return !a[I]; }; return f(); }
function f1_11(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { if (a[I] === undefined) return 1; return 0; }; return f(); }
function f1_12(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { const v = a[I]; return v === undefined; }; return f(); }
function f1_13(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return a[I] || "z"; }; return f(); }
function f1_14(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return String(a[I]); }; return f(); }
function f1_15(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return -a[I]; }; return f(); }
function f1_16(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return a[I] + 1; }; return f(); }
function f1_17(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return a[I] < 1; }; return f(); }
function f1_18(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return a[I] === a[I]; }; return f(); }
function f1_19(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return Object.is(a[I], undefined); }; return f(); }
function f1_20(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { switch (a[I]) { case undefined: return 1; default: return 0; } }; return f(); }
function f1_21(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return Math.abs(a[I] as number); }; return f(); }
function f1_22(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { return Math.max(a[I] as number, 1); }; return f(); }
function f1_23(I: number, P: number[]): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k + 0.5); const f = (): any => { let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }; return f(); }
function f2_0(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return a[I] === undefined; }; return f(); }
function f2_1(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return a[I] !== undefined; }; return f(); }
function f2_2(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return a[I] == null; }; return f(); }
function f2_3(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return a[I] != null; }; return f(); }
function f2_4(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return a[I] === null; }; return f(); }
function f2_5(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return undefined === a[I]; }; return f(); }
function f2_6(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return a[I] ?? "d"; }; return f(); }
function f2_7(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return (a[I] as any)?.toString(); }; return f(); }
function f2_8(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return typeof a[I]; }; return f(); }
function f2_9(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return a[I] ? 1 : 0; }; return f(); }
function f2_10(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return !a[I]; }; return f(); }
function f2_11(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { if (a[I] === undefined) return 1; return 0; }; return f(); }
function f2_12(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { const v = a[I]; return v === undefined; }; return f(); }
function f2_13(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return a[I] || "z"; }; return f(); }
function f2_14(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return String(a[I]); }; return f(); }
function f2_15(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return -a[I]; }; return f(); }
function f2_16(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return a[I] + 1; }; return f(); }
function f2_17(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return a[I] < 1; }; return f(); }
function f2_18(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return a[I] === a[I]; }; return f(); }
function f2_19(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return Object.is(a[I], undefined); }; return f(); }
function f2_20(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { switch (a[I]) { case undefined: return 1; default: return 0; } }; return f(); }
function f2_21(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return Math.abs(a[I] as number); }; return f(); }
function f2_22(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { return Math.max(a[I] as number, 1); }; return f(); }
function f2_23(I: number, P: number[]): any { const a = new Array<number>(9); a[0] = 1; const f = (): any => { let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }; return f(); }
function f3_0(I: number, P: number[]): any { const a = P; const f = (): any => { return a[I] === undefined; }; return f(); }
function f3_1(I: number, P: number[]): any { const a = P; const f = (): any => { return a[I] !== undefined; }; return f(); }
function f3_2(I: number, P: number[]): any { const a = P; const f = (): any => { return a[I] == null; }; return f(); }
function f3_3(I: number, P: number[]): any { const a = P; const f = (): any => { return a[I] != null; }; return f(); }
function f3_4(I: number, P: number[]): any { const a = P; const f = (): any => { return a[I] === null; }; return f(); }
function f3_5(I: number, P: number[]): any { const a = P; const f = (): any => { return undefined === a[I]; }; return f(); }
function f3_6(I: number, P: number[]): any { const a = P; const f = (): any => { return a[I] ?? "d"; }; return f(); }
function f3_7(I: number, P: number[]): any { const a = P; const f = (): any => { return (a[I] as any)?.toString(); }; return f(); }
function f3_8(I: number, P: number[]): any { const a = P; const f = (): any => { return typeof a[I]; }; return f(); }
function f3_9(I: number, P: number[]): any { const a = P; const f = (): any => { return a[I] ? 1 : 0; }; return f(); }
function f3_10(I: number, P: number[]): any { const a = P; const f = (): any => { return !a[I]; }; return f(); }
function f3_11(I: number, P: number[]): any { const a = P; const f = (): any => { if (a[I] === undefined) return 1; return 0; }; return f(); }
function f3_12(I: number, P: number[]): any { const a = P; const f = (): any => { const v = a[I]; return v === undefined; }; return f(); }
function f3_13(I: number, P: number[]): any { const a = P; const f = (): any => { return a[I] || "z"; }; return f(); }
function f3_14(I: number, P: number[]): any { const a = P; const f = (): any => { return String(a[I]); }; return f(); }
function f3_15(I: number, P: number[]): any { const a = P; const f = (): any => { return -a[I]; }; return f(); }
function f3_16(I: number, P: number[]): any { const a = P; const f = (): any => { return a[I] + 1; }; return f(); }
function f3_17(I: number, P: number[]): any { const a = P; const f = (): any => { return a[I] < 1; }; return f(); }
function f3_18(I: number, P: number[]): any { const a = P; const f = (): any => { return a[I] === a[I]; }; return f(); }
function f3_19(I: number, P: number[]): any { const a = P; const f = (): any => { return Object.is(a[I], undefined); }; return f(); }
function f3_20(I: number, P: number[]): any { const a = P; const f = (): any => { switch (a[I]) { case undefined: return 1; default: return 0; } }; return f(); }
function f3_21(I: number, P: number[]): any { const a = P; const f = (): any => { return Math.abs(a[I] as number); }; return f(); }
function f3_22(I: number, P: number[]): any { const a = P; const f = (): any => { return Math.max(a[I] as number, 1); }; return f(); }
function f3_23(I: number, P: number[]): any { const a = P; const f = (): any => { let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }; return f(); }
function f4_0(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return a[I] === undefined; }; return f(); }
function f4_1(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return a[I] !== undefined; }; return f(); }
function f4_2(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return a[I] == null; }; return f(); }
function f4_3(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return a[I] != null; }; return f(); }
function f4_4(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return a[I] === null; }; return f(); }
function f4_5(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return undefined === a[I]; }; return f(); }
function f4_6(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return a[I] ?? "d"; }; return f(); }
function f4_7(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return (a[I] as any)?.toString(); }; return f(); }
function f4_8(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return typeof a[I]; }; return f(); }
function f4_9(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return a[I] ? 1 : 0; }; return f(); }
function f4_10(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return !a[I]; }; return f(); }
function f4_11(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { if (a[I] === undefined) return 1; return 0; }; return f(); }
function f4_12(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { const v = a[I]; return v === undefined; }; return f(); }
function f4_13(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return a[I] || "z"; }; return f(); }
function f4_14(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return String(a[I]); }; return f(); }
function f4_15(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return -a[I]; }; return f(); }
function f4_16(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return a[I] + 1; }; return f(); }
function f4_17(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return a[I] < 1; }; return f(); }
function f4_18(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return a[I] === a[I]; }; return f(); }
function f4_19(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return Object.is(a[I], undefined); }; return f(); }
function f4_20(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { switch (a[I]) { case undefined: return 1; default: return 0; } }; return f(); }
function f4_21(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return Math.abs(a[I] as number); }; return f(); }
function f4_22(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { return Math.max(a[I] as number, 1); }; return f(); }
function f4_23(I: number, P: number[]): any { const a = new Uint8Array(3); const f = (): any => { let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }; return f(); }
function f5_0(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return a[I] === undefined; }; return f(); }
function f5_1(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return a[I] !== undefined; }; return f(); }
function f5_2(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return a[I] == null; }; return f(); }
function f5_3(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return a[I] != null; }; return f(); }
function f5_4(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return a[I] === null; }; return f(); }
function f5_5(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return undefined === a[I]; }; return f(); }
function f5_6(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return a[I] ?? "d"; }; return f(); }
function f5_7(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return (a[I] as any)?.toString(); }; return f(); }
function f5_8(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return typeof a[I]; }; return f(); }
function f5_9(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return a[I] ? 1 : 0; }; return f(); }
function f5_10(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return !a[I]; }; return f(); }
function f5_11(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { if (a[I] === undefined) return 1; return 0; }; return f(); }
function f5_12(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { const v = a[I]; return v === undefined; }; return f(); }
function f5_13(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return a[I] || "z"; }; return f(); }
function f5_14(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return String(a[I]); }; return f(); }
function f5_15(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return -a[I]; }; return f(); }
function f5_16(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return a[I] + 1; }; return f(); }
function f5_17(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return a[I] < 1; }; return f(); }
function f5_18(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return a[I] === a[I]; }; return f(); }
function f5_19(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return Object.is(a[I], undefined); }; return f(); }
function f5_20(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { switch (a[I]) { case undefined: return 1; default: return 0; } }; return f(); }
function f5_21(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return Math.abs(a[I] as number); }; return f(); }
function f5_22(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { return Math.max(a[I] as number, 1); }; return f(); }
function f5_23(I: number, P: number[]): any { const a = new Float64Array(3); const f = (): any => { let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }; return f(); }
function f6_0(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return a.get(I) === undefined; }; return f(); }
function f6_1(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return a.get(I) !== undefined; }; return f(); }
function f6_2(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return a.get(I) == null; }; return f(); }
function f6_3(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return a.get(I) != null; }; return f(); }
function f6_4(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return a.get(I) === null; }; return f(); }
function f6_5(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return undefined === a.get(I); }; return f(); }
function f6_6(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return a.get(I) ?? "d"; }; return f(); }
function f6_7(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return (a.get(I) as any)?.toString(); }; return f(); }
function f6_8(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return typeof a.get(I); }; return f(); }
function f6_9(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return a.get(I) ? 1 : 0; }; return f(); }
function f6_10(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return !a.get(I); }; return f(); }
function f6_11(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { if (a.get(I) === undefined) return 1; return 0; }; return f(); }
function f6_12(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { const v = a.get(I); return v === undefined; }; return f(); }
function f6_13(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return a.get(I) || "z"; }; return f(); }
function f6_14(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return String(a.get(I)); }; return f(); }
function f6_15(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return -a.get(I); }; return f(); }
function f6_16(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return a.get(I) + 1; }; return f(); }
function f6_17(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return a.get(I) < 1; }; return f(); }
function f6_18(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return a.get(I) === a.get(I); }; return f(); }
function f6_19(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return Object.is(a.get(I), undefined); }; return f(); }
function f6_20(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { switch (a.get(I)) { case undefined: return 1; default: return 0; } }; return f(); }
function f6_21(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return Math.abs(a.get(I) as number); }; return f(); }
function f6_22(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { return Math.max(a.get(I) as number, 1); }; return f(); }
function f6_23(I: number, P: number[]): any { const a = new Map<number, number>([[1, 2]]); const f = (): any => { let n = 0; while (a.get(I) !== undefined) { if (++n > 2) break; } return n; }; return f(); }
function f7_0(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return a.n === undefined; }; return f(); }
function f7_1(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return a.n !== undefined; }; return f(); }
function f7_2(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return a.n == null; }; return f(); }
function f7_3(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return a.n != null; }; return f(); }
function f7_4(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return a.n === null; }; return f(); }
function f7_5(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return undefined === a.n; }; return f(); }
function f7_6(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return a.n ?? "d"; }; return f(); }
function f7_7(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return (a.n as any)?.toString(); }; return f(); }
function f7_8(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return typeof a.n; }; return f(); }
function f7_9(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return a.n ? 1 : 0; }; return f(); }
function f7_10(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return !a.n; }; return f(); }
function f7_11(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { if (a.n === undefined) return 1; return 0; }; return f(); }
function f7_12(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { const v = a.n; return v === undefined; }; return f(); }
function f7_13(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return a.n || "z"; }; return f(); }
function f7_14(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return String(a.n); }; return f(); }
function f7_15(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return -a.n; }; return f(); }
function f7_16(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return a.n + 1; }; return f(); }
function f7_17(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return a.n < 1; }; return f(); }
function f7_18(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return a.n === a.n; }; return f(); }
function f7_19(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return Object.is(a.n, undefined); }; return f(); }
function f7_20(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { switch (a.n) { case undefined: return 1; default: return 0; } }; return f(); }
function f7_21(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return Math.abs(a.n as number); }; return f(); }
function f7_22(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { return Math.max(a.n as number, 1); }; return f(); }
function f7_23(I: number, P: number[]): any { const a = new Num(1); lose(a); const f = (): any => { let n = 0; while (a.n !== undefined) { if (++n > 2) break; } return n; }; return f(); }
function f8_0(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return a[I] === undefined; }; return f(); }
function f8_1(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return a[I] !== undefined; }; return f(); }
function f8_2(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return a[I] == null; }; return f(); }
function f8_3(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return a[I] != null; }; return f(); }
function f8_4(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return a[I] === null; }; return f(); }
function f8_5(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return undefined === a[I]; }; return f(); }
function f8_6(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return a[I] ?? "d"; }; return f(); }
function f8_7(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return (a[I] as any)?.toString(); }; return f(); }
function f8_8(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return typeof a[I]; }; return f(); }
function f8_9(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return a[I] ? 1 : 0; }; return f(); }
function f8_10(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return !a[I]; }; return f(); }
function f8_11(I: number, P: number[]): any { const a = "abc"; const f = (): any => { if (a[I] === undefined) return 1; return 0; }; return f(); }
function f8_12(I: number, P: number[]): any { const a = "abc"; const f = (): any => { const v = a[I]; return v === undefined; }; return f(); }
function f8_13(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return a[I] || "z"; }; return f(); }
function f8_14(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return String(a[I]); }; return f(); }
function f8_15(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return -a[I]; }; return f(); }
function f8_16(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return a[I] + 1; }; return f(); }
function f8_17(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return a[I] < 1; }; return f(); }
function f8_18(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return a[I] === a[I]; }; return f(); }
function f8_19(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return Object.is(a[I], undefined); }; return f(); }
function f8_20(I: number, P: number[]): any { const a = "abc"; const f = (): any => { switch (a[I]) { case undefined: return 1; default: return 0; } }; return f(); }
function f8_21(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return Math.abs(a[I] as number); }; return f(); }
function f8_22(I: number, P: number[]): any { const a = "abc"; const f = (): any => { return Math.max(a[I] as number, 1); }; return f(); }
function f8_23(I: number, P: number[]): any { const a = "abc"; const f = (): any => { let n = 0; while (a[I] !== undefined) { if (++n > 2) break; } return n; }; return f(); }
async function main() {
  const got: string[] = [];
  got.push(T(f0_0(5, SRC)));
  got.push(T(f0_1(5, SRC)));
  got.push(T(f0_2(5, SRC)));
  got.push(T(f0_3(5, SRC)));
  got.push(T(f0_4(5, SRC)));
  got.push(T(f0_5(5, SRC)));
  got.push(T(f0_6(5, SRC)));
  got.push(T(f0_7(5, SRC)));
  got.push(T(f0_8(5, SRC)));
  got.push(T(f0_9(5, SRC)));
  got.push(T(f0_10(5, SRC)));
  got.push(T(f0_11(5, SRC)));
  got.push(T(f0_12(5, SRC)));
  got.push(T(f0_13(5, SRC)));
  got.push(T(f0_14(5, SRC)));
  got.push(T(f0_15(5, SRC)));
  got.push(T(f0_16(5, SRC)));
  got.push(T(f0_17(5, SRC)));
  got.push(T(f0_18(5, SRC)));
  got.push(T(f0_19(5, SRC)));
  got.push(T(f0_20(5, SRC)));
  got.push(T(f0_21(5, SRC)));
  got.push(T(f0_22(5, SRC)));
  got.push(T(f0_23(5, SRC)));
  got.push(T(f1_0(5, SRC)));
  got.push(T(f1_1(5, SRC)));
  got.push(T(f1_2(5, SRC)));
  got.push(T(f1_3(5, SRC)));
  got.push(T(f1_4(5, SRC)));
  got.push(T(f1_5(5, SRC)));
  got.push(T(f1_6(5, SRC)));
  got.push(T(f1_7(5, SRC)));
  got.push(T(f1_8(5, SRC)));
  got.push(T(f1_9(5, SRC)));
  got.push(T(f1_10(5, SRC)));
  got.push(T(f1_11(5, SRC)));
  got.push(T(f1_12(5, SRC)));
  got.push(T(f1_13(5, SRC)));
  got.push(T(f1_14(5, SRC)));
  got.push(T(f1_15(5, SRC)));
  got.push(T(f1_16(5, SRC)));
  got.push(T(f1_17(5, SRC)));
  got.push(T(f1_18(5, SRC)));
  got.push(T(f1_19(5, SRC)));
  got.push(T(f1_20(5, SRC)));
  got.push(T(f1_21(5, SRC)));
  got.push(T(f1_22(5, SRC)));
  got.push(T(f1_23(5, SRC)));
  got.push(T(f2_0(5, SRC)));
  got.push(T(f2_1(5, SRC)));
  got.push(T(f2_2(5, SRC)));
  got.push(T(f2_3(5, SRC)));
  got.push(T(f2_4(5, SRC)));
  got.push(T(f2_5(5, SRC)));
  got.push(T(f2_6(5, SRC)));
  got.push(T(f2_7(5, SRC)));
  got.push(T(f2_8(5, SRC)));
  got.push(T(f2_9(5, SRC)));
  got.push(T(f2_10(5, SRC)));
  got.push(T(f2_11(5, SRC)));
  got.push(T(f2_12(5, SRC)));
  got.push(T(f2_13(5, SRC)));
  got.push(T(f2_14(5, SRC)));
  got.push(T(f2_15(5, SRC)));
  got.push(T(f2_16(5, SRC)));
  got.push(T(f2_17(5, SRC)));
  got.push(T(f2_18(5, SRC)));
  got.push(T(f2_19(5, SRC)));
  got.push(T(f2_20(5, SRC)));
  got.push(T(f2_21(5, SRC)));
  got.push(T(f2_22(5, SRC)));
  got.push(T(f2_23(5, SRC)));
  got.push(T(f3_0(5, SRC)));
  got.push(T(f3_1(5, SRC)));
  got.push(T(f3_2(5, SRC)));
  got.push(T(f3_3(5, SRC)));
  got.push(T(f3_4(5, SRC)));
  got.push(T(f3_5(5, SRC)));
  got.push(T(f3_6(5, SRC)));
  got.push(T(f3_7(5, SRC)));
  got.push(T(f3_8(5, SRC)));
  got.push(T(f3_9(5, SRC)));
  got.push(T(f3_10(5, SRC)));
  got.push(T(f3_11(5, SRC)));
  got.push(T(f3_12(5, SRC)));
  got.push(T(f3_13(5, SRC)));
  got.push(T(f3_14(5, SRC)));
  got.push(T(f3_15(5, SRC)));
  got.push(T(f3_16(5, SRC)));
  got.push(T(f3_17(5, SRC)));
  got.push(T(f3_18(5, SRC)));
  got.push(T(f3_19(5, SRC)));
  got.push(T(f3_20(5, SRC)));
  got.push(T(f3_21(5, SRC)));
  got.push(T(f3_22(5, SRC)));
  got.push(T(f3_23(5, SRC)));
  got.push(T(f4_0(5, SRC)));
  got.push(T(f4_1(5, SRC)));
  got.push(T(f4_2(5, SRC)));
  got.push(T(f4_3(5, SRC)));
  got.push(T(f4_4(5, SRC)));
  got.push(T(f4_5(5, SRC)));
  got.push(T(f4_6(5, SRC)));
  got.push(T(f4_7(5, SRC)));
  got.push(T(f4_8(5, SRC)));
  got.push(T(f4_9(5, SRC)));
  got.push(T(f4_10(5, SRC)));
  got.push(T(f4_11(5, SRC)));
  got.push(T(f4_12(5, SRC)));
  got.push(T(f4_13(5, SRC)));
  got.push(T(f4_14(5, SRC)));
  got.push(T(f4_15(5, SRC)));
  got.push(T(f4_16(5, SRC)));
  got.push(T(f4_17(5, SRC)));
  got.push(T(f4_18(5, SRC)));
  got.push(T(f4_19(5, SRC)));
  got.push(T(f4_20(5, SRC)));
  got.push(T(f4_21(5, SRC)));
  got.push(T(f4_22(5, SRC)));
  got.push(T(f4_23(5, SRC)));
  got.push(T(f5_0(5, SRC)));
  got.push(T(f5_1(5, SRC)));
  got.push(T(f5_2(5, SRC)));
  got.push(T(f5_3(5, SRC)));
  got.push(T(f5_4(5, SRC)));
  got.push(T(f5_5(5, SRC)));
  got.push(T(f5_6(5, SRC)));
  got.push(T(f5_7(5, SRC)));
  got.push(T(f5_8(5, SRC)));
  got.push(T(f5_9(5, SRC)));
  got.push(T(f5_10(5, SRC)));
  got.push(T(f5_11(5, SRC)));
  got.push(T(f5_12(5, SRC)));
  got.push(T(f5_13(5, SRC)));
  got.push(T(f5_14(5, SRC)));
  got.push(T(f5_15(5, SRC)));
  got.push(T(f5_16(5, SRC)));
  got.push(T(f5_17(5, SRC)));
  got.push(T(f5_18(5, SRC)));
  got.push(T(f5_19(5, SRC)));
  got.push(T(f5_20(5, SRC)));
  got.push(T(f5_21(5, SRC)));
  got.push(T(f5_22(5, SRC)));
  got.push(T(f5_23(5, SRC)));
  got.push(T(f6_0(5, SRC)));
  got.push(T(f6_1(5, SRC)));
  got.push(T(f6_2(5, SRC)));
  got.push(T(f6_3(5, SRC)));
  got.push(T(f6_4(5, SRC)));
  got.push(T(f6_5(5, SRC)));
  got.push(T(f6_6(5, SRC)));
  got.push(T(f6_7(5, SRC)));
  got.push(T(f6_8(5, SRC)));
  got.push(T(f6_9(5, SRC)));
  got.push(T(f6_10(5, SRC)));
  got.push(T(f6_11(5, SRC)));
  got.push(T(f6_12(5, SRC)));
  got.push(T(f6_13(5, SRC)));
  got.push(T(f6_14(5, SRC)));
  got.push(T(f6_15(5, SRC)));
  got.push(T(f6_16(5, SRC)));
  got.push(T(f6_17(5, SRC)));
  got.push(T(f6_18(5, SRC)));
  got.push(T(f6_19(5, SRC)));
  got.push(T(f6_20(5, SRC)));
  got.push(T(f6_21(5, SRC)));
  got.push(T(f6_22(5, SRC)));
  got.push(T(f6_23(5, SRC)));
  got.push(T(f7_0(5, SRC)));
  got.push(T(f7_1(5, SRC)));
  got.push(T(f7_2(5, SRC)));
  got.push(T(f7_3(5, SRC)));
  got.push(T(f7_4(5, SRC)));
  got.push(T(f7_5(5, SRC)));
  got.push(T(f7_6(5, SRC)));
  got.push(T(f7_7(5, SRC)));
  got.push(T(f7_8(5, SRC)));
  got.push(T(f7_9(5, SRC)));
  got.push(T(f7_10(5, SRC)));
  got.push(T(f7_11(5, SRC)));
  got.push(T(f7_12(5, SRC)));
  got.push(T(f7_13(5, SRC)));
  got.push(T(f7_14(5, SRC)));
  got.push(T(f7_15(5, SRC)));
  got.push(T(f7_16(5, SRC)));
  got.push(T(f7_17(5, SRC)));
  got.push(T(f7_18(5, SRC)));
  got.push(T(f7_19(5, SRC)));
  got.push(T(f7_20(5, SRC)));
  got.push(T(f7_21(5, SRC)));
  got.push(T(f7_22(5, SRC)));
  got.push(T(f7_23(5, SRC)));
  got.push(T(f8_0(5, SRC)));
  got.push(T(f8_1(5, SRC)));
  got.push(T(f8_2(5, SRC)));
  got.push(T(f8_3(5, SRC)));
  got.push(T(f8_4(5, SRC)));
  got.push(T(f8_5(5, SRC)));
  got.push(T(f8_6(5, SRC)));
  got.push(T(f8_7(5, SRC)));
  got.push(T(f8_8(5, SRC)));
  got.push(T(f8_9(5, SRC)));
  got.push(T(f8_10(5, SRC)));
  got.push(T(f8_11(5, SRC)));
  got.push(T(f8_12(5, SRC)));
  got.push(T(f8_13(5, SRC)));
  got.push(T(f8_14(5, SRC)));
  got.push(T(f8_15(5, SRC)));
  got.push(T(f8_16(5, SRC)));
  got.push(T(f8_17(5, SRC)));
  got.push(T(f8_18(5, SRC)));
  got.push(T(f8_19(5, SRC)));
  got.push(T(f8_20(5, SRC)));
  got.push(T(f8_21(5, SRC)));
  got.push(T(f8_22(5, SRC)));
  got.push(T(f8_23(5, SRC)));
  const want: string[] = ["boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0", "boolean:true", "boolean:false", "boolean:true", "boolean:false", "boolean:false", "boolean:true", "string:d", "undefined:undefined", "string:undefined", "number:0", "boolean:true", "number:1", "boolean:true", "string:z", "string:undefined", "number:NaN", "number:NaN", "boolean:false", "boolean:true", "boolean:true", "number:1", "number:NaN", "number:NaN", "number:0"];
  const out: string[] = [];
  for (let i = 0; i < 9; i++) { let m = 0; for (let j = 0; j < 24; j++) if (got[i * 24 + j] !== want[i * 24 + j]) m += 2 ** j; out.push(m.toString(16)); }
  console.log(out.join("."));
}
main();
