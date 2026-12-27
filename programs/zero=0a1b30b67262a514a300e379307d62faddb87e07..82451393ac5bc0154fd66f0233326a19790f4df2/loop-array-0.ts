const s: any = [];
const g = (s: any): number => { let t = 0; for (const v of s) t += v; return t; };
let t = 0; for (let r = 0; r < 3000; r++) t += g(s); console.log(t);
