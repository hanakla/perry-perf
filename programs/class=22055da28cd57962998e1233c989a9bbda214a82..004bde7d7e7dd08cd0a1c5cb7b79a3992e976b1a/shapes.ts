import { three } from "./numbers.ts";
export class Point { static scale = three; static twice(n: number) { return n * 2; } x: number; constructor(x: number) { this.x = x; } }
export const Size = class { static unit = 2; w: number; constructor(w: number) { this.w = w; } };
export function make(x: number) { return new Point(x); }
export function scale(n: number) { return Point.scale * n; }
export function twice(n: number) { return Point.twice(n); }
export function isPoint(v: any) { return v instanceof Point; }
export function unit(n: number) { return Size.unit * n; }
export function sized(w: number) { return new Size(w); }
export function add(n: number) { return n + three; }
