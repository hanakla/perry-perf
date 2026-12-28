const pick = (x: any): any => x;
class Other extends Promise<any> {}
const p = pick(Promise.resolve(1));
const before = p.then(() => 0) instanceof Other;
Object.defineProperty(Promise, Symbol.species, { get() { return Other; }, configurable: true });
console.log(JSON.stringify([before, p.then(() => 0) instanceof Other, p.catch(() => 0) instanceof Other, p.finally(() => 0) instanceof Other]));
