const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
export const early = [t(() => make(1)), t(read), t(() => isBox(1))].join(" ");
export class Box { static n = 5; x: number; constructor(x: number) { this.x = x; } }
export function make(x: number) { return new Box(x); }
export function read() { return Box.n; }
export function isBox(v: any) { return v instanceof Box; }
export function later() { return new Box(9).x; }
