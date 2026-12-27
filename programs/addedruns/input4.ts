const m: any = new Map();
m.toJSON = () => undefined;
const e: any = new Error("e");
e.toJSON = () => undefined;
console.log(JSON.stringify({ a: m }), JSON.stringify({ a: e }), JSON.stringify([{ a: m }, { a: m }]));
