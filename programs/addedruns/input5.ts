const m: any = new Map();
Object.defineProperty(m, "g", { enumerable: true, get() { Object.defineProperty(m, "later", { enumerable: true }); return 0; } });
Object.defineProperty(m, "later", { value: 1, enumerable: false, configurable: true });
console.log(JSON.stringify(Object.entries(m)));
