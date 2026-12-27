let calls = 0;
const m: any = new Map();
m.toJSON = function () { calls++; return this; };
JSON.stringify({ a: m, b: [m] }, (k, v) => (k === "a" ? 1 : v));
console.log(calls);
