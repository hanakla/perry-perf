const s: any = JSON.parse(JSON.stringify(Array.from({ length: 1000 }, (_, i) => [i, i])));
const g = (s: any): number => { let t = 0; for (const [k, v] of s) t += k + v; return t; };
let t = g(new Map([[1, 2]])); for (let r = 0; r < 300; r++) t += g(s); console.log(t);
