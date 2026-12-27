let reads = 0;
const m: any = new Map();
Object.defineProperty(m, "toJSON", { get() { return ++reads === 1 ? undefined : () => "unexpected"; } });
const text = JSON.stringify(m, null, 1);
let calls = 0;
const s: any = new Map();
Object.defineProperty(s, "toJSON", { value() { calls++; return this; } });
console.log(text, reads, JSON.stringify(s), JSON.stringify(s, null, 1), calls);
