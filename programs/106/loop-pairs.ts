const s: any = []; for (let i = 0; i < 1000; i++) s.push([i, i]);
const g = (s: any): number => { let t = 0; for (const [k, v] of s) t += k + v; return t; };
let t = 0; for (let r = 0; r < 300; r++) t += g(s); console.log(t);
