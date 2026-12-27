// `${s}:${n}` with a parameter that is declared `number` and holds a fraction.
const key = (s: string, n: number): string => `${s}:${n}`;
let total = 0;
for (let i = 0; i < 1000; i++) total += key("k" + (i % 7), i * 1.37 + 0.5).length;
console.log(total, key("k", 0.1), key("k", -1.5e-7), key("k", 1e21));
