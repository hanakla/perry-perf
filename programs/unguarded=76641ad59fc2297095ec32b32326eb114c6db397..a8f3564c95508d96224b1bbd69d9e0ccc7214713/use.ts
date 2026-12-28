// Small exported functions of another module, in no cycle, called from here: each is copied into its caller on main.
import { make, scale, twice, isPoint, unit, sized } from "./shapes.ts";
function created(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += make(i & 7).x; return s; }
function scales(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += scale(i); return s; }
function calls(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += twice(i); return s; }
function checks(n: number): number { let s = 0; const p = make(1); for (let i = 0; i < n; i++) s += isPoint(p) ? 1 : 0; return s; }
function units(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += unit(i); return s; }
function sizes(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += sized(i & 7).w; return s; }
console.log(created(100), scales(100), calls(100), checks(100), units(100), sizes(100));
