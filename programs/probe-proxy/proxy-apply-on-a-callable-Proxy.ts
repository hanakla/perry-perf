// The method is read with the Proxy's [[Get]], then the arguments are
// evaluated, then the method is called with the Proxy as `this`.
let log: string[] = [];
const report = (label: string, run: () => any): void => { let r; try { r = run(); } catch (e) { r = (e as Error).name; } console.log(label, JSON.stringify(r) ?? "undefined", log.join()); log = []; };
const args = (): number[] => (log.push("args"), [7, 8]);
const target = { base: 1, add(this: any, ...n: number[]): any { return [this === p, this.base, n]; }, get read(): any { log.push(`getter ${this === p}`); return function (this: any, ...n: number[]) { return [this === p, n]; }; }, notFn: 1 };
const p: any = new Proxy(target, { get(t, k, r) { log.push(`get ${String(k)} ${r === p}`); return Reflect.get(t, k, r); } });
const fn: any = new Proxy(function (this: any, ...n: any[]) { return [this === undefined, n]; }, { apply(t, self, n) { log.push(`apply ${self === undefined} ${n.length}`); return Reflect.apply(t, self, n); } });
report("apply on a callable Proxy", () => fn.apply(...[undefined, [1, 2]]));
export {};
