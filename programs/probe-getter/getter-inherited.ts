let hits = 0;
function one(a?: any): any { return a; }
class C { m(a?: any): any { return a; } }
const holey: any = [1, , 3];
(Array.prototype as any).__defineGetter__(1, () => ++hits);
const a = one(...(holey as [any])) + " " + hits;
const b = new C().m(...(holey as [any])) + " " + hits;
const c = (one as any)(0, ...holey) + " " + hits;
delete (Array.prototype as any)[1];
console.log(a + "; " + b + "; " + c);
export {};
