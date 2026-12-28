// The same, where the owner of the classes also runs the functions before the declarations.
import { seen, make, scale, sized } from "./early-shapes.ts";
function created(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += make(i & 7).x; return s; }
function scales(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += scale(i); return s; }
function sizes(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += sized(i & 7).w; return s; }
console.log(seen, created(100), scales(100), sizes(100));
