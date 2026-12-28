const p: any = Promise.resolve(1);
Object.setPrototypeOf(p, { a: 1, toJSON() { return "linked"; } });
console.log(p.a, typeof p.toJSON, "a" in p, Object.getPrototypeOf(p).a);
