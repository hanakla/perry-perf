// The three uses with declarations that have run: the IR of main and of the change is compared.
function add(a: number, b: number): number { return a + b; }
function calls(n: number): number { const f = add; let t = 0; for (let i = 0; i < n; i++) t = f(t, i); return t; }
function captured(n: number): number { const f = add; const g = (i: number) => f(i, 1); let t = 0; for (let i = 0; i < n; i++) t += g(i) + f(i, 2); return t; }
function reads(n: number): number { const SIZES = [10, 20, 30]; let t = 0; for (let i = 0; i < n; i++) t += SIZES[0] + SIZES[2] * i; return t; }
function stores(n: number, o: any): number { const KEY = "name"; for (let i = 0; i < n; i++) o[KEY] = i; return o.name; }
function spread(n: number, list: any): number { const f: any = add; let t = 0; for (let i = 0; i < n; i++) t += f(...list); return t; }
const TABLE = [3, 5, 7];
const FIELD = "field";
const total = add;
function globals(n: number, o: any): number { let t = 0; for (let i = 0; i < n; i++) { t = total(t, TABLE[1]); o[FIELD] = t; } return o.field; }
console.log(calls(100), captured(100), reads(100), stores(100, {}), spread(100, [1, 2]), globals(100, {}));
export {};
