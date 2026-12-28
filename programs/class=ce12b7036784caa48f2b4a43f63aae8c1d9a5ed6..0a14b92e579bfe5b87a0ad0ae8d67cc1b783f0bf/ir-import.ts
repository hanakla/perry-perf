// In no import cycle, and every class is declared before it is used: the code must be that of main.
import { three } from "./three.ts";
export class Point { static made = 0; x: number; constructor(x: number) { this.x = x; Point.made += 1; } }
export function make(n: number): Point { return new Point(n); }
export function isPoint(v: any): boolean { return v instanceof Point; }
export function sum(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += make(i).x + (isPoint(make(i)) ? 1 : 0); return s; }
export async function later(n: number) { return new Point(await n).x; }
console.log(sum(three * 100), Point.made, await0());
function await0() { return Point.made; }
