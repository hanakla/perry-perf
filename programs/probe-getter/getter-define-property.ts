const out: string[] = [];
let hits = 0;
function one(a?: any): any { return a; }
class C { m(a?: any): any { return a; } }
const list: any = [1, 2, 3];
Object.defineProperty(list, 2, { get: () => ++hits });
out.push([one(...(list as [any])), hits].join()); hits = 0;
out.push([new C().m(...(list as [any])), hits].join());
console.log(out.join("; "));
export {};
