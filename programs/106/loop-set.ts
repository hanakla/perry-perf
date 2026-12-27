const s: any = new Set(); for (let i = 0; i < 1000; i++) s.add(i);
const g = (s: any): number => { let t = 0; for (const v of s) t += v; return t; };
let t = 0; for (let r = 0; r < 300; r++) t += g(s); console.log(t);
