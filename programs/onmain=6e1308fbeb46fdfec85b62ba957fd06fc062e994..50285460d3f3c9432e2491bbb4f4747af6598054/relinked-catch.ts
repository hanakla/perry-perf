const p: any = Promise.resolve(1);
Object.setPrototypeOf(p, { then: () => "relinked", __proto__: Promise.prototype });
console.log(typeof p.catch(() => 0));
