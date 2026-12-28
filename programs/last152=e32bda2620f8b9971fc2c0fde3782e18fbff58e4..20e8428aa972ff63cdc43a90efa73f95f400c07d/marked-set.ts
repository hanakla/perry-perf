class Marked extends Set<any> { values(): any { return ["override"][Symbol.iterator](); } }
const s: any = new Marked([1]);
const it = s[Symbol.iterator];
console.log(JSON.stringify([[...it.call(s)], [...s], [...s[Symbol.iterator]()]]));
