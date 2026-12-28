import { created, scales, calls } from "./ring.ts";
let thrown = 0;
for (const f of [created, scales, calls]) try { f(1); } catch { thrown++; }
export const early = thrown;
export class Point { static scale = 3; x: number; constructor(x: number) { this.x = x; } }
export function make(x: number) { return new Point(x); }
