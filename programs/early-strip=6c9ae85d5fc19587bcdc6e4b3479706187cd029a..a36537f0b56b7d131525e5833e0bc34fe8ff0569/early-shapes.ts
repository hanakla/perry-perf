import { three } from "./numbers.ts";
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
export const seen = [t(() => make(1).x), t(() => scale(1)), t(() => sized(1).w)].join("");
export class Point { static scale = three; x: number; constructor(x: number) { this.x = x; } }
export const Size = class { w: number; constructor(w: number) { this.w = w; } };
export function make(x: number) { return new Point(x); }
export function scale(n: number) { return Point.scale * n; }
export function sized(w: number) { return new Size(w); }
