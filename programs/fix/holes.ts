function last(g: any): any { let r = g.next(); while (!r.done) r = g.next(); return r.value; }
async function alast(g: any): Promise<any> { let r = await g.next(); while (!r.done) r = await g.next(); return r.value; }
const T = (v: any): string => typeof v + ":" + String(v);
function sync_new_0(): any { const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
function sync_new_1(): any { const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
function sync_new_2(): any { const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
function sync_new_3(): any { const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
function sync_new_4(): any { const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
function sync_new_5(): any { const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
function sync_new_6(): any { const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
function sync_new_7(): any { const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
function sync_new_8(): any { const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
function sync_new_9(): any { const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
function sync_new_10(): any { const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
function sync_new_11(): any { const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
function sync_elision_0(): any { const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
function sync_elision_1(): any { const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
function sync_elision_2(): any { const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
function sync_elision_3(): any { const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
function sync_elision_4(): any { const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
function sync_elision_5(): any { const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
function sync_elision_6(): any { const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
function sync_elision_7(): any { const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
function sync_elision_8(): any { const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
function sync_elision_9(): any { const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
function sync_elision_10(): any { const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
function sync_elision_11(): any { const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
function sync_delete_0(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
function sync_delete_1(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
function sync_delete_2(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
function sync_delete_3(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
function sync_delete_4(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
function sync_delete_5(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
function sync_delete_6(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
function sync_delete_7(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
function sync_delete_8(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
function sync_delete_9(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
function sync_delete_10(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
function sync_delete_11(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
function sync_gap_0(): any { const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
function sync_gap_1(): any { const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
function sync_gap_2(): any { const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
function sync_gap_3(): any { const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
function sync_gap_4(): any { const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
function sync_gap_5(): any { const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
function sync_gap_6(): any { const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
function sync_gap_7(): any { const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
function sync_gap_8(): any { const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
function sync_gap_9(): any { const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
function sync_gap_10(): any { const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
function sync_gap_11(): any { const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
function sync_length_0(): any { const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
function sync_length_1(): any { const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
function sync_length_2(): any { const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
function sync_length_3(): any { const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
function sync_length_4(): any { const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
function sync_length_5(): any { const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
function sync_length_6(): any { const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
function sync_length_7(): any { const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
function sync_length_8(): any { const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
function sync_length_9(): any { const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
function sync_length_10(): any { const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
function sync_length_11(): any { const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
async function async_new_0(): Promise<any> { await 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
async function async_new_1(): Promise<any> { await 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
async function async_new_2(): Promise<any> { await 0; const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
async function async_new_3(): Promise<any> { await 0; const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
async function async_new_4(): Promise<any> { await 0; const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
async function async_new_5(): Promise<any> { await 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
async function async_new_6(): Promise<any> { await 0; const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
async function async_new_7(): Promise<any> { await 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
async function async_new_8(): Promise<any> { await 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
async function async_new_9(): Promise<any> { await 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
async function async_new_10(): Promise<any> { await 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
async function async_new_11(): Promise<any> { await 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
async function async_elision_0(): Promise<any> { await 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
async function async_elision_1(): Promise<any> { await 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
async function async_elision_2(): Promise<any> { await 0; const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
async function async_elision_3(): Promise<any> { await 0; const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
async function async_elision_4(): Promise<any> { await 0; const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
async function async_elision_5(): Promise<any> { await 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
async function async_elision_6(): Promise<any> { await 0; const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
async function async_elision_7(): Promise<any> { await 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
async function async_elision_8(): Promise<any> { await 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
async function async_elision_9(): Promise<any> { await 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
async function async_elision_10(): Promise<any> { await 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
async function async_elision_11(): Promise<any> { await 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
async function async_delete_0(): Promise<any> { await 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
async function async_delete_1(): Promise<any> { await 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
async function async_delete_2(): Promise<any> { await 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
async function async_delete_3(): Promise<any> { await 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
async function async_delete_4(): Promise<any> { await 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
async function async_delete_5(): Promise<any> { await 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
async function async_delete_6(): Promise<any> { await 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
async function async_delete_7(): Promise<any> { await 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
async function async_delete_8(): Promise<any> { await 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
async function async_delete_9(): Promise<any> { await 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
async function async_delete_10(): Promise<any> { await 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
async function async_delete_11(): Promise<any> { await 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
async function async_gap_0(): Promise<any> { await 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
async function async_gap_1(): Promise<any> { await 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
async function async_gap_2(): Promise<any> { await 0; const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
async function async_gap_3(): Promise<any> { await 0; const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
async function async_gap_4(): Promise<any> { await 0; const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
async function async_gap_5(): Promise<any> { await 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
async function async_gap_6(): Promise<any> { await 0; const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
async function async_gap_7(): Promise<any> { await 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
async function async_gap_8(): Promise<any> { await 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
async function async_gap_9(): Promise<any> { await 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
async function async_gap_10(): Promise<any> { await 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
async function async_gap_11(): Promise<any> { await 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
async function async_length_0(): Promise<any> { await 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
async function async_length_1(): Promise<any> { await 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
async function async_length_2(): Promise<any> { await 0; const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
async function async_length_3(): Promise<any> { await 0; const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
async function async_length_4(): Promise<any> { await 0; const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
async function async_length_5(): Promise<any> { await 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
async function async_length_6(): Promise<any> { await 0; const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
async function async_length_7(): Promise<any> { await 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
async function async_length_8(): Promise<any> { await 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
async function async_length_9(): Promise<any> { await 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
async function async_length_10(): Promise<any> { await 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
async function async_length_11(): Promise<any> { await 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
function* gen_new_0(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
function* gen_new_1(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
function* gen_new_2(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
function* gen_new_3(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
function* gen_new_4(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
function* gen_new_5(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
function* gen_new_6(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
function* gen_new_7(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
function* gen_new_8(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
function* gen_new_9(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
function* gen_new_10(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
function* gen_new_11(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
function* gen_elision_0(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
function* gen_elision_1(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
function* gen_elision_2(): any { yield 0; const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
function* gen_elision_3(): any { yield 0; const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
function* gen_elision_4(): any { yield 0; const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
function* gen_elision_5(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
function* gen_elision_6(): any { yield 0; const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
function* gen_elision_7(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
function* gen_elision_8(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
function* gen_elision_9(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
function* gen_elision_10(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
function* gen_elision_11(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
function* gen_delete_0(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
function* gen_delete_1(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
function* gen_delete_2(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
function* gen_delete_3(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
function* gen_delete_4(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
function* gen_delete_5(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
function* gen_delete_6(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
function* gen_delete_7(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
function* gen_delete_8(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
function* gen_delete_9(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
function* gen_delete_10(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
function* gen_delete_11(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
function* gen_gap_0(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
function* gen_gap_1(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
function* gen_gap_2(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
function* gen_gap_3(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
function* gen_gap_4(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
function* gen_gap_5(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
function* gen_gap_6(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
function* gen_gap_7(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
function* gen_gap_8(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
function* gen_gap_9(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
function* gen_gap_10(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
function* gen_gap_11(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
function* gen_length_0(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
function* gen_length_1(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
function* gen_length_2(): any { yield 0; const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
function* gen_length_3(): any { yield 0; const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
function* gen_length_4(): any { yield 0; const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
function* gen_length_5(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
function* gen_length_6(): any { yield 0; const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
function* gen_length_7(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
function* gen_length_8(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
function* gen_length_9(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
function* gen_length_10(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
function* gen_length_11(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
async function* agen_new_0(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
async function* agen_new_1(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
async function* agen_new_2(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
async function* agen_new_3(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
async function* agen_new_4(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
async function* agen_new_5(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
async function* agen_new_6(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
async function* agen_new_7(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
async function* agen_new_8(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
async function* agen_new_9(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
async function* agen_new_10(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
async function* agen_new_11(): any { yield 0; const a = new Array<number>(4); a[1] = 5; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
async function* agen_elision_0(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
async function* agen_elision_1(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
async function* agen_elision_2(): any { yield 0; const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
async function* agen_elision_3(): any { yield 0; const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
async function* agen_elision_4(): any { yield 0; const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
async function* agen_elision_5(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
async function* agen_elision_6(): any { yield 0; const a = [1, , 3, 4] as number[]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
async function* agen_elision_7(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
async function* agen_elision_8(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
async function* agen_elision_9(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
async function* agen_elision_10(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
async function* agen_elision_11(): any { yield 0; const a = [1, , 3, 4] as number[]; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
async function* agen_delete_0(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
async function* agen_delete_1(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
async function* agen_delete_2(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
async function* agen_delete_3(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
async function* agen_delete_4(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
async function* agen_delete_5(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
async function* agen_delete_6(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
async function* agen_delete_7(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
async function* agen_delete_8(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
async function* agen_delete_9(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
async function* agen_delete_10(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
async function* agen_delete_11(): any { yield 0; const a = [1, 2, 3, 4]; delete (a as any)[1]; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
async function* agen_gap_0(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
async function* agen_gap_1(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
async function* agen_gap_2(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
async function* agen_gap_3(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
async function* agen_gap_4(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
async function* agen_gap_5(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
async function* agen_gap_6(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
async function* agen_gap_7(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
async function* agen_gap_8(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
async function* agen_gap_9(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
async function* agen_gap_10(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
async function* agen_gap_11(): any { yield 0; const a: number[] = []; a.push(1); a[3] = 4; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
async function* agen_length_0(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }
async function* agen_length_1(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }
async function* agen_length_2(): any { yield 0; const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }
async function* agen_length_3(): any { yield 0; const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }
async function* agen_length_4(): any { yield 0; const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }
async function* agen_length_5(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }
async function* agen_length_6(): any { yield 0; const a = [1, 2]; a.length = 4; let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }
async function* agen_length_7(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }
async function* agen_length_8(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }
async function* agen_length_9(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }
async function* agen_length_10(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }
async function* agen_length_11(): any { yield 0; const a = [1, 2]; a.length = 4; let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }
function closure_new_0(): any { const a = new Array<number>(4); a[1] = 5; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }; return f(); }
function closure_new_1(): any { const a = new Array<number>(4); a[1] = 5; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }; return f(); }
function closure_new_2(): any { const a = new Array<number>(4); a[1] = 5; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }; return f(); }
function closure_new_3(): any { const a = new Array<number>(4); a[1] = 5; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }; return f(); }
function closure_new_4(): any { const a = new Array<number>(4); a[1] = 5; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }; return f(); }
function closure_new_5(): any { const a = new Array<number>(4); a[1] = 5; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }; return f(); }
function closure_new_6(): any { const a = new Array<number>(4); a[1] = 5; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }; return f(); }
function closure_new_7(): any { const a = new Array<number>(4); a[1] = 5; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }; return f(); }
function closure_new_8(): any { const a = new Array<number>(4); a[1] = 5; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }; return f(); }
function closure_new_9(): any { const a = new Array<number>(4); a[1] = 5; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }; return f(); }
function closure_new_10(): any { const a = new Array<number>(4); a[1] = 5; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }; return f(); }
function closure_new_11(): any { const a = new Array<number>(4); a[1] = 5; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }; return f(); }
function closure_elision_0(): any { const a = [1, , 3, 4] as number[]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }; return f(); }
function closure_elision_1(): any { const a = [1, , 3, 4] as number[]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }; return f(); }
function closure_elision_2(): any { const a = [1, , 3, 4] as number[]; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }; return f(); }
function closure_elision_3(): any { const a = [1, , 3, 4] as number[]; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }; return f(); }
function closure_elision_4(): any { const a = [1, , 3, 4] as number[]; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }; return f(); }
function closure_elision_5(): any { const a = [1, , 3, 4] as number[]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }; return f(); }
function closure_elision_6(): any { const a = [1, , 3, 4] as number[]; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }; return f(); }
function closure_elision_7(): any { const a = [1, , 3, 4] as number[]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }; return f(); }
function closure_elision_8(): any { const a = [1, , 3, 4] as number[]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }; return f(); }
function closure_elision_9(): any { const a = [1, , 3, 4] as number[]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }; return f(); }
function closure_elision_10(): any { const a = [1, , 3, 4] as number[]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }; return f(); }
function closure_elision_11(): any { const a = [1, , 3, 4] as number[]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }; return f(); }
function closure_delete_0(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }; return f(); }
function closure_delete_1(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }; return f(); }
function closure_delete_2(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }; return f(); }
function closure_delete_3(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }; return f(); }
function closure_delete_4(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }; return f(); }
function closure_delete_5(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }; return f(); }
function closure_delete_6(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }; return f(); }
function closure_delete_7(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }; return f(); }
function closure_delete_8(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }; return f(); }
function closure_delete_9(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }; return f(); }
function closure_delete_10(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }; return f(); }
function closure_delete_11(): any { const a = [1, 2, 3, 4]; delete (a as any)[1]; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }; return f(); }
function closure_gap_0(): any { const a: number[] = []; a.push(1); a[3] = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }; return f(); }
function closure_gap_1(): any { const a: number[] = []; a.push(1); a[3] = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }; return f(); }
function closure_gap_2(): any { const a: number[] = []; a.push(1); a[3] = 4; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }; return f(); }
function closure_gap_3(): any { const a: number[] = []; a.push(1); a[3] = 4; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }; return f(); }
function closure_gap_4(): any { const a: number[] = []; a.push(1); a[3] = 4; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }; return f(); }
function closure_gap_5(): any { const a: number[] = []; a.push(1); a[3] = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }; return f(); }
function closure_gap_6(): any { const a: number[] = []; a.push(1); a[3] = 4; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }; return f(); }
function closure_gap_7(): any { const a: number[] = []; a.push(1); a[3] = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }; return f(); }
function closure_gap_8(): any { const a: number[] = []; a.push(1); a[3] = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }; return f(); }
function closure_gap_9(): any { const a: number[] = []; a.push(1); a[3] = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }; return f(); }
function closure_gap_10(): any { const a: number[] = []; a.push(1); a[3] = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }; return f(); }
function closure_gap_11(): any { const a: number[] = []; a.push(1); a[3] = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }; return f(); }
function closure_length_0(): any { const a = [1, 2]; a.length = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === undefined) c++; return c; }; return f(); }
function closure_length_1(): any { const a = [1, 2]; a.length = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i] == null) c++; return c; }; return f(); }
function closure_length_2(): any { const a = [1, 2]; a.length = 4; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, Math.abs(a[i])].join(); return c; }; return f(); }
function closure_length_3(): any { const a = [1, 2]; a.length = 4; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] + 1].join(); return c; }; return f(); }
function closure_length_4(): any { const a = [1, 2]; a.length = 4; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] * 2].join(); return c; }; return f(); }
function closure_length_5(): any { const a = [1, 2]; a.length = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) c += a[i]; return c; }; return f(); }
function closure_length_6(): any { const a = [1, 2]; a.length = 4; const f = (): any => { let c: any = 0; for (let i = 0; i < a.length; i++) c = [c, a[i] % 2].join(); return c; }; return f(); }
function closure_length_7(): any { const a = [1, 2]; a.length = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i]) c++; return c; }; return f(); }
function closure_length_8(): any { const a = [1, 2]; a.length = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) c++; return c; }; return f(); }
function closure_length_9(): any { const a = [1, 2]; a.length = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) if (typeof a[i] === "undefined") c++; return c; }; return f(); }
function closure_length_10(): any { const a = [1, 2]; a.length = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) c += a[i] ?? 100; return c; }; return f(); }
function closure_length_11(): any { const a = [1, 2]; a.length = 4; const f = (): any => { let c = 0; for (let i = 0; i < a.length; i++) { const v = a[i]; if (v === undefined) c++; } return c; }; return f(); }
async function main() {
  const got: string[] = [];
  got.push(T(sync_new_0()));
  got.push(T(sync_new_1()));
  got.push(T(sync_new_2()));
  got.push(T(sync_new_3()));
  got.push(T(sync_new_4()));
  got.push(T(sync_new_5()));
  got.push(T(sync_new_6()));
  got.push(T(sync_new_7()));
  got.push(T(sync_new_8()));
  got.push(T(sync_new_9()));
  got.push(T(sync_new_10()));
  got.push(T(sync_new_11()));
  got.push(T(sync_elision_0()));
  got.push(T(sync_elision_1()));
  got.push(T(sync_elision_2()));
  got.push(T(sync_elision_3()));
  got.push(T(sync_elision_4()));
  got.push(T(sync_elision_5()));
  got.push(T(sync_elision_6()));
  got.push(T(sync_elision_7()));
  got.push(T(sync_elision_8()));
  got.push(T(sync_elision_9()));
  got.push(T(sync_elision_10()));
  got.push(T(sync_elision_11()));
  got.push(T(sync_delete_0()));
  got.push(T(sync_delete_1()));
  got.push(T(sync_delete_2()));
  got.push(T(sync_delete_3()));
  got.push(T(sync_delete_4()));
  got.push(T(sync_delete_5()));
  got.push(T(sync_delete_6()));
  got.push(T(sync_delete_7()));
  got.push(T(sync_delete_8()));
  got.push(T(sync_delete_9()));
  got.push(T(sync_delete_10()));
  got.push(T(sync_delete_11()));
  got.push(T(sync_gap_0()));
  got.push(T(sync_gap_1()));
  got.push(T(sync_gap_2()));
  got.push(T(sync_gap_3()));
  got.push(T(sync_gap_4()));
  got.push(T(sync_gap_5()));
  got.push(T(sync_gap_6()));
  got.push(T(sync_gap_7()));
  got.push(T(sync_gap_8()));
  got.push(T(sync_gap_9()));
  got.push(T(sync_gap_10()));
  got.push(T(sync_gap_11()));
  got.push(T(sync_length_0()));
  got.push(T(sync_length_1()));
  got.push(T(sync_length_2()));
  got.push(T(sync_length_3()));
  got.push(T(sync_length_4()));
  got.push(T(sync_length_5()));
  got.push(T(sync_length_6()));
  got.push(T(sync_length_7()));
  got.push(T(sync_length_8()));
  got.push(T(sync_length_9()));
  got.push(T(sync_length_10()));
  got.push(T(sync_length_11()));
  got.push(T(await async_new_0()));
  got.push(T(await async_new_1()));
  got.push(T(await async_new_2()));
  got.push(T(await async_new_3()));
  got.push(T(await async_new_4()));
  got.push(T(await async_new_5()));
  got.push(T(await async_new_6()));
  got.push(T(await async_new_7()));
  got.push(T(await async_new_8()));
  got.push(T(await async_new_9()));
  got.push(T(await async_new_10()));
  got.push(T(await async_new_11()));
  got.push(T(await async_elision_0()));
  got.push(T(await async_elision_1()));
  got.push(T(await async_elision_2()));
  got.push(T(await async_elision_3()));
  got.push(T(await async_elision_4()));
  got.push(T(await async_elision_5()));
  got.push(T(await async_elision_6()));
  got.push(T(await async_elision_7()));
  got.push(T(await async_elision_8()));
  got.push(T(await async_elision_9()));
  got.push(T(await async_elision_10()));
  got.push(T(await async_elision_11()));
  got.push(T(await async_delete_0()));
  got.push(T(await async_delete_1()));
  got.push(T(await async_delete_2()));
  got.push(T(await async_delete_3()));
  got.push(T(await async_delete_4()));
  got.push(T(await async_delete_5()));
  got.push(T(await async_delete_6()));
  got.push(T(await async_delete_7()));
  got.push(T(await async_delete_8()));
  got.push(T(await async_delete_9()));
  got.push(T(await async_delete_10()));
  got.push(T(await async_delete_11()));
  got.push(T(await async_gap_0()));
  got.push(T(await async_gap_1()));
  got.push(T(await async_gap_2()));
  got.push(T(await async_gap_3()));
  got.push(T(await async_gap_4()));
  got.push(T(await async_gap_5()));
  got.push(T(await async_gap_6()));
  got.push(T(await async_gap_7()));
  got.push(T(await async_gap_8()));
  got.push(T(await async_gap_9()));
  got.push(T(await async_gap_10()));
  got.push(T(await async_gap_11()));
  got.push(T(await async_length_0()));
  got.push(T(await async_length_1()));
  got.push(T(await async_length_2()));
  got.push(T(await async_length_3()));
  got.push(T(await async_length_4()));
  got.push(T(await async_length_5()));
  got.push(T(await async_length_6()));
  got.push(T(await async_length_7()));
  got.push(T(await async_length_8()));
  got.push(T(await async_length_9()));
  got.push(T(await async_length_10()));
  got.push(T(await async_length_11()));
  got.push(T(last(gen_new_0())));
  got.push(T(last(gen_new_1())));
  got.push(T(last(gen_new_2())));
  got.push(T(last(gen_new_3())));
  got.push(T(last(gen_new_4())));
  got.push(T(last(gen_new_5())));
  got.push(T(last(gen_new_6())));
  got.push(T(last(gen_new_7())));
  got.push(T(last(gen_new_8())));
  got.push(T(last(gen_new_9())));
  got.push(T(last(gen_new_10())));
  got.push(T(last(gen_new_11())));
  got.push(T(last(gen_elision_0())));
  got.push(T(last(gen_elision_1())));
  got.push(T(last(gen_elision_2())));
  got.push(T(last(gen_elision_3())));
  got.push(T(last(gen_elision_4())));
  got.push(T(last(gen_elision_5())));
  got.push(T(last(gen_elision_6())));
  got.push(T(last(gen_elision_7())));
  got.push(T(last(gen_elision_8())));
  got.push(T(last(gen_elision_9())));
  got.push(T(last(gen_elision_10())));
  got.push(T(last(gen_elision_11())));
  got.push(T(last(gen_delete_0())));
  got.push(T(last(gen_delete_1())));
  got.push(T(last(gen_delete_2())));
  got.push(T(last(gen_delete_3())));
  got.push(T(last(gen_delete_4())));
  got.push(T(last(gen_delete_5())));
  got.push(T(last(gen_delete_6())));
  got.push(T(last(gen_delete_7())));
  got.push(T(last(gen_delete_8())));
  got.push(T(last(gen_delete_9())));
  got.push(T(last(gen_delete_10())));
  got.push(T(last(gen_delete_11())));
  got.push(T(last(gen_gap_0())));
  got.push(T(last(gen_gap_1())));
  got.push(T(last(gen_gap_2())));
  got.push(T(last(gen_gap_3())));
  got.push(T(last(gen_gap_4())));
  got.push(T(last(gen_gap_5())));
  got.push(T(last(gen_gap_6())));
  got.push(T(last(gen_gap_7())));
  got.push(T(last(gen_gap_8())));
  got.push(T(last(gen_gap_9())));
  got.push(T(last(gen_gap_10())));
  got.push(T(last(gen_gap_11())));
  got.push(T(last(gen_length_0())));
  got.push(T(last(gen_length_1())));
  got.push(T(last(gen_length_2())));
  got.push(T(last(gen_length_3())));
  got.push(T(last(gen_length_4())));
  got.push(T(last(gen_length_5())));
  got.push(T(last(gen_length_6())));
  got.push(T(last(gen_length_7())));
  got.push(T(last(gen_length_8())));
  got.push(T(last(gen_length_9())));
  got.push(T(last(gen_length_10())));
  got.push(T(last(gen_length_11())));
  got.push(T(await alast(agen_new_0())));
  got.push(T(await alast(agen_new_1())));
  got.push(T(await alast(agen_new_2())));
  got.push(T(await alast(agen_new_3())));
  got.push(T(await alast(agen_new_4())));
  got.push(T(await alast(agen_new_5())));
  got.push(T(await alast(agen_new_6())));
  got.push(T(await alast(agen_new_7())));
  got.push(T(await alast(agen_new_8())));
  got.push(T(await alast(agen_new_9())));
  got.push(T(await alast(agen_new_10())));
  got.push(T(await alast(agen_new_11())));
  got.push(T(await alast(agen_elision_0())));
  got.push(T(await alast(agen_elision_1())));
  got.push(T(await alast(agen_elision_2())));
  got.push(T(await alast(agen_elision_3())));
  got.push(T(await alast(agen_elision_4())));
  got.push(T(await alast(agen_elision_5())));
  got.push(T(await alast(agen_elision_6())));
  got.push(T(await alast(agen_elision_7())));
  got.push(T(await alast(agen_elision_8())));
  got.push(T(await alast(agen_elision_9())));
  got.push(T(await alast(agen_elision_10())));
  got.push(T(await alast(agen_elision_11())));
  got.push(T(await alast(agen_delete_0())));
  got.push(T(await alast(agen_delete_1())));
  got.push(T(await alast(agen_delete_2())));
  got.push(T(await alast(agen_delete_3())));
  got.push(T(await alast(agen_delete_4())));
  got.push(T(await alast(agen_delete_5())));
  got.push(T(await alast(agen_delete_6())));
  got.push(T(await alast(agen_delete_7())));
  got.push(T(await alast(agen_delete_8())));
  got.push(T(await alast(agen_delete_9())));
  got.push(T(await alast(agen_delete_10())));
  got.push(T(await alast(agen_delete_11())));
  got.push(T(await alast(agen_gap_0())));
  got.push(T(await alast(agen_gap_1())));
  got.push(T(await alast(agen_gap_2())));
  got.push(T(await alast(agen_gap_3())));
  got.push(T(await alast(agen_gap_4())));
  got.push(T(await alast(agen_gap_5())));
  got.push(T(await alast(agen_gap_6())));
  got.push(T(await alast(agen_gap_7())));
  got.push(T(await alast(agen_gap_8())));
  got.push(T(await alast(agen_gap_9())));
  got.push(T(await alast(agen_gap_10())));
  got.push(T(await alast(agen_gap_11())));
  got.push(T(await alast(agen_length_0())));
  got.push(T(await alast(agen_length_1())));
  got.push(T(await alast(agen_length_2())));
  got.push(T(await alast(agen_length_3())));
  got.push(T(await alast(agen_length_4())));
  got.push(T(await alast(agen_length_5())));
  got.push(T(await alast(agen_length_6())));
  got.push(T(await alast(agen_length_7())));
  got.push(T(await alast(agen_length_8())));
  got.push(T(await alast(agen_length_9())));
  got.push(T(await alast(agen_length_10())));
  got.push(T(await alast(agen_length_11())));
  got.push(T(closure_new_0()));
  got.push(T(closure_new_1()));
  got.push(T(closure_new_2()));
  got.push(T(closure_new_3()));
  got.push(T(closure_new_4()));
  got.push(T(closure_new_5()));
  got.push(T(closure_new_6()));
  got.push(T(closure_new_7()));
  got.push(T(closure_new_8()));
  got.push(T(closure_new_9()));
  got.push(T(closure_new_10()));
  got.push(T(closure_new_11()));
  got.push(T(closure_elision_0()));
  got.push(T(closure_elision_1()));
  got.push(T(closure_elision_2()));
  got.push(T(closure_elision_3()));
  got.push(T(closure_elision_4()));
  got.push(T(closure_elision_5()));
  got.push(T(closure_elision_6()));
  got.push(T(closure_elision_7()));
  got.push(T(closure_elision_8()));
  got.push(T(closure_elision_9()));
  got.push(T(closure_elision_10()));
  got.push(T(closure_elision_11()));
  got.push(T(closure_delete_0()));
  got.push(T(closure_delete_1()));
  got.push(T(closure_delete_2()));
  got.push(T(closure_delete_3()));
  got.push(T(closure_delete_4()));
  got.push(T(closure_delete_5()));
  got.push(T(closure_delete_6()));
  got.push(T(closure_delete_7()));
  got.push(T(closure_delete_8()));
  got.push(T(closure_delete_9()));
  got.push(T(closure_delete_10()));
  got.push(T(closure_delete_11()));
  got.push(T(closure_gap_0()));
  got.push(T(closure_gap_1()));
  got.push(T(closure_gap_2()));
  got.push(T(closure_gap_3()));
  got.push(T(closure_gap_4()));
  got.push(T(closure_gap_5()));
  got.push(T(closure_gap_6()));
  got.push(T(closure_gap_7()));
  got.push(T(closure_gap_8()));
  got.push(T(closure_gap_9()));
  got.push(T(closure_gap_10()));
  got.push(T(closure_gap_11()));
  got.push(T(closure_length_0()));
  got.push(T(closure_length_1()));
  got.push(T(closure_length_2()));
  got.push(T(closure_length_3()));
  got.push(T(closure_length_4()));
  got.push(T(closure_length_5()));
  got.push(T(closure_length_6()));
  got.push(T(closure_length_7()));
  got.push(T(closure_length_8()));
  got.push(T(closure_length_9()));
  got.push(T(closure_length_10()));
  got.push(T(closure_length_11()));
  const want: string[] = ["number:3", "number:3", "string:0,NaN,5,NaN,NaN", "string:0,NaN,6,NaN,NaN", "string:0,NaN,10,NaN,NaN", "number:NaN", "string:0,NaN,1,NaN,NaN", "number:1", "number:4", "number:3", "number:305", "number:3", "number:1", "number:1", "string:0,1,NaN,3,4", "string:0,2,NaN,4,5", "string:0,2,NaN,6,8", "number:NaN", "string:0,1,NaN,1,0", "number:3", "number:4", "number:1", "number:108", "number:1", "number:1", "number:1", "string:0,1,NaN,3,4", "string:0,2,NaN,4,5", "string:0,2,NaN,6,8", "number:NaN", "string:0,1,NaN,1,0", "number:3", "number:4", "number:1", "number:108", "number:1", "number:2", "number:2", "string:0,1,NaN,NaN,4", "string:0,2,NaN,NaN,5", "string:0,2,NaN,NaN,8", "number:NaN", "string:0,1,NaN,NaN,0", "number:2", "number:4", "number:2", "number:205", "number:2", "number:2", "number:2", "string:0,1,2,NaN,NaN", "string:0,2,3,NaN,NaN", "string:0,2,4,NaN,NaN", "number:NaN", "string:0,1,0,NaN,NaN", "number:2", "number:4", "number:2", "number:203", "number:2", "number:3", "number:3", "string:0,NaN,5,NaN,NaN", "string:0,NaN,6,NaN,NaN", "string:0,NaN,10,NaN,NaN", "number:NaN", "string:0,NaN,1,NaN,NaN", "number:1", "number:4", "number:3", "number:305", "number:3", "number:1", "number:1", "string:0,1,NaN,3,4", "string:0,2,NaN,4,5", "string:0,2,NaN,6,8", "number:NaN", "string:0,1,NaN,1,0", "number:3", "number:4", "number:1", "number:108", "number:1", "number:1", "number:1", "string:0,1,NaN,3,4", "string:0,2,NaN,4,5", "string:0,2,NaN,6,8", "number:NaN", "string:0,1,NaN,1,0", "number:3", "number:4", "number:1", "number:108", "number:1", "number:2", "number:2", "string:0,1,NaN,NaN,4", "string:0,2,NaN,NaN,5", "string:0,2,NaN,NaN,8", "number:NaN", "string:0,1,NaN,NaN,0", "number:2", "number:4", "number:2", "number:205", "number:2", "number:2", "number:2", "string:0,1,2,NaN,NaN", "string:0,2,3,NaN,NaN", "string:0,2,4,NaN,NaN", "number:NaN", "string:0,1,0,NaN,NaN", "number:2", "number:4", "number:2", "number:203", "number:2", "number:3", "number:3", "string:0,NaN,5,NaN,NaN", "string:0,NaN,6,NaN,NaN", "string:0,NaN,10,NaN,NaN", "number:NaN", "string:0,NaN,1,NaN,NaN", "number:1", "number:4", "number:3", "number:305", "number:3", "number:1", "number:1", "string:0,1,NaN,3,4", "string:0,2,NaN,4,5", "string:0,2,NaN,6,8", "number:NaN", "string:0,1,NaN,1,0", "number:3", "number:4", "number:1", "number:108", "number:1", "number:1", "number:1", "string:0,1,NaN,3,4", "string:0,2,NaN,4,5", "string:0,2,NaN,6,8", "number:NaN", "string:0,1,NaN,1,0", "number:3", "number:4", "number:1", "number:108", "number:1", "number:2", "number:2", "string:0,1,NaN,NaN,4", "string:0,2,NaN,NaN,5", "string:0,2,NaN,NaN,8", "number:NaN", "string:0,1,NaN,NaN,0", "number:2", "number:4", "number:2", "number:205", "number:2", "number:2", "number:2", "string:0,1,2,NaN,NaN", "string:0,2,3,NaN,NaN", "string:0,2,4,NaN,NaN", "number:NaN", "string:0,1,0,NaN,NaN", "number:2", "number:4", "number:2", "number:203", "number:2", "number:3", "number:3", "string:0,NaN,5,NaN,NaN", "string:0,NaN,6,NaN,NaN", "string:0,NaN,10,NaN,NaN", "number:NaN", "string:0,NaN,1,NaN,NaN", "number:1", "number:4", "number:3", "number:305", "number:3", "number:1", "number:1", "string:0,1,NaN,3,4", "string:0,2,NaN,4,5", "string:0,2,NaN,6,8", "number:NaN", "string:0,1,NaN,1,0", "number:3", "number:4", "number:1", "number:108", "number:1", "number:1", "number:1", "string:0,1,NaN,3,4", "string:0,2,NaN,4,5", "string:0,2,NaN,6,8", "number:NaN", "string:0,1,NaN,1,0", "number:3", "number:4", "number:1", "number:108", "number:1", "number:2", "number:2", "string:0,1,NaN,NaN,4", "string:0,2,NaN,NaN,5", "string:0,2,NaN,NaN,8", "number:NaN", "string:0,1,NaN,NaN,0", "number:2", "number:4", "number:2", "number:205", "number:2", "number:2", "number:2", "string:0,1,2,NaN,NaN", "string:0,2,3,NaN,NaN", "string:0,2,4,NaN,NaN", "number:NaN", "string:0,1,0,NaN,NaN", "number:2", "number:4", "number:2", "number:203", "number:2", "number:3", "number:3", "string:0,NaN,5,NaN,NaN", "string:0,NaN,6,NaN,NaN", "string:0,NaN,10,NaN,NaN", "number:NaN", "string:0,NaN,1,NaN,NaN", "number:1", "number:4", "number:3", "number:305", "number:3", "number:1", "number:1", "string:0,1,NaN,3,4", "string:0,2,NaN,4,5", "string:0,2,NaN,6,8", "number:NaN", "string:0,1,NaN,1,0", "number:3", "number:4", "number:1", "number:108", "number:1", "number:1", "number:1", "string:0,1,NaN,3,4", "string:0,2,NaN,4,5", "string:0,2,NaN,6,8", "number:NaN", "string:0,1,NaN,1,0", "number:3", "number:4", "number:1", "number:108", "number:1", "number:2", "number:2", "string:0,1,NaN,NaN,4", "string:0,2,NaN,NaN,5", "string:0,2,NaN,NaN,8", "number:NaN", "string:0,1,NaN,NaN,0", "number:2", "number:4", "number:2", "number:205", "number:2", "number:2", "number:2", "string:0,1,2,NaN,NaN", "string:0,2,3,NaN,NaN", "string:0,2,4,NaN,NaN", "number:NaN", "string:0,1,0,NaN,NaN", "number:2", "number:4", "number:2", "number:203", "number:2"];
  const out: string[] = [];
  for (let i = 0; i < got.length; i += 12) { let m = 0; for (let j = 0; j < 12; j++) if (got[i + j] !== want[i + j]) m += 2 ** j; out.push(m.toString(16)); }
  console.log(out.join("."));
}
main();
