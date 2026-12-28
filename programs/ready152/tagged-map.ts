class Tagged extends Map<any, any> { entries(): any { return ["override"][Symbol.iterator](); } }
const m: any = new Tagged([[1, 2]]);
const it = m[Symbol.iterator];
console.log(JSON.stringify([[...it.call(m)], [...m], [...m[Symbol.iterator]()]]));
