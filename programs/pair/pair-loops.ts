// Machine code of the loops of pair-cost.ts: which part of the time is the read of the elements?
const N = 1000;
const fill = <T>(make: (i: number) => T): T[] => Array.from({ length: N }, (_, i) => make(i));
const text = (n: number, seed: number): string[] => fill((i) => ("abcdefghijklmnopqrstuvwxyzabcdefghij" + (1000 + (i * seed) % 1000)).slice(-n));
const seven = text(7, 1), sevenB = text(7, 7);
const at = (s: string): number => s.charCodeAt(s.length >> 1);
function readOne(): number { let t = 0; for (let i = 0; i < N; i++) t += at(seven[i]); return t; }
function readTwo(): number { let t = 0; for (let i = 0; i < N; i++) t += at(seven[i]) + at(sevenB[i]); return t; }
function declaredPair(): number { let t = 0; for (let i = 0; i < N; i++) t += at(seven[i] + sevenB[i]); return t; }
function templatePair(): number { let t = 0; for (let i = 0; i < N; i++) t += at(`${seven[i]}${sevenB[i]}`); return t; }
function literalPair(): number { let t = 0; for (let i = 0; i < N; i++) t += at(seven[i] + ","); return t; }
console.log(readOne(), readTwo(), declaredPair(), templatePair(), literalPair());
