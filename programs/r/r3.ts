const m: any = new Map(), o: any = {};
m.toJSON = o.toJSON = () => new Proxy(() => 1, {});
console.log("Map", JSON.stringify([{ a: 1 }, { a: m }]), JSON.stringify({ a: m }), "Object", JSON.stringify([{ a: 1 }, { a: o }]), JSON.stringify({ a: o }));
